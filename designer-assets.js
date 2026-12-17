// Durable, content-addressed storage for native designer binary assets. Project
// JSON stores manifests; backups and private file storage carry the actual bytes.
const REF='__renovationAsset',VERSION=1,MAX_BYTES=256*1024*1024;
const encoder=new TextEncoder(),decoder=new TextDecoder();
const clone=v=>structuredClone(v);
const digest=async bytes=>Array.from(new Uint8Array(await globalThis.crypto.subtle.digest('SHA-256',bytes)),n=>n.toString(16).padStart(2,'0')).join('');
const hashPattern=/^[a-f0-9]{64}$/,idPattern=/^[A-Za-z0-9_-]{1,160}$/;
const isRef=value=>value&&typeof value==='object'&&!Array.isArray(value)&&Object.hasOwn(value,REF);
const encode=bytes=>{let result='';for(let i=0;i<bytes.length;i+=24576)result+=btoa(String.fromCharCode(...bytes.subarray(i,i+24576)));return result;};
function decode(value){
 if(typeof value!=='string'||value.length>Math.ceil(MAX_BYTES/3)*4||value.length%4!==0||!/^[A-Za-z0-9+/]*={0,2}$/.test(value))throw Error('资源 base64 数据无效');
 const text=atob(value),bytes=new Uint8Array(text.length);for(let i=0;i<text.length;i++)bytes[i]=text.charCodeAt(i);return bytes;
}
async function bytesOf(value){
 if(value instanceof Uint8Array)return value;
 if(value instanceof ArrayBuffer)return new Uint8Array(value);
 if(typeof Blob!=='undefined'&&value instanceof Blob)return new Uint8Array(await value.arrayBuffer());
 throw Error('资源内容不是有效二进制数据');
}
function validateRef(ref){
 if(!isRef(ref)||ref[REF]!==VERSION||(typeof ref.sha256!=='string'||!hashPattern.test(ref.sha256))||!Number.isSafeInteger(ref.byteLength)||ref.byteLength<0||ref.byteLength>MAX_BYTES||!['base64','utf8','json'].includes(ref.encoding)||typeof ref.mime!=='string'||ref.mime.length>160||!Array.isArray(ref.chunks)||!ref.chunks.length||ref.chunks.length>4096)throw Error('设计器资源引用无效');
 let total=0;for(const chunk of ref.chunks){if(!chunk||(typeof chunk.sha256!=='string'||!hashPattern.test(chunk.sha256))||!Number.isSafeInteger(chunk.byteLength)||chunk.byteLength<0||chunk.byteLength>15*1024*1024||(chunk.fileId!==undefined&&(typeof chunk.fileId!=='string'||!idPattern.test(chunk.fileId))))throw Error('设计器资源分片引用无效');total+=chunk.byteLength;}
 if(total!==ref.byteLength)throw Error('设计器资源分片长度不匹配');return ref;
}
function validateAssets(design){
 const assets=design?.designerAssets;if(assets===undefined)return;
 if(!assets||Array.isArray(assets)||typeof assets!=='object')throw Error('设计器资源清单无效');
 for(const key of ['models','underlays'])if(assets[key]!==undefined&&!Array.isArray(assets[key]))throw Error(`${key} 资源必须是数组`);
 if(assets.fmLib!==undefined&&!Array.isArray(assets.fmLib)&&!isRef(assets.fmLib))throw Error('自由模型库必须是数组或有效资源引用');
 for(const model of assets.models??[])if(!model||typeof model!=='object'||Array.isArray(model)||typeof model.id!=='string'||!model.id||(!isRef(model.b64)&&typeof model.b64!=='string'))throw Error('导入模型资源无效');
 for(const underlay of assets.underlays??[])if(underlay!==null&&(!underlay||typeof underlay!=='object'||Array.isArray(underlay)))throw Error('底图资源无效');
}

// Plain manifests remain inspectable without opening IndexedDB or downloading.
export function collectDesignerAssetReferences(design){
 const found=[];let count=0;
 function visit(value,path=[],depth=0){
  if(depth>64||++count>500000)throw Error('设计器资源清单过于复杂');
  if(isRef(value)){validateRef(value);found.push({...clone(value),path:path.join('.')});return;}
  if(value&&typeof value==='object')for(const [key,child]of Object.entries(value))visit(child,[...path,key],depth+1);
 }
 validateAssets(design);visit(design);return found;
}

