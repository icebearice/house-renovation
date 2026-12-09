import {originalMeasurementRoom} from './measurement-basis.js?v=f2ae4cae9c20';
const RECORD_LINKS={'现场复尺/M03':'multi-width'};
const pending=source=>/待|推算|估算|估计|占位|未测|未复尺/.test(String(source??''));
function measuredValue(value){
 if(value==null||typeof value==='string'&&!value.trim())return null;
 if(!['string','number'].includes(typeof value)||!Number.isFinite(Number(value))||Number(value)<=0)throw Error('实测值需为大于0的单一数字');
 return Number(value);
}
function checkUnit(unit){if(unit!=null&&String(unit).trim()&&!['mm','毫米'].includes(String(unit).trim().toLowerCase()))throw Error('关联实测值的单位必须为mm（毫米）');}
function syncOriginalRow(project,measurement){
 const record=project.records?.find(r=>r.key===measurement.recordKey);if(!record)return;
 if(record.sheet==='原始户型尺寸'){
  record.name=measurement.name;record.room=measurement.room;record.fields['位置']=measurement.originalRoom;
  record.fields['尺寸（mm）']=measurement.value??'';record.fields['量哪里']=measurement.endpoints||record.fields['量哪里'];
  record.fields['依据与备注']=measurement.assumptions||measurement.source;record.notes=record.fields['依据与备注'];
  record.spec=(measurement.value??'待补')+' mm · '+measurement.source;record.status=measurement.reviewNote?'原值待核':measurement.source==='现场实测'?'已复尺':pending(measurement.source)?'暂估':'用户填写';
 }
}
function syncWidthAliases(project,measurement){
 if(!['multi-width','original-S03'].includes(measurement.id))return;
 const original=project.measurements?.find(m=>m.id==='original-S03'),alias=project.measurements?.find(m=>m.id==='multi-width');
 if(!original||!alias)return;
 const target=measurement===original?alias:original;
 for(const key of ['value','source','endpoints','date','evidence','assumptions','reviewNote','room','originalRoom','name'])if(key in measurement)target[key]=measurement[key];
 syncOriginalRow(project,original);
 const r=project.records?.find(r=>r.key==='现场复尺/M03');if(r){Object.assign(r.fields,{'实测值':measurement.value??'','单位':'mm','状态':measurement.source==='现场实测'?'已复尺':pending(measurement.source)?'暂估':'用户填写','量尺端点／方法':measurement.endpoints??'','测量日期':measurement.date??'','照片／图号':measurement.evidence??''});r.status=r.fields['状态'];r.spec=(measurement.value??'待补')+' mm · '+measurement.source;}
}

// Both the generic editor and workbook import use this after applying the row.
// An explicitly pending numeric row remains an estimate, never a verified reading.
export function syncMeasurementFromRecord(project,record){
 const original=project.measurements?.find(m=>m.scope==='original'&&m.recordKey===record.key&&m.originalId);
 if(original){
  const value=measuredValue(record.fields['尺寸（mm）']),note=String(record.fields['依据与备注']??'');
  const source=value==null?'推算待复尺':/^现场实测(?:[；。;:：,，.\s]|$)/.test(note)?'现场实测':/^用户填写/.test(note)?'用户填写':/占位/.test(note)?'占位假设':'原图推算';
  const location=String(record.fields['位置']??original.originalRoom),endpoints=String(record.fields['量哪里']??original.endpoints);
  Object.assign(original,{value,source,assumptions:note,endpoints,originalRoom:location,room:originalMeasurementRoom(location),name:location+' · '+endpoints.split('：')[0]});
  syncOriginalRow(project,original);syncWidthAliases(project,original);return original;
 }
 const id=RECORD_LINKS[record.key],measurement=project.measurements?.find(m=>m.id===id);
 if(!measurement)return null;
 const fields=record.fields??{},value=measuredValue(fields['实测值']);checkUnit(fields['单位']);
 const status=value==null?'待复尺':pending(record.status||fields['状态'])?String(record.status||fields['状态']):(record.status||fields['状态'])==='用户填写'?'用户填写':'已复尺';
 const source=value==null||pending(status)?'推算待复尺':status==='用户填写'?'用户填写':'现场实测';
 const next={value,source};
 for(const [field,key]of [['量尺端点／方法','endpoints'],['测量日期','date'],['照片／图号','evidence']])if(field in fields)next[key]=String(fields[field]??'');
 if(measurement.scope==='original'&&source==='现场实测'){next.assumptions='现场实测；'+(next.endpoints??measurement.endpoints??'')+'；'+(next.date??measurement.date??'');next.reviewNote='';}
 Object.assign(measurement,next);record.fields={...fields,'实测值':value??'','单位':'mm','状态':status};record.status=status;syncWidthAliases(project,measurement);
 return measurement;
}

// This form records an actual site measurement in mm, independently of the old row status.
export function updateMeasurement(project,id,patch){
 const measurement=project.measurements?.find(m=>m.id===id);if(!measurement)throw Error('找不到实测记录');
 const value=measuredValue('value' in patch?patch.value:measurement.value);
 const next={value,source:value==null?'推算待复尺':'现场实测'};
 for(const key of ['endpoints','date','evidence'])if(key in patch)next[key]=String(patch[key]??'');
 const key=Object.keys(RECORD_LINKS).find(key=>RECORD_LINKS[key]===id),record=project.records?.find(r=>r.key===key);
 if(record){const fields={...record.fields,'实测值':value??'','单位':'mm','状态':value==null?'待复尺':'已复尺'};
  for(const [field,key]of [['量尺端点／方法','endpoints'],['测量日期','date'],['照片／图号','evidence']])fields[field]=next[key]??measurement[key]??'';
  record.fields=fields;record.status=fields['状态'];
 }
 if(measurement.scope==='original'){next.assumptions=value==null?'暂无现场实测':'现场实测；'+(next.endpoints??measurement.endpoints??'')+'；'+(next.date??measurement.date??'');next.reviewNote='';}
 Object.assign(measurement,next);syncOriginalRow(project,measurement);syncWidthAliases(project,measurement);return measurement;
}

export function measurementLabel(measurement){
 if(measurement.scope==='original')return `${measurement.originalId||''} ${measurement.name} ${measurement.value==null?'待补':(/推算|占位/.test(measurement.source)?'约':'')+measurement.value+' mm'} · ${measurement.source}${measurement.reviewNote?' · 端点待核':''}`;
 const name=measurement.id==='multi-width'?'净宽':measurement.name||'测量';
 if(!Number.isFinite(measurement.value)||measurement.value<=0||pending(measurement.source))return name+'待复尺';
 return `${name} ${measurement.value} mm · ${measurement.source||'来源未注明'}`;
}
