const utf8=new TextEncoder();
export const hex=bytes=>Array.from(new Uint8Array(bytes),n=>n.toString(16).padStart(2,'0')).join('');
export const base64url=bytes=>btoa(String.fromCharCode(...new Uint8Array(bytes))).replace(/\+/g,'-').replace(/\//g,'_').replace(/=+$/,'');
export async function bodyDigest(bytes,subtle=crypto.subtle){return hex(await subtle.digest('SHA-256',bytes));}
export function signaturePayload(value){return utf8.encode(JSON.stringify(['home-gateway-v1',value.gatewayOrigin,value.clientOrigin,value.deviceId,value.method,value.path,value.bodyHash,value.contentType,value.fileName,value.id,value.nonce,value.expiresAt]));}
export function browserKeyVault(indexedDB=globalThis.indexedDB){
 let database;
 const open=()=>database??=new Promise((resolve,reject)=>{if(!indexedDB)return reject(Error('此浏览器无法保存设备凭据，请使用普通浏览模式'));const request=indexedDB.open('home-device-identity',1);request.onupgradeneeded=()=>request.result.createObjectStore('keys');request.onsuccess=()=>resolve(request.result);request.onerror=()=>reject(Error('无法打开设备凭据，请检查浏览器存储权限'));});
 return {
  async read(){const db=await open();return new Promise((resolve,reject)=>{const request=db.transaction('keys').objectStore('keys').get('owner');request.onsuccess=()=>resolve(request.result);request.onerror=()=>reject(request.error);});},
  async putIfAbsent(value){const db=await open();return new Promise((resolve,reject)=>{const transaction=db.transaction('keys','readwrite'),keys=transaction.objectStore('keys'),request=keys.get('owner');let chosen;request.onsuccess=()=>{chosen=request.result||value;if(!request.result)keys.add(value,'owner');};transaction.oncomplete=()=>resolve(chosen);transaction.onerror=()=>reject(transaction.error);transaction.onabort=()=>reject(transaction.error||Error('设备凭据保存中断'));});}
 };
}
export class DeviceIdentity{
 constructor({vault=browserKeyVault(),crypto:provider=globalThis.crypto}={}){this.vault=vault;this.crypto=provider;}
 async load(){
  if(this.loading)return this.loading;
  this.loading=(async()=>{let saved=await this.vault.read();if(!saved){const pair=await this.crypto.subtle.generateKey({name:'ECDSA',namedCurve:'P-256'},false,['sign','verify']),publicJwk=await this.crypto.subtle.exportKey('jwk',pair.publicKey);const deviceId=await bodyDigest(utf8.encode(JSON.stringify({crv:'P-256',kty:'EC',x:publicJwk.x,y:publicJwk.y})),this.crypto.subtle);saved=await this.vault.putIfAbsent({privateKey:pair.privateKey,publicJwk,deviceId,createdAt:new Date().toISOString()});}
   if(!saved.privateKey||saved.privateKey.type!=='private'||saved.privateKey.extractable||saved.privateKey.algorithm?.name!=='ECDSA'||saved.publicJwk?.d||!/^\w{64}$/.test(saved.deviceId))throw Error('设备凭据无法读取，原凭据已保留，请联系项目管理者');
   return saved;
  })();return this.loading;
 }
 async enrollment(){const key=await this.load();return {deviceId:key.deviceId,publicJwk:structuredClone(key.publicJwk),createdAt:key.createdAt};}
 async sign(bytes){return this.crypto.subtle.sign({name:'ECDSA',hash:'SHA-256'},(await this.load()).privateKey,bytes);}
}
