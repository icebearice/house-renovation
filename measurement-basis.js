import {MEASUREMENT_BASIS} from './measurement-basis-data.js?v=f2ae4cae9c20';

const basisRooms={'卧室A':'客房','卧室B':'多功能房','卧室C':'主卧','厨房':'厨房','卫生间':'浴缸淋浴区','阳台A':'燃气预留通气区域','阳台B':'生活阳台','客餐厅':'客餐厅','过道':'客餐厅','入户':'客餐厅'};
const basisCopy=value=>structuredClone(value);
const basisEscape=value=>String(value??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
export const originalMeasurementRoom=location=>basisRooms[location]??'全屋';
function syncOriginalDrawing(project,preferredProject){
 const drawing=MEASUREMENT_BASIS.originalDrawing;if(!drawing||project.originalDrawing?.revision===drawing.revision)return;
 project.files??=[];project.history??=[];
 const preferred=preferredProject?.originalDrawing?.revision===drawing.revision?preferredProject:null;
 for(const file of [...drawing.files].reverse())if(!project.files.some(f=>f.id===file.id))project.files.unshift(basisCopy(preferred?.files?.find(f=>f.id===file.id)??file));
 project.originalDrawing=basisCopy(preferred?.originalDrawing??drawing);
 project.history.unshift({date:'2026-12-09',text:'新增按填报尺寸重绘的原始户型图：15项用于轮廓，4项原值待核；原始记录与现有改造稿保留。'});
}
function refreshBasisLegacyNotes(project){
 const width=project.measurements?.find(m=>m.originalId==='S03');if(!width)return;
 for(const record of project.records){
  if(record.sheet!=='需求与待定'&&record.key!=='现场复尺/M05')continue;
  const replace=value=>typeof value==='string'?value.replace(/2380、2260均为假设推算/g,'旧轴线推算已由S03的'+width.value+'mm取代').replace(/2380\/2260/g,'S03尺寸'+width.value+'mm'):value;
  if(record.notes)record.notes=replace(record.notes);for(const [key,value]of Object.entries(record.fields??{}))record.fields[key]=replace(value);
 }
}

// Applied by the same authority boundary on server responses, seed and existing
// browser caches. The revision gate protects later edits and financial records.
export function applyMeasurementBasis(project,{preferredProject}={}){
 const b=MEASUREMENT_BASIS;if(!project)return project;syncOriginalDrawing(project,preferredProject);if(project.measurementBasis?.revision===b.revision)return project;
 project.measurements??=[];project.records??=[];project.sheets??=[];project.files??=[];project.issues??=[];project.history??=[];
 if(preferredProject?.measurementBasis?.revision===b.revision){
  // A pre-migration client may submit a valid new revision with no knowledge of
  // these fields. Retain current dimensions rather than reinstalling the seed.
  const copyRows=(key,id,select)=>{for(const r of (preferredProject[key]??[]).filter(select)){const at=project[key].findIndex(v=>v[id]===r[id]);if(at<0)project[key].push(basisCopy(r));else project[key][at]=basisCopy(r);}};
  copyRows('measurements','id',m=>m.scope==='original');
  copyRows('records','key',r=>r.sheet==='原始户型尺寸'||r.key==='现场复尺/M03');
  copyRows('sheets','name',s=>s.name==='原始户型尺寸');copyRows('files','id',f=>f.id.startsWith('measurement-basis-'));
  copyRows('issues','id',i=>!!i.measurementBasisRevision);project.measurementBasis=basisCopy(preferredProject.measurementBasis);refreshBasisLegacyNotes(project);return project;
 }
 const previous=project.measurements.filter(m=>m.id==='multi-width'||m.scope==='original').map(basisCopy);
 if(!project.sheets.some(s=>s.name==='原始户型尺寸'))project.sheets.push({name:'原始户型尺寸',headers:['编号','位置','量哪里','尺寸（mm）','依据与备注']});
 for(const r of b.records){
  const id='original-'+r.id,key='原始户型尺寸/'+r.id,room=basisRooms[r.location]??'全屋';
  const source=r.status==='user_supplied'?'用户填写':r.method==='建模占位假设'?'占位假设':'原图推算';
  const note=(r.status==='user_supplied'?'用户填写原值。':source+'，低置信度。'+r.basis)+(r.review_note||'');
  const measurement={id,originalId:r.id,scope:'original',room,originalRoom:r.location,name:r.location+' · '+r.measure.split('：')[0],value:r.value_mm,source,reviewNote:r.review_note||'',assumptions:note,endpoints:r.measure,date:r.status==='user_supplied'?'2026-12-09':'',evidence:'2026-12-09 用户填写表；原始户型编号 '+r.id,recordKey:key,basisRevision:b.revision};
  const existing=project.measurements.find(m=>m.id===id);if(existing)Object.assign(existing,measurement);else project.measurements.push(measurement);
  const fields={'编号':r.id,'位置':r.location,'量哪里':r.measure,'尺寸（mm）':r.value_mm,'依据与备注':note};
  const record={key,id:r.id,sheet:'原始户型尺寸',name:measurement.name,room,status:r.review_note?'原值待核':r.status==='user_supplied'?'用户填写':'暂估',spec:r.value_mm+' mm · '+source,next:r.review_note?'查看尺寸关系疑点':'查看测量端点与来源',quantity:null,unitPrice:null,fees:null,fields,notes:note};
  const prior=project.records.find(q=>q.key===key);if(prior)Object.assign(prior,record);else project.records.push(record);
 }
 const width=project.measurements.find(m=>m.originalId==='S03'),alias=project.measurements.find(m=>m.id==='multi-width');
 if(width){
  if(alias)Object.assign(alias,{...basisCopy(width),id:'multi-width',originalId:undefined,aliasOf:width.id,recordKey:'现场复尺/M03'});
  const old=project.records.find(r=>r.key==='现场复尺/M03');
  if(old){old.status='用户填写';old.spec=width.value+' mm · 原始卧室B东西净宽';old.notes='已由原始户型S03用户填写值取代旧轴线推算；改造稿模型墙线尚未据此重拟合。';Object.assign(old.fields,{'实测值':width.value,'单位':'mm','量尺端点／方法':width.endpoints,'测量日期':width.date,'照片／图号':width.evidence,'状态':old.status,'备注':old.notes});}
 }
 refreshBasisLegacyNotes(project);
 for(const issue of b.issues){
  const id='DIM-'+issue.id;
  if(!project.issues.some(i=>i.id===id))project.issues.push({id,room:issue.id==='R02'?'主卧':'客餐厅',title:issue.observation,status:'待核对',priority:'高',next:issue.action,notes:issue.hypothesis,measurementIds:issue.measurements,measurementBasisRevision:b.revision});
 }
 for(const file of b.files)if(!project.files.some(f=>f.id===file.id))project.files.push(basisCopy(file));
 project.measurementBasis={revision:b.revision,date:'2026-12-09',scope:'原始户型',sourceSha256:b.sourceSha256,counts:basisCopy(b.counts),previousMeasurements:previous,geometryStatus:'原始实测与改造稿分隔不同；尺寸关系存疑，墙线未强行改写'};
 project.history.unshift({date:'2026-12-09T15:00:00.000Z',text:'同步原始户型尺寸：19项用户填写、42项暂估，3处关系疑点保留；清单与设计功能保留。'});
 return project;
}

export function measurementBasisSummary(project){
 const rows=(project.measurements??[]).filter(m=>m.scope==='original'&&m.originalId);
 return {rows,actual:rows.filter(m=>/用户填写|现场实测/.test(m.source)&&!/推算|占位/.test(m.source)).length,estimated:rows.filter(m=>/推算|占位/.test(m.source)).length,issues:(project.issues??[]).filter(i=>i.measurementBasisRevision&&i.status!=='已完成')};
}
export function measurementBasisBanner(project){
 if(!project.measurementBasis)return '';
 const s=measurementBasisSummary(project);
 return `<div class="measurement-notice"><div><strong>原始户型尺寸已更新</strong><span>${s.actual} 项填报 · ${s.estimated} 项暂估 · ${s.issues.length} 处关系待核</span><small>图中墙线与家具仍为酷家乐改造稿，原始房间尺寸单独核对。</small></div><button class="small" data-measurement-open>查看尺寸数据</button></div>`;
}
export function measurementBasisReport(project,resolve=value=>value){
 const s=measurementBasisSummary(project),e=basisEscape,files=project.files.filter(f=>f.id.startsWith('measurement-basis-')||f.id.startsWith('original-redraw-'));
 return `<p>原始户型 · 2026-12-09 · ${s.actual}项用户填报/实测，${s.estimated}项暂估。单位均为mm。原始分隔与改造稿不同，不将这些数字直接当成改造房间净距。</p><div class="actions">${files.map(f=>`<a href="${e(resolve(f.url))}" target="_blank" rel="noopener">${e(f.name)}</a>`).join('')}</div><h3>尺寸关系待核</h3><ul class="change-list">${s.issues.map(i=>`<li><strong>${e(i.title)}</strong><p>${e(i.notes)}</p></li>`).join('')||'<li>暂无待核尺寸关系。</li>'}</ul><div class="table-wrap measurement-table"><table><thead><tr><th>编号</th><th>原始位置</th><th>量哪里</th><th>尺寸 mm</th><th>依据与备注</th></tr></thead><tbody>${s.rows.map(m=>`<tr><td>${e(m.originalId)}</td><td>${e(m.originalRoom)}</td><td>${e(m.endpoints)}</td><td><strong>${e(m.value)}</strong><small>${e(m.source)}</small></td><td>${e(m.assumptions)}</td></tr>`).join('')}</tbody></table></div><p>查看或修改单项：装修清单 → 原始户型尺寸。填写新的现场实测可在房间详情中记录。</p>`;
}
