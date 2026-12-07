import {clone,validateProject} from './model.js?v=c949b3a3fe01';
import {proposeRecommendation,checkRecommendation} from './recommendation.js?v=c949b3a3fe01';
const checkLinks={I1:['counter-length','bar-window-alignment','u-connected','kitchen-entry'],I2:['entry-aisle','entry-turn-landing','entry-turn-corner-gap'],I3:['bath-door-clear','dry-basin-aisle'],I4:['toilet-front','toilet-side','tub-side','tub-side-length','shower-size'],I5:['utility-hall-intrusion','laundry-front'],I6:['desk-depth','desk-pulled-passage']};
export function refreshLayoutResolutions(project){
 const design=project.draftDesign??project.design;let checks=[];try{if(design.version==='V03-recommended')checks=checkRecommendation(design);}catch{}
 for(const issue of project.issues){if(!issue.resolution?.layoutRevision)continue;const ids=checkLinks[issue.id]??[],pass=ids.length&&ids.every(id=>checks.find(c=>c.id===id)?.pass);issue.status=pass?'已完成':'待处理';issue.resolution.currentGeometryPass=!!pass;}
}
export function applyLayoutUpgrade(project){
 if(project.migrations?.layoutV03)return false;
 const result=proposeRecommendation(project);if(result.checks.some(c=>!c.pass))throw Error('推荐方案未通过几何复核，未替换当前模型');
 const backup=clone(project);project.recoveryCopies??=[];project.recoveryCopies.push({date:'2026-12-07',label:'V03修订前的完整项目与工作草稿',project:backup});
 if(project.draftDesign){project.designVersions??=[];project.designVersions.unshift({date:'2026-12-07',design:clone(project.draftDesign)});project.designVersions=project.designVersions.slice(0,5);}
 project.draftDesign=result.design;project.layoutRecommendation={revision:'2026-12-07',decisions:result.decisions,checks:result.checks,unresolved:result.unresolved};project.migrations={...project.migrations,layoutV03:'2026-12-07'};
 for(const issue of project.issues)if(checkLinks[issue.id]){issue.resolution={layoutRevision:'2026-12-07',checkIds:checkLinks[issue.id],source:'V03建议几何复核，非现场验收',originalNotes:issue.notes??''};issue.notes='推荐稿已按模型坐标校正；此状态只代表建议几何检查，不代表业主确认或现场验收。真实净尺寸、结构与设备条件继续保留在I7及现场复尺清单。'+(issue.notes?'\n原记录：'+issue.notes:'');}
 refreshLayoutResolutions(project);project.history.unshift({date:'2026-12-07T00:00:00.000Z',text:'新增V03建议修订稿；原模型、已有草稿及完整项目已归档，现场测量任务继续保留'});validateProject(project);return true;
}
