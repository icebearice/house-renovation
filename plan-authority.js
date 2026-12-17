import {applyMeasurementBasis} from './measurement-basis.js?v=public-v3';
const CURRENT_PLAN_DESIGN_ID='baseline';
const CURRENT_PLAN_REVISION='2026-12-09';
// The revision and the SHA-256 of the source already bind drafts to a floor plan.
// A legacy ID is only recognized for an identical revision and source file.
const PLAN_AUTHORITY_FIELDS=['provider','revision','sourceSha256'];
function sameSource(a,b){
 return !!a&&!!b&&PLAN_AUTHORITY_FIELDS.every(key=>a[key]===b[key])&&
 (a.designId===b.designId||([a.designId,b.designId].includes(CURRENT_PLAN_DESIGN_ID)&&
 [a.designId,b.designId].some(id=>/^[A-Z0-9]{12}$/.test(id))));
}
function isCanonicalAuthority(authority){
 return authority?.provider==='kujiale'&&(authority.designId===CURRENT_PLAN_DESIGN_ID||/^[A-Z0-9]{12}$/.test(authority.designId))&&typeof authority.revision==='string'&&!!authority.revision&&typeof authority.sourceSha256==='string'&&/^[a-f\d]{64}$/i.test(authority.sourceSha256);
}
function isMatchingDesign(design,authority){
 // Old recommendation code clones all source metadata before writing V03. Its
 // inherited authority must not turn a retired generated layout into a current one.
 return !!design?.authority&&!['V02','V03-recommended'].includes(design.version)&&sameSource(design.authority,authority);
}

/** An already migrated cache can supply its current design when the source is offline. */
export function hasCurrentPlanAuthority(project){
 const authority=project?.design?.authority;
 return isCanonicalAuthority(authority)&&authority.revision===CURRENT_PLAN_REVISION&&sameSource(project.planAuthority,authority)&&isMatchingDesign(project.design,authority);
}

/**
 * Mutates and returns project without I/O. Only the latest source seed may enable
 * this policy. The source revision gates imported geometry, not the editing
 * workflow: matching main designs, drafts, comparison baselines and saved edits
 * retain their separate roles. Incompatible geometry uses a current preferred
 * project or a fresh canonical design. User tables and recovery work stay intact.
 */
export function enforcePlanAuthority(project,canonicalDesign,{preferredProject}={}){
 const authority=canonicalDesign?.authority;if(!project||!isCanonicalAuthority(authority))return project;
 const seen=new Set();
 const matching=design=>isMatchingDesign(design,authority);
 const clean=design=>{const copy=structuredClone(design);copy.authority=structuredClone(authority);if(canonicalDesign.measurementBasisRevision)copy.measurementBasisRevision=canonicalDesign.measurementBasisRevision;delete copy.old_walls;return copy;};
 function normalize(value,preferred){
  if(!value||seen.has(value))return;seen.add(value);
  const ownDesign=matching(value.design),fallback=matching(preferred?.design)?preferred.design:canonicalDesign;
  value.design=clean(ownDesign?value.design:fallback);
  const draft=matching(value.draftDesign)?value.draftDesign:!ownDesign&&matching(preferred?.draftDesign)?preferred.draftDesign:null;
  if(draft)value.draftDesign=clean(draft);else delete value.draftDesign;
  // A comparison baseline is the imported source until explicitly replaced by
  // a valid same-source baseline. Never silently move it along with each edit.
  value.baseline=clean(matching(value.baseline)?value.baseline:!ownDesign&&matching(preferred?.baseline)?preferred.baseline:canonicalDesign);
  const versions=ownDesign?value.designVersions:preferred?.designVersions;
  if(Array.isArray(versions)){
   const retained=versions.filter(version=>matching(version?.design)).map(version=>({...structuredClone(version),design:clean(version.design)}));
   if(retained.length)value.designVersions=retained;else delete value.designVersions;
  }else delete value.designVersions;
  value.planAuthority=structuredClone(authority);delete value.layoutRecommendation;
  if(canonicalDesign.measurementBasisRevision)applyMeasurementBasis(value,{preferredProject:preferred});
  if(value.migrations){delete value.migrations.layoutV03;if(!Object.keys(value.migrations).length)delete value.migrations;}
  for(const issue of value.issues??[]){
   const resolution=issue.resolution;if(!resolution?.layoutRevision)continue;
   if(issue.status==='已完成')issue.status='待处理';
   for(const key of ['layoutRevision','checkIds','currentGeometryPass','source'])delete resolution[key];
   if(!Object.keys(resolution).length)delete issue.resolution;
  }
  for(const copy of value.recoveryCopies??[])normalize(copy.project,value);
 }
 normalize(project,preferredProject);return project;
}
