export const APP_BASE=new URL('./',import.meta.url).href;
export function resolveAsset(value,base=APP_BASE){return /^https?:\/\//.test(value)||/^(blob:|data:)/.test(value)?value:new URL(String(value).replace(/^\//,''),base).href;}
const here=typeof location==='object'?location:null;
export const BRIDGE_MODE=!!here&&(here.hostname==='icebearice.github.io'||(['127.0.0.1','localhost'].includes(here.hostname)&&here.port==='4317'&&here.pathname.startsWith('/house-renovation/')));
export const CLOUD_ORIGIN=here&&['127.0.0.1','localhost'].includes(here.hostname)&&BRIDGE_MODE?'http://127.0.0.1:4318':'https://our-home-renovation-project.cuppedbarn33.chatgpt.site';
export const GITHUB_HOME='https://icebearice.github.io/house-renovation/';
