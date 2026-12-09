const CURRENT_PLAN_DESIGN_ID='3FO374AYSSVV';
const CURRENT_PLAN_REVISION='2026-12-09';
const PLAN_AUTHORITY_FIELDS=['provider','designId','revision','sourceSha256'];
function isCanonicalAuthority(authority){
 return authority?.provider==='kujiale'&&authority.designId===CURRENT_PLAN_DESIGN_ID&&typeof authority.revision==='string'&&!!authority.revision&&typeof authority.sourceSha256==='string'&&/^[a-f\d]{64}$/i.test(authority.sourceSha256);
}
function matchingDesign(project,authority){
 // Old recommendation code clones all source metadata before writing V03. Its
 // inherited authority must not turn a retired generated layout into a current one.
 return [project?.draftDesign,project?.design].find(design=>design?.authority&&!['V02','V03-recommended'].includes(design.version)&&PLAN_AUTHORITY_FIELDS.every(key=>design.authority[key]===authority[key]));
}

/** An already migrated cache can supply its current design when the source is offline. */
export function hasCurrentPlanAuthority(project){
 const authority=project?.design?.authority;
 return isCanonicalAuthority(authority)&&authority.revision===CURRENT_PLAN_REVISION&&PLAN_AUTHORITY_FIELDS.every(key=>project.planAuthority?.[key]===authority[key])&&matchingDesign({design:project.design},authority)===project.design;
}

/**
 * Mutates and returns project without I/O. Only the latest source seed may enable
 * this policy. Matching geometry remains editable; incompatible geometry uses a
 * matching preferred project or a fresh canonical design. User tables and notes
 * remain intact, including those inside recovery copies.
 */
export function enforcePlanAuthority(project,canonicalDesign,{preferredProject}={}){
 const authority=canonicalDesign?.authority;if(!project||!isCanonicalAuthority(authority))return project;
 const seen=new Set();
 function normalize(value,preferred,recovery=false){
  if(!value||seen.has(value))return;seen.add(value);
  const design=structuredClone((recovery?matchingDesign(preferred,authority):matchingDesign(value,authority))??matchingDesign(preferred,authority)??canonicalDesign);
  design.authority=structuredClone(authority);delete design.old_walls;
  value.design=design;value.baseline=structuredClone(design);value.planAuthority=structuredClone(authority);
  delete value.draftDesign;delete value.designVersions;delete value.layoutRecommendation;
  if(value.migrations){delete value.migrations.layoutV03;if(!Object.keys(value.migrations).length)delete value.migrations;}
  for(const issue of value.issues??[]){
   const resolution=issue.resolution;if(!resolution?.layoutRevision)continue;
   if(issue.status==='已完成')issue.status='待处理';
   for(const key of ['layoutRevision','checkIds','currentGeometryPass','source'])delete resolution[key];
   if(!Object.keys(resolution).length)delete issue.resolution;
  }
  for(const copy of value.recoveryCopies??[])normalize(copy.project,value,true);
 }
 normalize(project,preferredProject);return project;
}
