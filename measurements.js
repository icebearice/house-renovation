const RECORD_LINKS={'现场复尺/M03':'multi-width'};
const pending=source=>/待|推算|估算|估计|未测|未复尺/.test(String(source??''));
function measuredValue(value){
 if(value==null||typeof value==='string'&&!value.trim())return null;
 if(!['string','number'].includes(typeof value)||!Number.isFinite(Number(value))||Number(value)<=0)throw Error('实测值需为大于0的单一数字');
 return Number(value);
}
function checkUnit(unit){if(unit!=null&&String(unit).trim()&&!['mm','毫米'].includes(String(unit).trim().toLowerCase()))throw Error('关联实测值的单位必须为mm（毫米）');}

// Both the generic editor and workbook import use this after applying the row.
// An explicitly pending numeric row remains an estimate, never a verified reading.
export function syncMeasurementFromRecord(project,record){
 const id=RECORD_LINKS[record.key],measurement=project.measurements?.find(m=>m.id===id);
 if(!measurement)return null;
 const fields=record.fields??{},value=measuredValue(fields['实测值']);checkUnit(fields['单位']);
 const status=value==null?'待复尺':pending(record.status||fields['状态'])?String(record.status||fields['状态']):'已复尺';
 const source=value==null||pending(status)?'推算待复尺':'现场实测';
 const next={value,source};
 for(const [field,key]of [['量尺端点／方法','endpoints'],['测量日期','date'],['照片／图号','evidence']])if(field in fields)next[key]=String(fields[field]??'');
 Object.assign(measurement,next);record.fields={...fields,'实测值':value??'','单位':'mm','状态':status};record.status=status;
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
 Object.assign(measurement,next);return measurement;
}

export function measurementLabel(measurement){
 const name=measurement.id==='multi-width'?'净宽':measurement.name||'测量';
 if(!Number.isFinite(measurement.value)||measurement.value<=0||pending(measurement.source))return name+'待复尺';
 return `${name} ${measurement.value} mm · ${measurement.source||'来源未注明'}`;
}
