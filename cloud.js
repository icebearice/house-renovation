import {BRIDGE_MODE,resolveAsset} from './paths.js?v=f2ae4cae9c20';
import {DeviceIdentity,bodyDigest,signaturePayload,base64url} from './device-auth.js?v=f2ae4cae9c20';
// Historical relay recovery validation; active saves use signed HTTP.
export const PROTOCOL='home-cloud-v1';
export function validMessage(event,expected){return event.origin===expected.origin&&event.source===expected.source&&event.data?.protocol===PROTOCOL&&event.data?.nonce===expected.nonce;}
export async function packRequest(path,options={}){let body=options.body;if(body instanceof Blob)body=await body.arrayBuffer();return {path,method:(options.method||'GET').toUpperCase(),headers:Object.fromEntries(new Headers(options.headers||{})),body:body??null};}
function allowed(method,path){return path==='/api/project'&&['GET','PUT'].includes(method)||path==='/api/files'&&method==='POST'||method==='GET'&&(/^\/api\/history(?:\/\d+)?$/.test(path)||/^\/api\/files\/[\da-f-]{36}$/.test(path));}
async function bytesOf(body){if(body==null)return new Uint8Array();if(body instanceof Blob)return new Uint8Array(await body.arrayBuffer());if(body instanceof ArrayBuffer)return new Uint8Array(body);if(ArrayBuffer.isView(body))return new Uint8Array(body.buffer,body.byteOffset,body.byteLength);if(typeof body==='string')return new TextEncoder().encode(body);throw Error('不支持的请求内容');}
function admissionPayload(value){return new TextEncoder().encode(JSON.stringify(['home-gateway-admission-v1',value.gatewayOrigin,value.clientOrigin,value.deviceId,value.method,value.path,value.bodyHash,value.contentType,value.fileName,value.admissionId,value.issuedAt]));}
export class CloudConnection extends EventTarget{
 constructor({host=globalThis.window,remote=BRIDGE_MODE,identity=new DeviceIdentity(),fetcher=globalThis.fetch.bind(globalThis),configLoader=async()=>{const response=await fetch(resolveAsset('cloud-config.json'),{cache:'no-store'});if(!response.ok)throw Error('跨设备保存配置暂不可用');return response.json();}}={}){super();this.host=host;this.remote=remote;this.identity=identity;this.fetcher=fetcher;this.configLoader=configLoader;this.state=remote?'disconnected':'ready';this.legacyCache=null;}
 emit(){this.dispatchEvent(new Event('state'));}
 focus(){}
 async enrollment(){return this.identity.enrollment();}
 connect(){if(!this.remote)return Promise.resolve();if(this.connecting)return this.connecting;this.state='connecting';this.emit();this.connecting=(async()=>{const config=await this.configLoader();if(!config.gatewayOrigin)throw Error('跨设备保存尚待接通，本机项目已保留');const target=new URL(config.gatewayOrigin);if(target.href!==target.origin+'/'||target.username||target.password||!(target.protocol==='https:'||target.protocol==='http:'&&['localhost','127.0.0.1'].includes(target.hostname)))throw Error('保存接口配置无效');this.origin=target.origin;await this.identity.enrollment();this.state='ready';this.emit();})().catch(error=>{this.disconnect();throw error;}).finally(()=>this.connecting=null);return this.connecting;}
 async request(path,options={}){
  if(!this.remote)return this.fetcher(path,options);
  const method=(options.method||'GET').toUpperCase();if(!allowed(method,path))throw Error('不支持的云端请求路径');
  if(this.state!=='ready')throw Error('跨设备保存尚未就绪，本机修改已保留');
  const body=await bytesOf(options.body),headers=new Headers(options.headers||{}),contentType=headers.get('Content-Type')||'',fileName=headers.get('X-File-Name')||'';
  if(body.byteLength>(path==='/api/files'?15:3)*1024*1024)throw Error('请求内容超过大小限制');
  const {deviceId}=await this.identity.enrollment(),clientOrigin=this.host?.location?.origin||globalThis.location?.origin;
  const signed={gatewayOrigin:this.origin,clientOrigin,deviceId,method,path,bodyHash:await bodyDigest(body),contentType,fileName};
  const fetchOptions={credentials:'omit',cache:'no-store',signal:AbortSignal.timeout(60000)};
  const admission={deviceId,method,path,bodyHash:signed.bodyHash,contentType,fileName,admissionId:crypto.randomUUID(),issuedAt:Date.now()};
  admission.signature=base64url(await this.identity.sign(admissionPayload({...signed,...admission})));
  const challengeResponse=await this.fetcher(this.origin+'/auth/challenge',{...fetchOptions,method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify(admission)});
  if(!challengeResponse.ok){if(challengeResponse.status===403){this.disconnect();throw Error('此浏览器尚未获得项目授权，请在本页登记设备');}throw Error('保存服务暂不可用，本机修改已保留');}
  const challenge=await challengeResponse.json();if(typeof challenge.id!=='string'||typeof challenge.nonce!=='string'||!Number.isSafeInteger(challenge.expiresAt)||challenge.expiresAt<=Date.now()||challenge.expiresAt>Date.now()+65000)throw Error('保存服务返回无效验证信息');
  this.lastChallenge=challenge;const signature=await this.identity.sign(signaturePayload({...signed,...challenge})),outbound=new Headers();
  if(contentType)outbound.set('Content-Type',contentType);if(fileName)outbound.set('X-File-Name',fileName);outbound.set('X-Home-Device',deviceId);outbound.set('X-Home-Challenge',challenge.id);outbound.set('X-Home-Signature',base64url(signature));
  const response=await this.fetcher(this.origin+path,{...fetchOptions,method,headers:outbound,...(method==='GET'?{}:{body})});
  if(response.status===401||response.status===403){this.disconnect();throw Error('此浏览器的项目授权已失效，本机修改已保留');}
  return response;
 }
 acknowledgeLegacy(){}
 cancel(){this.disconnect();}
 disconnect(){const changed=this.state!=='disconnected';this.state='disconnected';if(changed)this.emit();}
}
export const cloud=new CloudConnection();
export const apiFetch=(path,options)=>cloud.request(path,options);
