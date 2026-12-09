import {clone,validateProject} from './model.js?v=f2ae4cae9c20';
import {collectDesignerAssetReferences} from './designer-assets.js?v=f2ae4cae9c20';
export const PROJECT_BACKUP_MAX_BYTES=512*1024*1024;
export function assertBackupSize(bytes,limit=PROJECT_BACKUP_MAX_BYTES){if(!Number.isSafeInteger(bytes)||bytes<0||bytes>limit)throw Error('备份总量超过'+Math.round(limit/1024/1024)+'MB，请分开导出历史方案与当前方案');}
export function serializeProjectBackup(backup,limit=PROJECT_BACKUP_MAX_BYTES){const text=JSON.stringify(backup,null,2);assertBackupSize(new Blob([text]).size,limit);return text;}
export async function mapProjectDesigns(project,transform){
 const next=clone(project),seen=new Set();
 async function visit(p){if(seen.has(p))return;seen.add(p);for(const key of ['design','draftDesign','baseline'])if(p[key])p[key]=await transform(p[key]);for(const version of p.designVersions??[])version.design=await transform(version.design);for(const copy of p.recoveryCopies??[])await visit(copy.project);}
 await visit(next);return next;
}
export async function prepareProjectAssets(project,vault){return mapProjectDesigns(project,design=>vault.ensureRemoteAssets(design));}
export async function exportProjectBackup(project,vault){
 const manifest=[],assets=new Map();const snapshot=await mapProjectDesigns(project,async design=>{const bundle=await vault.exportAssetBundle(design);manifest.push(...bundle.manifest);for(const asset of bundle.assets)assets.set(asset.sha256,asset);return design;});
 return {...snapshot,designerAssetBundle:{version:1,manifest,assets:[...assets.values()]}};
}
export async function restoreProjectBackup(backup,vault){
 const project=clone(backup),bundle=project.designerAssetBundle;delete project.designerAssetBundle;validateProject(project);
 const actual=[];await mapProjectDesigns(project,async design=>{actual.push(...collectDesignerAssetReferences(design));return design;});
 if(bundle){if(!Array.isArray(bundle.manifest))throw Error('设计器资源备份无效');await vault.importAssetBundle({...bundle,manifest:[...bundle.manifest,...actual]});}
 // Verify every actual reference, including nested archives and encoded model
 // JSON, before the caller can replace the working project.
 await mapProjectDesigns(project,async design=>{await vault.hydrateDesignerAssets(design);return design;});return project;
}
export async function exportDesignBackup(project,design,vault){const historical=clone(project);historical.design=clone(design);delete historical.draftDesign;historical.designVersions=[];historical.recoveryCopies=[];return exportProjectBackup(historical,vault);}
