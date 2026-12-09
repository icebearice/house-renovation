import {apiFetch,cloud} from './cloud.js?v=4369abf6eefc';import {resolveAsset} from './paths.js?v=4369abf6eefc';
const previews=new Map();
export const isPrivateFile=f=>f.url.startsWith('/api/');
export const visibleFileURL=f=>isPrivateFile(f)&&cloud.remote?(previews.get(f.url)||''):resolveAsset(f.url);
export async function loadFile(f){if(!isPrivateFile(f)||!cloud.remote)return resolveAsset(f.url);if(previews.has(f.url))return previews.get(f.url);const r=await apiFetch(f.url);if(!r.ok)throw Error('无法读取资料，请检查云端连接');const url=URL.createObjectURL(await r.blob());previews.set(f.url,url);return url;}
export async function hydrateFiles(root,files){for(const img of root.querySelectorAll('[data-cloud-image]')){const f=files.find(f=>f.id===img.dataset.cloudImage);if(!f)continue;try{const url=await loadFile(f);if(!img.isConnected)continue;img.src=url;img.hidden=false;const text=img.parentElement.querySelector('[data-file-placeholder]');if(text)text.hidden=true;}catch{const text=img.parentElement.querySelector('[data-file-placeholder]');if(text)text.textContent='连接云端后预览';}}}
