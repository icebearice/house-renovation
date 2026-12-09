import {clone,validateProject,mergeProjects} from './model.js?v=4409f76aabf9';
import {cloud} from './cloud.js?v=4409f76aabf9';
import {resolveAsset} from './paths.js?v=4409f76aabf9';
import {enforcePlanAuthority,hasCurrentPlanAuthority} from './plan-authority.js?v=4409f76aabf9';
const KEY='home-project-v1',JOURNAL_PREFIX=KEY+':journal:';
const equal=(a,b)=>JSON.stringify(a)===JSON.stringify(b);
// Source drawings are copied into the main design, draft, native model,
// comparison baseline and recovery records. Intern only repeated metadata;
// coordinates, user tables and the cache's normal project shape stay inline.
// Each cache/journal is self-contained, so offline recovery needs no server or
// canonical seed and deleting an obsolete journal cannot orphan another one.
const CACHE_META_KEYS=new Set(['exactGeometry','sourceFootprint','sourceInfo','sourceBounds','sourcePdfBounds','sourcePdfPolygon','sourcePdfVisibleFootprint','visibleFootprint']);
export function encodeProjectCache(value){
 const plain=JSON.parse(JSON.stringify(value)),counts=new Map();
 function scan(node){if(!node||typeof node!=='object')return;for(const [key,child]of Object.entries(node)){
  if(CACHE_META_KEYS.has(key)&&child&&typeof child==='object'){const text=JSON.stringify(child);if(text.length>=256){counts.set(text,(counts.get(text)??0)+1);continue;}}
  scan(child);
 }}
 scan(plain);const values=[],indices=new Map();
 function pack(node){if(!node||typeof node!=='object')return;for(const [key,child]of Object.entries(node)){
  if(CACHE_META_KEYS.has(key)&&child&&typeof child==='object'){const text=JSON.stringify(child);if((counts.get(text)??0)>1){let index=indices.get(text);if(index===undefined){index=values.length;indices.set(text,index);values.push(child);}node[key]={$homeCacheRef:index};continue;}}
  pack(child);
 }}
 pack(plain);if(values.length)plain.homeCacheEncoding={version:1,values};return JSON.stringify(plain);
}
export function decodeProjectCache(raw){
 const value=JSON.parse(raw),encoding=value?.homeCacheEncoding;if(!encoding)return value;
 if(encoding.version!==1||!Array.isArray(encoding.values))throw Error('本机缓存编码版本无效');
 function unpack(node){if(!node||typeof node!=='object')return;for(const [key,child]of Object.entries(node)){
  if(CACHE_META_KEYS.has(key)&&child&&typeof child==='object'&&Object.keys(child).length===1&&Object.hasOwn(child,'$homeCacheRef')){
   const index=child.$homeCacheRef;if(!Number.isSafeInteger(index)||index<0||index>=encoding.values.length)throw Error('本机缓存资料引用无效');
   node[key]=clone(encoding.values[index]);continue;
  }
  unpack(child);
 }}
 delete value.homeCacheEncoding;unpack(value);return value;
}
function browserStorage(){try{return globalThis.localStorage;}catch{return null;}}
function validRevision(revision){if(!Number.isSafeInteger(revision)||revision<0)throw Error('项目版本无效');}
function readCache(raw){
 if(raw==null)return null;
 const value=decodeProjectCache(raw);
 if(!value||typeof value.dirty!=='boolean')throw Error('缓存结构无效');
 validateProject(value.project);validateProject(value.base);validRevision(value.revision);
 if(value.conflict){validateProject(value.conflict.project);validRevision(value.conflict.revision);if(value.conflict.mergeBase)validateProject(value.conflict.mergeBase);if(!Array.isArray(value.conflict.fields)||!value.conflict.fields.every(v=>typeof v==='string'))throw Error('缓存冲突记录无效');}
 if(value.journalHeads&&(!value.journalHeads||typeof value.journalHeads!=='object'||Array.isArray(value.journalHeads)||Object.values(value.journalHeads).some(n=>!Number.isSafeInteger(n)||n<0)))throw Error('缓存恢复记录无效');
 if(value.resolvedConflicts!=null&&(!Array.isArray(value.resolvedConflicts)||!value.resolvedConflicts.every(id=>typeof id==='string')))throw Error('缓存冲突处理记录无效');
 return value;
}
function projectData(project){const value={...project};delete value.recoveryCopies;return value;}
function flattenCopies(project,additional=[]){
 const pending=[...(project.recoveryCopies??[]),...additional],seen=new Set([JSON.stringify(projectData(project))]),visited=new Set(),copies=[];
 for(let n=0;n<pending.length;n++){
  const copy=pending[n];if(!copy?.project||visited.has(copy.project))continue;visited.add(copy.project);
  pending.push(...(copy.project.recoveryCopies??[]));
  const value=projectData(copy.project),key=JSON.stringify(value);
  if(!seen.has(key)){seen.add(key);copies.push({date:copy.date,label:copy.label,project:clone(value)});}
 }
 if(copies.length)project.recoveryCopies=copies;else delete project.recoveryCopies;
 return project;
}
function safeMerge(base,local,remote){
 // Recovery documents are an additive archive, not an editable project field.
 const archived=[...(base.recoveryCopies??[]),...(local.recoveryCopies??[]),...(remote.recoveryCopies??[])];
 const merged=mergeProjects(projectData(base),projectData(local),projectData(remote));flattenCopies(merged.project,archived);
 try{validateProject(merged.project);return merged;}
 catch(error){return {project:flattenCopies(clone(local),archived),conflicts:[...merged.conflicts,'合并后的项目无效：'+error.message],invalid:true};}
}
function keepCopy(project,other,label){
 flattenCopies(project,[{date:new Date().toISOString(),label,project:other}]);
}
function conflictId(conflict){
 if(!conflict)return null;if(conflict.id)return conflict.id;
 // Stable compatibility identity for conflicts saved before IDs existed.
 const value=JSON.stringify(conflict);let a=2166136261,b=5381;
 for(let n=0;n<value.length;n++){a=Math.imul(a^value.charCodeAt(n),16777619);b=Math.imul(b,33)^value.charCodeAt(n);}
 return 'legacy-'+(a>>>0).toString(36)+'-'+(b>>>0).toString(36);
}
export class Store extends EventTarget{
 constructor({transport=cloud,storage=browserStorage(),prepareProject=async project=>project,seedLoader=async()=>{const r=await fetch(resolveAsset('data/project.json'),{cache:'no-store'});if(!r.ok)throw Error('初始资料无法载入');return r.json();}}={}){
  super();this.prepareProject=prepareProject;this.transport=transport;this.storage=storage;this.seedLoader=seedLoader;this.canonicalDesign=null;this.revision=0;this.dirty=false;this.state='loading';this.localSaved=true;this.saving=false;this.conflict=null;this.timer=null;this.loadingCloud=false;this.cloudBaselineReady=!transport.remote;
  this.cacheSnapshot=null;this.cacheConflict=null;this.cacheRaw=null;this.cacheRevision=0;this.cacheDirty=false;this.journalHeads={};this.observedJournals=new Map();this.journalSequence=0;this.journalId=globalThis.crypto?.randomUUID?.()??Date.now().toString(36)+'-'+Math.random().toString(36).slice(2);this.conflictSequence=0;this.resolvedConflicts=new Set();this.knownConflictIds=new Set();
  transport.addEventListener?.('state',()=>{if(transport.remote&&transport.state==='disconnected'&&this.p){this.cloudBaselineReady=false;this.state='disconnected';this.emit();}});
 }
 emit(type='state'){this.dispatchEvent(new Event(type));}
 authorize(project,preferredProject){return enforcePlanAuthority(project,this.canonicalDesign,{preferredProject});}
 authorizeCache(cache){
  this.authorize(cache.project,this.p);this.authorize(cache.base);if(cache.cacheBase)this.authorize(cache.cacheBase);
  if(cache.conflict){this.authorize(cache.conflict.project,this.p??cache.project);if(cache.conflict.mergeBase)this.authorize(cache.conflict.mergeBase);}
  return cache;
 }
 merge(base,local,remote){
  const b=this.authorize(clone(base)),l=this.authorize(clone(local)),r=this.authorize(clone(remote),l),merged=safeMerge(b,l,r);
  this.authorize(merged.project,l);return merged;
 }
 rejectCache(raw,error){this.rejectedCache={raw,error:error.message};this.cacheBlocked=true;this.localSaved=false;this.state='error';this.lastError='本机缓存无法读取，原始内容已保留，请先备份恢复：'+error.message;return Error(this.lastError,{cause:error});}
 rememberHeads(heads={}){for(const [id,n] of Object.entries(heads??{}))this.journalHeads[id]=Math.max(this.journalHeads[id]??0,n);}
 observeConflict(conflict){if(conflict)for(const id of [conflictId(conflict),...(conflict.relatedIds??[])])if(!this.resolvedConflicts.has(id))this.knownConflictIds.add(id);}
 rememberResolutions(ids=[]){for(const id of ids){this.resolvedConflicts.add(id);this.knownConflictIds.delete(id);}if(this.conflict&&this.resolvedConflicts.has(conflictId(this.conflict))){this.conflict=null;if(this.state==='conflict')this.state=this.transport.remote&&this.transport.state!=='ready'?'disconnected':this.dirty?'pending':'synced';}}
 inheritConflict(conflict){this.observeConflict(conflict);if(!this.conflict&&conflict&&!this.resolvedConflicts.has(conflictId(conflict))){this.conflict=clone(conflict);this.conflict.id=conflictId(conflict);this.state='conflict';}}
 setConflict(project,revision,merged,source='cloud',mergeBase=this.base){
  keepCopy(merged.project,project,source==='local'?'另一页面的本机冲突副本':'云端冲突副本');
  keepCopy(merged.project,mergeBase,'冲突前的项目副本');
  this.authorize(merged.project);
  this.observeConflict(this.conflict);const relatedIds=[...this.knownConflictIds],id=this.journalId+':conflict:'+ ++this.conflictSequence;this.knownConflictIds.add(id);
  this.p=merged.project;this.conflict={id,relatedIds,source,project:flattenCopies(clone(project)),revision,mergeBase:flattenCopies(clone(mergeBase)),invalidMerge:!!merged.invalid,fields:[...new Set(merged.conflicts)]};this.dirty=true;this.state='conflict';this.emit('conflict');
 }
 reconcileCache(latest){
  this.rememberResolutions(latest.resolvedConflicts);this.observeConflict(latest.conflict);
  const unobserved=Object.entries(this.journalHeads).some(([id,n])=>(latest.journalHeads?.[id]??0)<n);
  // Missing edits are deletions only when the other writer observed them.
  const ancestor=unobserved?(latest.revision<this.revision?latest.base:this.base):(this.cacheSnapshot??this.base);
  const merged=this.merge(ancestor,this.p,latest.project);
  if(merged.conflicts.length)this.setConflict(latest.project,latest.revision,merged,'local',ancestor);
  else{this.p=merged.project;this.inheritConflict(latest.conflict);}
  // Only the saved cloud baseline may advance the version, never a tab's project.
  if(latest.revision>this.revision){this.base=clone(latest.base);this.revision=latest.revision;}
  this.rememberHeads(latest.journalHeads);this.dirty=!equal(this.p,this.base);
 }
 recoverJournals(){
  if(typeof this.storage?.key!=='function'||typeof this.storage.length!=='number')return;
  const keys=Array.from({length:this.storage.length},(_,n)=>this.storage.key(n)).filter(key=>key?.startsWith(JOURNAL_PREFIX));
  for(const key of keys){
   let id=key.slice(JOURNAL_PREFIX.length),journal,immutable=false;
   try{journal=readCache(this.storage.getItem(key));if(!journal||!Number.isSafeInteger(journal.sequence)||journal.sequence<=0)throw Error('恢复记录无效');if(journal.cacheBase)validateProject(journal.cacheBase);if(journal.journalId!=null){if(typeof journal.journalId!=='string'||!journal.journalId||key!==JOURNAL_PREFIX+journal.journalId+':'+journal.sequence)throw Error('恢复记录标识无效');id=journal.journalId;immutable=true;}this.authorizeCache(journal);}
   catch(error){this.rejectedJournals??=[];if(!this.rejectedJournals.some(v=>v.key===key))this.rejectedJournals.push({key,error:error.message});continue;}
   this.observedJournals.set(key,{id,sequence:journal.sequence,immutable});this.rememberResolutions(journal.resolvedConflicts);this.observeConflict(journal.conflict);
   if(journal.sequence<=(this.journalHeads[id]??0))continue;
   if(journal.dirty||journal.conflict){
    if(journal.revision===this.revision){
     const ancestor=journal.cacheBase??journal.base,merged=this.merge(ancestor,this.p,journal.project);
     if(merged.conflicts.length)this.setConflict(journal.project,journal.revision,merged,'local',ancestor);
     else{this.p=merged.project;this.inheritConflict(journal.conflict);}
    }else keepCopy(this.p,journal.project,'其他页面尚未确认的本机恢复副本');
   }else if(!equal(projectData(this.p),projectData(journal.project)))keepCopy(this.p,journal.project,'其他页面已同步的恢复副本');
   this.rememberHeads(journal.journalHeads);this.journalHeads[id]=journal.sequence;this.dirty=!equal(this.p,this.base);
  }
 }
 compactJournals(retainedKey){
  for(const [key,journal] of this.observedJournals){
   // Legacy keys can still be overwritten by an old tab; never compare/remove them.
   if(journal.immutable&&key!==retainedKey&&journal.sequence<=(this.journalHeads[journal.id]??0)){this.storage.removeItem?.(key);this.observedJournals.delete(key);}
  }
 }
 writeCacheItem(key,serialized){
  try{this.storage.setItem(key,serialized);return;}catch(error){
   if(error.name!=='QuotaExceededError'&&!/quota/i.test(error.message))throw error;
   // A previous release may already occupy nearly all available space. Replace
   // old encodings losslessly before retrying; never clear the cache, remove
   // user data, or rewrite a mutable journal that an old tab could still update.
   const keys=[KEY];if(typeof this.storage.key==='function'&&typeof this.storage.length==='number')for(let n=0;n<this.storage.length;n++){const candidate=this.storage.key(n);if(candidate?.startsWith(JOURNAL_PREFIX))keys.push(candidate);}
   for(const candidate of keys){try{
    const raw=this.storage.getItem(candidate);if(!raw)continue;const cache=readCache(raw);
    if(candidate!==KEY&&(!cache.journalId||candidate!==JOURNAL_PREFIX+cache.journalId+':'+cache.sequence))continue;
    const compact=encodeProjectCache(cache);if(compact.length<raw.length&&this.storage.getItem(candidate)===raw)this.storage.setItem(candidate,compact);
   }catch{/* Invalid or concurrently replaced recovery data stays untouched. */}}
   this.storage.setItem(key,serialized);
  }
 }
 cache(){
  if(this.cacheBlocked||!this.p){this.localSaved=false;return;}
  try{
   if(!this.storage)throw Error('本机缓存不可用');
   const raw=this.storage.getItem(KEY);let latest;
   try{latest=readCache(raw);if(latest)this.authorizeCache(latest);}catch(error){throw this.rejectCache(raw,error);}
   if(latest&&raw!==this.cacheRaw)this.reconcileCache(latest);
   this.recoverJournals();this.authorize(this.p);this.authorize(this.base);flattenCopies(this.p);validateProject(this.p);validateProject(this.base);
   const enumerable=typeof this.storage.key==='function'&&typeof this.storage.length==='number';
   const journalChanged=enumerable&&(!equal(this.p,this.cacheSnapshot)||!equal(this.conflict,this.cacheConflict)||this.revision!==this.cacheRevision||this.dirty!==this.cacheDirty);
   if(journalChanged){this.journalSequence++;this.journalHeads[this.journalId]=this.journalSequence;}
   const saved={project:this.p,base:this.base,revision:this.revision,dirty:this.dirty,conflict:this.conflict,journalHeads:this.journalHeads,resolvedConflicts:[...this.resolvedConflicts]};
   // Immutable keys let a new durable journal safely subsume observed journals.
   const journalKey=JOURNAL_PREFIX+this.journalId+':'+this.journalSequence;
   if(journalChanged)this.writeCacheItem(journalKey,encodeProjectCache({...saved,cacheBase:this.cacheSnapshot??this.base,journalId:this.journalId,sequence:this.journalSequence}));
   const serialized=encodeProjectCache(saved);this.writeCacheItem(KEY,serialized);
   if(journalChanged)this.compactJournals(journalKey);
   this.cacheRaw=serialized;this.cacheSnapshot=clone(this.p);this.cacheConflict=clone(this.conflict);this.cacheRevision=this.revision;this.cacheDirty=this.dirty;this.localSaved=true;
  }catch(error){this.localSaved=false;if(!this.cacheBlocked)this.lastError='本机保存失败：'+error.message;}
 }
 async init(){
  let cache,raw;
  try{raw=this.storage?.getItem(KEY)??null;cache=readCache(raw);}catch(error){const failure=this.rejectCache(raw,error);this.emit();throw failure;}
  let seed;
  try{seed=await this.seedLoader();validateProject(seed);this.canonicalDesign=clone(seed.design);}catch(error){
   if(!cache)throw error;
   if(!hasCurrentPlanAuthority(cache.project)){
    this.rejectedCache={raw,error:error.message};this.cacheBlocked=true;this.localSaved=false;this.state='error';this.lastError='当前图纸暂无法载入，本机资料已保留，可导出恢复：'+error.message;this.emit();throw Error(this.lastError,{cause:error});
   }
   this.canonicalDesign=clone(cache.project.design);this.lastError='源图纸暂不可读，正在使用本机已保存的当前图纸：'+error.message;
  }
  if(cache){this.authorizeCache(cache);this.p=cache.project;this.base=cache.base;this.revision=cache.revision;this.dirty=cache.dirty;this.conflict=cache.conflict??null;this.rememberResolutions(cache.resolvedConflicts);this.observeConflict(this.conflict);this.cacheConflict=clone(this.conflict);this.cacheRevision=this.revision;this.cacheDirty=this.dirty;this.rememberHeads(cache.journalHeads);this.cacheSnapshot=clone(this.p);this.cacheRaw=raw;}
  else{this.p=this.authorize(seed);this.base=clone(this.p);this.cacheSnapshot=clone(this.p);}
  this.recoverJournals();
  if(this.transport.remote&&this.transport.state!=='ready'){this.state=this.conflict?'conflict':'disconnected';this.cache();this.emit();return this.p;}
  try{await this.refreshCloud();}catch(e){this.lastError=e.message;this.state='offline';}this.cache();this.emit();return this.p;
 }
 connect(){
  if(this.connectingPromise){this.transport.focus?.();return this.connectingPromise;}
  this.loadingCloud=true;this.cloudBaselineReady=!this.transport.remote;this.state='connecting';this.emit();
  this.connectingPromise=(async()=>{try{await this.transport.connect();await this.refreshCloud();this.emit('remote');}catch(e){this.lastError=e.message;this.state=this.transport.remote&&this.transport.state!=='ready'?'disconnected':'error';throw e;}})().finally(()=>{this.connectingPromise=null;this.loadingCloud=false;this.cache();this.emit();if(this.dirty&&!this.conflict&&this.cloudBaselineReady&&this.transport.state==='ready')this.schedule();});return this.connectingPromise;
 }
 async refreshCloud(){
  const r=await this.transport.request('/api/project',{cache:'no-store'});if(!r.ok)throw Error('无法读取云端项目');
  const data=await r.json();validateProject(data.project);validRevision(data.revision);
  const server=this.authorize(clone(data.project),this.p),legacy=this.transport.legacyCache,previousConflict=this.conflict;let mergedRemote=server,conflicts=[],invalid=false;
  if(legacy?.dirty){validateProject(legacy.project);validateProject(legacy.base);this.authorizeCache(legacy);const merged=this.merge(legacy.base,legacy.project,server);mergedRemote=merged.project;conflicts.push(...merged.conflicts);invalid||=!!merged.invalid;}
  let candidate=clone(mergedRemote);
  if(this.dirty){const merged=this.merge(this.base,this.p,mergedRemote);candidate=merged.project;conflicts.push(...merged.conflicts);invalid||=!!merged.invalid;}
  if(legacy?.dirty)keepCopy(candidate,legacy.project,'旧工作台本机待同步副本');
  this.authorize(candidate);
  validateProject(candidate);this.cloudBaselineReady=true;
  if(conflicts.length){this.setConflict(server,data.revision,{project:candidate,conflicts,invalid});return;}
  this.p=candidate;
  if(previousConflict){this.conflict=previousConflict;keepCopy(this.p,server,'处理冲突期间读取的云端副本');this.authorize(this.p);this.dirty=!equal(this.p,this.base);this.state='conflict';return;}
  this.base=server;this.revision=data.revision;this.dirty=!equal(this.p,server);this.conflict=null;this.state=this.dirty?'pending':'synced';
  if(!this.dirty)this.transport.acknowledgeLegacy?.();else this.schedule();
 }
 change(fn){
  const previous=clone(this.p);try{fn(this.p);this.authorize(this.p,previous);validateProject(this.p);}catch(e){this.p=previous;throw e;}
  this.p.updatedAt=new Date().toISOString();this.dirty=true;this.cache();if(!this.conflict&&!this.cacheBlocked)this.state=this.transport.remote&&this.transport.state!=='ready'?'disconnected':'pending';this.emit();this.schedule();
 }
 schedule(){clearTimeout(this.timer);this.timer=setTimeout(()=>this.sync(),450);}
 async sync(){
  if(this.saving||this.loadingCloud||this.conflict||!this.dirty||this.cacheBlocked)return;
  if(this.transport.remote&&(this.transport.state!=='ready'||!this.cloudBaselineReady)){this.state=this.transport.state!=='ready'?'disconnected':'error';if(!this.cloudBaselineReady)this.lastError='尚未读取云端现有项目，本机改动已保留。请重试连接后同步';this.emit();return;}
  this.cache();if(this.conflict||this.cacheBlocked)return;
  this.saving=true;this.state='saving';this.emit();const initialSnapshot=clone(this.p),initialRevision=this.revision,initialBase=this.base;let snapshot;
  try{
   snapshot=this.authorize(await this.prepareProject(clone(initialSnapshot)),initialSnapshot);validateProject(snapshot);this.cache();
   if(this.conflict||this.cacheBlocked||this.loadingCloud)return;
   if(this.transport.remote&&(this.transport.state!=='ready'||!this.cloudBaselineReady)){this.state=this.transport.state!=='ready'?'disconnected':'error';return;}
   if(this.revision!==initialRevision||this.base!==initialBase){this.state=this.dirty?'pending':'synced';return;}
   const prepared=this.merge(initialSnapshot,this.p,snapshot);validateProject(prepared.project);this.p=prepared.project;
   const r=await this.transport.request('/api/project',{method:'PUT',headers:{'Content-Type':'application/json'},body:JSON.stringify({revision:initialRevision,project:snapshot})});const data=await r.json();
   if(r.status===409){
    validateProject(data.project);validRevision(data.revision);this.authorize(data.project,this.p);const merged=this.merge(this.base,this.p,data.project);
    if(merged.conflicts.length)this.setConflict(data.project,data.revision,merged);
    else{this.p=merged.project;this.base=clone(data.project);this.revision=data.revision;this.dirty=!equal(this.p,this.base);this.state=this.dirty?'pending':'synced';this.emit('remote');}
   }else if(!r.ok)throw Error(data.error||'保存失败');
   else{validRevision(data.revision);this.revision=data.revision;this.base=clone(snapshot);this.dirty=!equal(this.p,snapshot);this.state=this.dirty?'pending':'synced';this.lastError='';if(!this.dirty)this.transport.acknowledgeLegacy?.();}
  }catch(e){this.lastError=e.message;this.state=this.transport.remote&&this.transport.state!=='ready'?'disconnected':globalThis.navigator?.onLine===false?'offline':'error';}
  finally{this.saving=false;this.cache();this.emit();if(this.dirty&&this.state==='pending')this.schedule();}
 }
 resolve(useLocal){
  if(!this.conflict)return;
  const conflict=this.conflict,local=clone(this.p);this.observeConflict(conflict);
  let candidate=useLocal?this.merge(conflict.mergeBase??this.base,local,conflict.project).project:this.authorize(clone(conflict.project),local);
  flattenCopies(candidate,local.recoveryCopies??[]);
  keepCopy(candidate,useLocal?conflict.project:local,useLocal?'冲突时保留的另一份项目':'冲突时保留的本机项目');this.authorize(candidate,local);validateProject(candidate);this.p=candidate;
  if(conflict.source!=='local'){this.base=clone(conflict.project);this.revision=conflict.revision;}
  this.rememberResolutions([...this.knownConflictIds]);
  this.conflict=null;this.dirty=!equal(this.p,this.base);this.state=this.dirty?'pending':'synced';this.cache();this.emit('remote');this.emit();if(this.dirty&&!this.conflict)this.schedule();else if(!this.conflict)this.transport.acknowledgeLegacy?.();
 }
}
