import {syncMeasurementFromRecord} from './measurements.js?v=4409f76aabf9';
import {COST_SHEETS,total,clone,syncRecordText,updateRecord,validateProject} from './model.js?v=4409f76aabf9';
function recordFields(r){const f={...r.fields};const set=(keys,v)=>{const k=keys.find(k=>k in f);if(k)f[k]=v??'';};set(['状态','是否通过'],r.status);set(['备注','问题／处理'],r.notes);set(['下一步'],r.next);if(COST_SHEETS.includes(r.sheet)){set(['规格及包含范围'],r.spec);set(['数量'],r.quantity);set(['单价（元）'],r.unitPrice);set(['运装及其他费'],r.fees);set(['合计（元）'],total(r));}return f;}
export function exportRows(p){const out={};for(const sheet of p.sheets)if(sheet.name!=='总览与使用')out[sheet.name]=p.records.filter(r=>r.sheet===sheet.name).map(recordFields);out['付款与保修']=p.payments.map(r=>({'订单编号':r.orderId||'','项目编号':r.recordId||'','供应商':r.vendor||'','本次付款':r.amount,'付款日期':r.date,'付款节点／条件':r.voidedAt?'已作废：'+r.voidReason:r.notes||''}));return out;}
export function importRows(p,sheets){const changes=[],errors=[],warnings=[];for(const [name,rows]of Object.entries(sheets)){if(name==='总览与使用')continue;if(name==='付款与保修'){if(rows.some(r=>r['本次付款']!==''&&r['本次付款']!=null))warnings.push('付款工作表仅作核对，未导入或追加付款；请在站内登记或更正，避免重复记账');continue;}const template=p.sheets.find(s=>s.name===name);if(!template){errors.push('未识别工作表：'+name);continue;}const keyField=template.headers[0],seen=new Set();for(const f of rows){const id=String(f[keyField]??'').trim();if(!id)continue;if(seen.has(id)){errors.push(name+'重复编号：'+id);continue;}seen.add(id);const key=name+'/'+id,old=p.records.find(r=>r.key===key);if(!old){errors.push('没有对应编号：'+key+'，请在站内新增项目');continue;}let after=clone(old);after.fields={...old.fields,...f};const get=(keys,defaultValue='')=>{const k=keys.find(k=>k in f);return k?String(f[k]??''):defaultValue;};after.status=get(['状态','是否通过'],old.status);after.notes=get(['备注','问题／处理'],old.notes);after.next=get(['下一步'],old.next);if(COST_SHEETS.includes(name)){after.spec=get(['规格及包含范围'],old.spec);for(const [field,k]of [['数量','quantity'],['单价（元）','unitPrice'],['运装及其他费','fees']]){if(!(field in f))continue;const v=f[field];if(v==null||v==='')after[k]=null;else if(!Number.isFinite(Number(v))||Number(v)<0)errors.push(key+'的'+field+'无效');else after[k]=Number(v);}}
 syncRecordText(after);try{const trial=clone(p);trial.records[trial.records.findIndex(r=>r.key===key)]=after;syncMeasurementFromRecord(trial,after);}catch(err){errors.push(key+'：'+err.message);}const original=recordFields(old),current=recordFields(after);if(JSON.stringify(original)!==JSON.stringify(current))changes.push({key,before:clone(old),after,details:Object.keys(current).filter(label=>label!=='合计（元）'&&JSON.stringify(original[label]??'')!==JSON.stringify(current[label]??'')).map(label=>({label,before:original[label]??'',after:current[label]??''}))});}}
 return {changes,errors,warnings};}
export async function readWorkbook(file,p){const XLSX=await import('./vendor/xlsx.mjs?v=4409f76aabf9');const bytes=await file.arrayBuffer(),csv=/\.csv$/i.test(file.name||'');const wb=csv?XLSX.read(new TextDecoder().decode(bytes),{type:'string'}):XLSX.read(bytes,{type:'array'});const sheets={};for(const sourceName of wb.SheetNames){let name=sourceName;const raw=XLSX.utils.sheet_to_json(wb.Sheets[sourceName],{header:1,defval:''});if(/\.csv$/i.test(file.name||'')){const candidates=p.sheets.filter(s=>s.name!=='总览与使用'&&s.name!=='付款与保修').filter(s=>{const at=raw.findIndex(row=>row.includes(s.headers[0]));if(at<0)return false;if(raw[at].filter(Boolean).some(h=>!s.headers.includes(h)))return false;const col=raw[at].indexOf(s.headers[0]),ids=raw.slice(at+1).map(row=>String(row[col]??'').trim()).filter(Boolean);return ids.length>0&&ids.every(id=>p.records.some(r=>r.sheet===s.name&&r.id===id));});if(candidates.length!==1)return {changes:[],errors:['CSV无法唯一识别清单，请保留编号列并按单张清单导出'],warnings:[]};name=candidates[0].name;}const headers=p.sheets.find(s=>s.name===name)?.headers;const headerAt=raw.findIndex(row=>headers&&row[0]===headers[0]);if(headerAt<0){sheets[name]=XLSX.utils.sheet_to_json(wb.Sheets[sourceName],{defval:''});continue;}sheets[name]=XLSX.utils.sheet_to_json(wb.Sheets[sourceName],{range:headerAt,defval:''});}return importRows(p,sheets);}
// Apply the preview as field patches, checking its baseline again at commit time.
export function applyImport(project,diff){
 if(diff.errors?.length)throw Error('导入仍有错误，请先修正');
 const next=clone(project),equal=(a,b)=>JSON.stringify(a??'')===JSON.stringify(b??'');
 for(const c of diff.changes){
  const current=next.records.find(r=>r.key===c.key);if(!current)throw Error(c.key+'已被修改或移除，请重新导入');
  const before=recordFields(c.before),after=recordFields(c.after),now=recordFields(current),fields={...current.fields},patch={};
  for(const key of new Set([...Object.keys(before),...Object.keys(after)])){
   if(key==='合计（元）'||equal(before[key],after[key]))continue;
   if(!equal(now[key],before[key])&&!equal(now[key],after[key]))throw Error(c.key+'的'+key+'已被修改，请重新导入核对冲突');
   fields[key]=after[key];
  }
  for(const key of ['spec','status','notes','next','quantity','unitPrice','fees']){
   if(equal(c.before[key],c.after[key]))continue;
   if(!equal(current[key],c.before[key])&&!equal(current[key],c.after[key]))throw Error(c.key+'已被修改，请重新导入核对冲突');
   patch[key]=c.after[key];
  }
  updateRecord(next,c.key,{...patch,fields});syncRecordText(current);syncMeasurementFromRecord(next,current);
 }
 validateProject(next);Object.assign(project,next);return diff.changes.length;
}
export async function downloadWorkbook(p){const XLSX=await import('./vendor/xlsx.mjs?v=4409f76aabf9');const wb=XLSX.utils.book_new();for(const [name,rows]of Object.entries(exportRows(p))){let ws=XLSX.utils.json_to_sheet(rows,{header:p.sheets.find(s=>s.name===name)?.headers});ws['!cols']=(p.sheets.find(s=>s.name===name)?.headers??[]).map((x,i)=>({wch:i===0?15:i===2?32:22}));XLSX.utils.book_append_sheet(wb,ws,name);}XLSX.writeFile(wb,'装修清单-'+new Date().toISOString().slice(0,10)+'.xlsx');}
