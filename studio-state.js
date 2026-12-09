import {clone,mergeProjects,validateProject} from './model.js?v=4409f76aabf9';
export function mergeStudioDraft(project,baseline,incoming){
 const current=project.draftDesign??project.design,merged=mergeProjects({design:baseline},{design:incoming},{design:current});
 if(merged.conflicts.length)return {design:null,conflicts:merged.conflicts,localCopy:clone(incoming)};
 try{const candidate={...project,draftDesign:merged.project.design};validateProject(candidate);return {design:merged.project.design,conflicts:[]};}
 catch(error){return {design:null,conflicts:['合并后的设计无效：'+error.message],localCopy:clone(incoming)};}
}
