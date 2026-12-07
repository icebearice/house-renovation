import {refreshLayoutResolutions} from './layout-upgrade.js?v=c949b3a3fe01';
import {createDesignerBridge} from './designer-adapter.js?v=c949b3a3fe01';
import {mergeStudioDraft} from './studio-state.js?v=c949b3a3fe01';
import {clone} from './model.js?v=c949b3a3fe01';
import {resolveAsset} from './paths.js?v=c949b3a3fe01';
const current=store=>store.p.draftDesign??store.p.design;
export function mountStudio({host,store,assetVault,onOverview,onBackup,onError=()=>{}}){
 host.innerHTML='<div class="studio-tools"><div><strong>完整设计工作台</strong><span id="studio-state" aria-live="polite">正在载入当前项目…</span></div><div class="actions"><button id="studio-overview">空间总览</button><button id="studio-backup">导出项目备份</button><button id="studio-reload" hidden>载入已保存稿</button><button id="studio-keep" hidden>保留此处编辑</button><button id="studio-save" class="primary">保存当前设计</button></div></div><div class="studio-frame-host"></div>';
 const status=host.querySelector('#studio-state'),frameHost=host.querySelector('.studio-frame-host'),iframe=document.createElement('iframe');iframe.title='当前项目完整装修设计器';iframe.src=resolveAsset('designer.html');iframe.allow='fullscreen';iframe.className='studio-frame';
 let bridge,dead=false,epoch=0,base=clone(current(store)),queue=Promise.resolve(),failure=null,pendingConflict=null,lastConflict;
 const say=(text,error=false)=>{status.textContent=text;status.classList.toggle('error',error);};
 function accept(design){const at=epoch;queue=queue.then(async()=>{if(dead||at!==epoch)return;const compact=await assetVault.externalizeDesignerAssets(design);if(dead||at!==epoch)return;const result=mergeStudioDraft(store.p,base,compact);
  if(result.conflicts.length){pendingConflict=compact;const key=JSON.stringify(compact);if(lastConflict!==key){const backup=clone(store.p);backup.draftDesign=clone(compact);store.change(p=>{p.recoveryCopies??=[];p.recoveryCopies.push({date:new Date().toISOString(),label:'完整设计器冲突编辑副本',project:backup});});lastConflict=key;}host.querySelector('#studio-reload').hidden=false;host.querySelector('#studio-keep').hidden=false;throw Error('设计有同时修改，已保留两份；请选择保留此处编辑或载入已保存稿');}
  if(JSON.stringify(current(store))!==JSON.stringify(result.design))store.change(p=>{p.draftDesign=result.design;refreshLayoutResolutions(p);});base=clone(compact);failure=null;say(store.localSaved?'设计已保存在此浏览器':'设计尚未持久保存，请立即导出备份',!store.localSaved);
 }).catch(error=>{failure=error;say(error.message,true);onError(error);});return queue;}
 async function save(){await queue;if(failure)throw failure;await store.sync();say(store.state==='synced'?'设计已同步保存':store.localSaved?'设计已保存在此浏览器':'本机保存失败，请导出备份',!store.localSaved);}
 bridge=createDesignerBridge({iframe,onChange:accept,onSaveRequested:()=>save().catch(onError),onError:error=>{failure=error;say(error.message,true);onError(error);},onReady:()=>say('正在同步当前草稿…'),onLoaded:()=>say('当前草稿已载入，所有工具使用此项目')});frameHost.append(iframe);
 async function reload(){
  const at=++epoch;await queue;if(dead||at!==epoch)return;
  const snapshot=clone(current(store));let hydrated;
  try{hydrated=await assetVault.hydrateDesignerAssets(snapshot);}catch(error){if(dead||at!==epoch)return;failure=error;throw error;}
  if(dead||at!==epoch)return;
  base=snapshot;failure=null;pendingConflict=null;host.querySelector('#studio-reload').hidden=true;host.querySelector('#studio-keep').hidden=true;
  bridge.setProject({...store.p,draftDesign:hydrated});say('当前草稿已载入，所有工具使用此项目');
 }
 const boot=reload().catch(error=>{failure=error;say(error.message,true);onError(error);});
 async function flush(){await boot;await bridge.flush();await queue;if(failure)throw failure;return clone(current(store));}
 host.querySelector('#studio-save').onclick=()=>flush().then(save).catch(onError);
 host.querySelector('#studio-overview').onclick=()=>flush().then(onOverview).catch(onError);
 host.querySelector('#studio-backup').onclick=()=>onBackup();
 host.querySelector('#studio-reload').onclick=()=>reload().catch(onError);
 host.querySelector('#studio-keep').onclick=()=>{if(!pendingConflict)return;const local=pendingConflict;base=clone(current(store));pendingConflict=null;failure=null;accept(local).then(()=>{if(!failure){host.querySelector('#studio-reload').hidden=true;host.querySelector('#studio-keep').hidden=true;}});};
 return {flush,reload,destroy(){dead=true;epoch++;bridge.destroy();iframe.remove();}};
}
