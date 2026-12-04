import {BRIDGE_MODE,CLOUD_ORIGIN} from './paths.js';
export const PROTOCOL='home-cloud-v1';
export function validMessage(event,expected){return event.origin===expected.origin&&event.source===expected.source&&event.data?.protocol===PROTOCOL&&event.data?.nonce===expected.nonce;}
export async function packRequest(path,options={}){let body=options.body;if(body instanceof Blob)body=await body.arrayBuffer();return {path,method:(options.method||'GET').toUpperCase(),headers:Object.fromEntries(new Headers(options.headers||{})),body:body??null};}
export class CloudConnection extends EventTarget{
 constructor({host=globalThis.window,origin=CLOUD_ORIGIN,remote=BRIDGE_MODE}={}){super();this.host=host;this.origin=origin;this.remote=remote;this.state=remote?'disconnected':'ready';this.pending=new Map();this.legacyCache=null;this.counter=0;this.listener=event=>this.receive(event);host?.addEventListener('message',this.listener);}
 focus(){if(this.popup&&!this.popup.closed)this.popup.focus();}
 emit(){this.dispatchEvent(new Event('state'));}
 connect(){
  if(!this.remote)return Promise.resolve();if(this.state==='ready'&&this.popup&&!this.popup.closed){this.popup.focus();return Promise.resolve();}
  this.cancel('云端连接已重新打开');this.nonce=crypto.randomUUID();const url=new URL('/cloud-bridge.html',this.origin);url.searchParams.set('clientOrigin',this.host.location.origin);url.searchParams.set('nonce',this.nonce);
  this.popup=this.host.open(url.href,'home-cloud-'+this.nonce,'popup,width=430,height=540');if(!this.popup){this.state='disconnected';this.emit();return Promise.reject(Error('浏览器阻止了登录窗口，请允许本站打开弹窗后再连接'));}
  this.state='connecting';this.emit();
  return new Promise((resolve,reject)=>{this.readyResolve=resolve;this.readyReject=reject;this.hello=setInterval(()=>{if(this.popup?.closed){this.disconnect();return;}try{this.popup.postMessage({protocol:PROTOCOL,nonce:this.nonce,type:'hello'},this.origin);}catch{}},600);this.waitTimer=setTimeout(()=>{this.cancel('尚未连接云端。完成登录后，请关闭登录窗口，再点击连接云端');this.state='disconnected';this.emit();},120000);});
 }
 receive(event){if(!validMessage(event,{origin:this.origin,source:this.popup,nonce:this.nonce}))return;const msg=event.data;
  if(msg.type==='ready'){if(this.state==='ready')return;clearInterval(this.hello);clearTimeout(this.waitTimer);this.state='ready';this.legacyCache=msg.legacyCache||null;this.readyResolve?.();this.readyResolve=null;this.readyReject=null;this.watch=setInterval(()=>{if(this.popup?.closed)this.disconnect();},1200);this.emit();return;}
  if(msg.type!=='response')return;const pending=this.pending.get(msg.id);if(!pending)return;clearTimeout(pending.timer);this.pending.delete(msg.id);if(msg.error){pending.reject(Error(msg.error));return;}pending.resolve(new Response(msg.body,{status:msg.status,headers:msg.headers}));
 }
 async request(path,options={}){if(!this.remote)return fetch(path,options);if(this.state!=='ready'||!this.popup||this.popup.closed){this.disconnect();throw Error('云端未连接，请点击连接云端；本机修改会保留');}const payload=await packRequest(path,options),id=++this.counter;return new Promise((resolve,reject)=>{const timer=setTimeout(()=>{this.pending.delete(id);reject(Error('云端响应超时，请重试；本机修改已保留'));},60000);this.pending.set(id,{resolve,reject,timer});try{this.popup.postMessage({protocol:PROTOCOL,nonce:this.nonce,type:'request',id,...payload},this.origin,payload.body instanceof ArrayBuffer?[payload.body]:[]);}catch(e){clearTimeout(timer);this.pending.delete(id);reject(e);}});}
 acknowledgeLegacy(){if(this.state==='ready'&&this.legacyCache){this.popup.postMessage({protocol:PROTOCOL,nonce:this.nonce,type:'legacy-adopted'},this.origin);this.legacyCache=null;}}
 cancel(message){clearInterval(this.hello);clearInterval(this.watch);clearTimeout(this.waitTimer);this.readyReject?.(Error(message));this.readyResolve=null;this.readyReject=null;for(const v of this.pending.values()){clearTimeout(v.timer);v.reject(Error(message));}this.pending.clear();}
 disconnect(){const changed=this.state!=='disconnected';this.cancel('云端窗口已关闭；本机修改会保留，重新连接即可继续同步');this.state='disconnected';if(changed)this.emit();}
}
export const cloud=new CloudConnection();
export const apiFetch=(path,options)=>cloud.request(path,options);