export function createIndexedDBDesignerAssetStorage({indexedDB=globalThis.indexedDB,database='renovation-designer-assets-v1'}={}){
 let opening;
 function open(){
  if(!indexedDB)return Promise.reject(Error('无法使用本地资源仓库，未保存模型资源'));
  return opening??=new Promise((resolve,reject)=>{
   const request=indexedDB.open(database,1);
   request.onupgradeneeded=()=>{if(!request.result.objectStoreNames.contains('assets'))request.result.createObjectStore('assets');};
   request.onsuccess=()=>resolve(request.result);request.onerror=()=>reject(request.error??Error('无法打开本地资源仓库'));
  });
 }
 async function get(key){const db=await open();return new Promise((resolve,reject)=>{const request=db.transaction('assets','readonly').objectStore('assets').get(key);request.onsuccess=()=>resolve(request.result);request.onerror=()=>reject(request.error);});}
 async function put(key,value){const db=await open();return new Promise((resolve,reject)=>{const tx=db.transaction('assets','readwrite');tx.objectStore('assets').put(value,key);tx.oncomplete=()=>resolve();tx.onabort=()=>reject(tx.error??Error('资源仓库写入失败'));tx.onerror=()=>reject(tx.error);});}
 return {get,put};
}

export function createDesignerAssetVault({storage=createIndexedDBDesignerAssetStorage(),upload,loadBlob,chunkSize=8*1024*1024,jsonThreshold=65536}={}){
 if(!storage||typeof storage.get!=='function'||typeof storage.put!=='function'||!Number.isSafeInteger(chunkSize)||chunkSize<1024||chunkSize>15*1024*1024)throw Error('设计器资源仓库配置无效');
 async function store(bytes,{encoding,mime='application/octet-stream'}){
  if(bytes.length>MAX_BYTES)throw Error('单个设计器资源超过 256MB，无法保存');
  const chunks=[];
  for(let offset=0;offset<bytes.length||offset===0;offset+=chunkSize){
   const part=bytes.slice(offset,Math.min(offset+chunkSize,bytes.length)),sha256=await digest(part),old=await storage.get(sha256);
   if(!old)await storage.put(sha256,{bytes:part});
   chunks.push({sha256,byteLength:part.length,...old?.fileId?{fileId:old.fileId}:{}});
  }
  return {[REF]:VERSION,sha256:await digest(bytes),byteLength:bytes.length,encoding,mime,chunks};
 }
 async function readChunk(chunk){
  let record=await storage.get(chunk.sha256),bytes;
  if(record)bytes=await bytesOf(record.bytes);
  else if(chunk.fileId&&loadBlob){bytes=await bytesOf(await loadBlob({id:chunk.fileId,sha256:chunk.sha256,byteLength:chunk.byteLength}));record={bytes,fileId:chunk.fileId};}
  else throw Error(`缺少设计器资源 ${chunk.sha256.slice(0,12)}，请恢复带资源的备份或连接私有文件存储`);
  if(bytes.length!==chunk.byteLength||await digest(bytes)!==chunk.sha256)throw Error('设计器资源内容校验失败，未载入损坏模型');
  if(!(await storage.get(chunk.sha256)))await storage.put(chunk.sha256,record);
  return {bytes,record};
 }
 async function readAsset(ref){
  validateRef(ref);const bytes=new Uint8Array(ref.byteLength);let offset=0;
  for(const chunk of ref.chunks){const part=await readChunk(chunk);bytes.set(part.bytes,offset);offset+=part.bytes.length;}
  if(await digest(bytes)!==ref.sha256)throw Error('设计器资源完整性校验失败');return bytes;
 }
 async function transform(value,fn,path=[],depth=0){
  if(depth>64)throw Error('设计器资源层级过深');
  const replacement=await fn(value,path);if(replacement!==undefined)return replacement;
  if(Array.isArray(value)){const result=[];for(let i=0;i<value.length;i++)result.push(await transform(value[i],fn,[...path,String(i)],depth+1));return result;}
  if(value&&typeof value==='object'){const result={};for(const [key,child]of Object.entries(value))Object.defineProperty(result,key,{value:await transform(child,fn,[...path,key],depth+1),enumerable:true,writable:true,configurable:true});return result;}
  return value;
 }
 async function externalizeDesignerAssets(design){
  validateAssets(design);collectDesignerAssetReferences(design);
  return transform(design,async(value,path)=>{
   if(isRef(value))return clone(validateRef(value));
   if(path.at(-1)==='b64'&&path[0]==='designerAssets'&&path[1]==='models')return store(decode(value),{encoding:'base64'});
   if(typeof value==='string'&&/^data:[^,]*,/.test(value))return store(encoder.encode(value),{encoding:'utf8',mime:'text/plain'});
   if(value&&typeof value==='object'&&((path.at(-1)==='model'&&path.at(-2)==='opt')||(path[0]==='designerAssets'&&path.at(-1)==='fmLib'))){const bytes=encoder.encode(JSON.stringify(value));if(bytes.length>=jsonThreshold)return store(bytes,{encoding:'json',mime:'application/json'});}
  });
 }
 async function hydrateDesignerAssets(design){
  validateAssets(design);collectDesignerAssetReferences(design);
  const hydrated=await transform(design,async value=>{
   if(!isRef(value))return undefined;
   const bytes=await readAsset(value);
   if(value.encoding==='base64')return encode(bytes);
   if(value.encoding==='utf8')return decoder.decode(bytes);
   try{return JSON.parse(decoder.decode(bytes));}catch{throw Error('自由模型资源 JSON 校验失败');}
  });
  validateAssets(hydrated);return hydrated;
 }
 async function ensureRemoteAssets(design){
  if(typeof upload!=='function')throw Error('尚未配置设计器私有资源上传');
  collectDesignerAssetReferences(design);
  return transform(design,async value=>{
   if(!isRef(value))return undefined;
   const ref=clone(validateRef(value));await readAsset(ref);
   for(const chunk of ref.chunks){
    if(chunk.fileId)continue;
    const {bytes,record}=await readChunk(chunk);let fileId=record.fileId;
    if(!fileId){const uploaded=await upload({bytes:bytes.slice(),sha256:chunk.sha256,mime:'application/octet-stream',name:`designer-${chunk.sha256}.bin`});fileId=typeof uploaded==='string'?uploaded:uploaded?.id;}
    if(typeof fileId!=='string'||!idPattern.test(fileId))throw Error('私有资源上传必须返回有效文件 ID，不能保存下载密钥或 URL');
    chunk.fileId=fileId;await storage.put(chunk.sha256,{...record,bytes,fileId});
   }
   return ref;
  });
 }
 const exportManifest=design=>collectDesignerAssetReferences(design);
 async function exportAssetBundle(design){
  const manifest=exportManifest(design),assets=[],seen=new Set;
  for(const ref of manifest)for(const chunk of ref.chunks){if(seen.has(chunk.sha256))continue;const {bytes}=await readChunk(chunk);assets.push({sha256:chunk.sha256,b64:encode(bytes)});seen.add(chunk.sha256);}
  return {version:VERSION,manifest,assets};
 }
 async function importAssetBundle(bundle){
  if(!bundle||bundle.version!==VERSION||!Array.isArray(bundle.assets)||!Array.isArray(bundle.manifest)||bundle.assets.length>100000)throw Error('设计器资源备份无效');
  bundle.manifest.forEach(validateRef);const entries=[],seen=new Set;
  for(const asset of bundle.assets){if(!asset||(typeof asset.sha256!=='string'||!hashPattern.test(asset.sha256))||seen.has(asset.sha256))throw Error('设计器资源备份引用无效');const bytes=decode(asset.b64);if(await digest(bytes)!==asset.sha256)throw Error('设计器资源备份校验失败');entries.push([asset.sha256,{bytes}]);seen.add(asset.sha256);}
  const staged=new Map(entries);
  for(const ref of bundle.manifest){
   const full=new Uint8Array(ref.byteLength);let offset=0;
   for(const chunk of ref.chunks){
    const record=staged.get(chunk.sha256)??await storage.get(chunk.sha256);
    if(!record)throw Error('设计器资源备份缺少分片，未恢复空模型');
    const bytes=await bytesOf(record.bytes);
    if(bytes.length!==chunk.byteLength||await digest(bytes)!==chunk.sha256)throw Error('设计器资源备份分片校验失败');
    full.set(bytes,offset);offset+=bytes.length;
   }
   if(await digest(full)!==ref.sha256)throw Error('设计器资源备份完整性校验失败');
  }
  for(const [key,entry]of entries){const old=await storage.get(key);await storage.put(key,{...old,...entry});}
 }
 return {externalizeDesignerAssets,hydrateDesignerAssets,ensureRemoteAssets,exportManifest,exportAssetBundle,importAssetBundle,readAsset};
}
