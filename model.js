export const COST_SHEETS=['施工报价','主材饰面','定制柜体','家具软装','家电设备'];
export const clone=v=>structuredClone(v);
export const number=v=>v===''||v==null?null:Number(v);
export const total=r=>r.quantity==null||r.unitPrice==null?null:r.quantity*r.unitPrice+(r.fees??0);
export function budget(p){const rows=p.records.filter(r=>COST_SHEETS.includes(r.sheet));return {quoted:rows.reduce((s,r)=>s+(total(r)??0),0),ordered:rows.reduce((s,r)=>s+(r.order?.total??0),0),paid:(p.payments??[]).filter(r=>!r.voidedAt).reduce((s,r)=>s+r.amount,0),missing:rows.filter(r=>total(r)==null).length,priced:rows.filter(r=>total(r)!=null).length};}
export function setPaymentVoided(p,id,voided,reason=''){const payment=p.payments.find(r=>r.id===id);if(!payment)throw Error('找不到付款记录');if(voided){if(!reason.trim())throw Error('请填写纠错原因');payment.voidedAt=new Date().toISOString();payment.voidReason=reason.trim();}else{delete payment.voidedAt;delete payment.voidReason;}return payment;}
export const ITEM_RECORD_LINK={desk:'F07',sofa:'F04',piano:'F10',tv:'D08','main-bed':'F02',fridge:'D01',washer:'D13',dryer:'D14',mini:'D15',tub:'D19',toilet:'D21',vanity:'D18','kjl-living-desk':'F07','kjl-living-sofa':'F04','kjl-digital-piano':'F10','kjl-mobile-tv':'D08','kjl-master-bed':'F02','kjl-fridge':'D01','kjl-bathtub':'D19','kjl-toilet':'D21','kjl-washbasin':'D18'};
export function issueLocation(design,issue){
 const original=issue?.itemId;if(!original)return null;
 const aliases={'k-e':'kjl-kitchen-east-counter',vanity:'kjl-washbasin',toilet:'kjl-toilet',desk:'kjl-living-desk'};
 for(const id of [original,aliases[original]].filter(Boolean)){
  if(design.items.some(i=>i.id===id))return {id,kind:'item',legacy:id!==original};
  if(design.walls.some(w=>w.id===id))return {id,kind:'wall',legacy:id!==original};
 }
 const roomName=name=>/玄关|大厅|餐区|客厅|客餐厅/.test(name)?'客餐厅':/客房|客卧/.test(name)?'客房':/阳台/.test(name)?'生活阳台':name;
 const room=design.rooms.find(r=>roomName(r.name)===roomName(issue.room));
 return room?{id:room.id,kind:'room',legacy:true}:null;
}
export function designDiscrepancy(p,r){const g=r.order?.geometry;if(!g)return '';const i=(p.draftDesign||p.design).items.find(i=>i.id===g.itemId);if(!i)return '模型中的下单对象已移除，请核对订单';return ['w','d','h'].some(k=>i[k]!==g[k])?`模型占位已改为${i.w}×${i.d}×${i.h}mm，请与下单规格核对`:'';}
export function updateRecord(p,key,patch){const r=p.records.find(r=>r.key===key);if(!r)throw Error('找不到项目');for(const k of ['quantity','unitPrice','fees'])if(k in patch&&patch[k]!=null&&(!Number.isFinite(patch[k])||patch[k]<0))throw Error('数量和金额必须大于等于0');Object.assign(r,patch);if(['已下单','已到货','已验收'].includes(r.status)&&!r.order){r.order={spec:r.spec,quantity:r.quantity,unitPrice:r.unitPrice,fees:r.fees??0,total:total(r),date:new Date().toISOString()};const i=(p.draftDesign||p.design).items.find(i=>ITEM_RECORD_LINK[i.id]===r.id);if(i)r.order.geometry={itemId:i.id,w:i.w,d:i.d,h:i.h};}return r;}
export const orderChanged=r=>!!r.order&&(r.spec!==r.order.spec||r.quantity!==r.order.quantity||r.unitPrice!==r.order.unitPrice||('fees'in r.order?(r.fees??0)!==r.order.fees:total(r)!==r.order.total));
export function furnitureTransform(i){const angle=((i.rot%360)+360)%360,r=angle*Math.PI/180,c=Math.cos(r),s=Math.sin(r),pts=[[0,0],[i.w*c,i.w*s],[-i.d*s,i.d*c],[i.w*c-i.d*s,i.w*s+i.d*c]],tidy=n=>Math.abs(n-Math.round(n))<1e-8?Math.round(n):n;const xs=pts.map(p=>p[0]),ys=pts.map(p=>p[1]),minX=Math.min(...xs),minY=Math.min(...ys);return {angle,tx:tidy(i.x-minX),ty:tidy(i.y-minY),width:tidy(Math.max(...xs)-minX),depth:tidy(Math.max(...ys)-minY)};}
export function bounds(i){const t=furnitureTransform(i);return [i.x,i.y,i.x+t.width,i.y+t.depth];}
const finite=Number.isFinite;
const point=p=>Array.isArray(p)&&p.length===2&&p.every(n=>finite(n)&&Math.abs(n)<50000);
const unique=(rows,key)=>{const ids=new Set();for(const r of rows){if(!r||typeof r[key]!=='string'||!r[key]||ids.has(r[key]))throw Error('项目编号重复或无效');ids.add(r[key]);}};
export function editGeometry(p,id,patch){
 const item=p.design.items.find(i=>i.id===id),wall=p.design.walls.find(i=>i.id===id);if(!item&&!wall)throw Error('找不到图上对象');
 const v={...(item||wall),...clone(patch)};
 if(item){for(const k of ['w','d','h'])if(!finite(v[k])||v[k]<=0||v[k]>15000)throw Error('尺寸需在1至15000mm之间');for(const k of ['x','y'])if(!finite(v[k])||Math.abs(v[k])>30000)throw Error('位置超出范围');if(!finite(v.rot)||Math.abs(v.rot)>36000)throw Error('旋转角度无效');if(v.z!=null&&(!finite(v.z)||v.z<0||v.z>15000))throw Error('离地高度无效');
 }else{
  if(!point(v.a)||!point(v.b)||!finite(v.thick)||v.thick<=0||v.thick>1000||(v.top!=null&&(!finite(v.top)||v.top<=0||v.top>10000)))throw Error('墙体尺寸无效');
  const len=Math.hypot(v.b[0]-v.a[0],v.b[1]-v.a[1]);if(len<20)throw Error('墙长不足20mm');
  if(!Array.isArray(v.openings)||v.openings.some(o=>!o||!['door','double','unequal','sliding','folding','pocket','hole','window','slideWindow','floorWindow','highWindow','bay','garage','glassWall','slide'].includes(o.type)||!finite(o.from)||!finite(o.to)||o.from<0||o.to<=o.from||o.to>len||['sill','head'].some(k=>o[k]!=null&&(!finite(o[k])||o[k]<0||o[k]>10000))||(o.head!=null&&(o.head<=(o.sill??0)||(v.top!=null&&o.head>v.top)))||(o.sill!=null&&v.top!=null&&o.sill>=v.top)||(o.side!=null&&![1,-1].includes(o.side))))throw Error('门窗尺寸或范围无效');v.len=len;
 }
 if(wall&&p.design.rooms){
  const moves=[[wall.a,v.a],[wall.b,v.b]].filter(([a,b])=>a[0]!==b[0]||a[1]!==b[1]);const copy=clone(p.design);
  for(const other of copy.walls){if(other.id===id)continue;for(const [a,b] of moves)for(const k of ['a','b'])if(other[k][0]===a[0]&&other[k][1]===a[1])other[k]=clone(b);const l=Math.hypot(other.b[0]-other.a[0],other.b[1]-other.a[1]);if(l<20||other.openings.some(o=>o.to>l))throw Error('相连墙体的门窗或长度需一起调整');other.len=l;}
  for(const r of copy.rooms)r.polygon=r.polygon.map(pt=>{const m=moves.find(([a])=>pt[0]===a[0]&&pt[1]===a[1]);return m?clone(m[1]):pt;});
  for(const other of copy.walls)if(other.id!==id)Object.assign(p.design.walls.find(o=>o.id===other.id),other);p.design.rooms=copy.rooms;p.design.envelope=copy.envelope.map(pt=>{const m=moves.find(([a])=>pt[0]===a[0]&&pt[1]===a[1]);return m?clone(m[1]):pt;});
 }
 Object.assign(item||wall,v);return item||wall;
}
function validateNativePlan(raw){
 if(raw?.kind==='building'){if(!Array.isArray(raw.floors)||!raw.floors.length||raw.floors.length>20)throw Error('设计器楼层无效');for(const floor of raw.floors)validateNativePlan(floor.plan);return;}
 if(!raw||raw.version!==2||['nodes','walls','openings','furniture','rooms'].some(k=>!Array.isArray(raw[k])||raw[k].length>5000))throw Error('设计器数据结构无效');
 unique(raw.nodes,'id');unique(raw.walls,'id');unique(raw.openings,'id');unique(raw.furniture,'id');unique(raw.rooms,'id');
 for(const n of raw.nodes)if(!point([n.x,n.y]))throw Error('设计器节点几何无效');
 const nodes=new Map(raw.nodes.map(n=>[n.id,n]));for(const w of raw.walls){const a=nodes.get(w.a),b=nodes.get(w.b);if(!a||!b||!finite(w.t)||w.t<=0||w.t>1000||Math.hypot(a.x-b.x,a.y-b.y)<20)throw Error('设计器墙体几何无效');}
 for(const f of raw.furniture)if(!point([f.x,f.y])||!finite(f.rot)||['w','d','h'].some(k=>!finite(f[k])||f[k]<=0||f[k]>15000))throw Error('设计器家具几何无效');
 for(const o of raw.openings)if(!raw.walls.some(w=>w.id===o.wall)||!finite(o.pos)||!finite(o.width)||o.width<=0)throw Error('设计器门窗几何无效');
}
function validateDesign(g,legacy=false){
 if(g?.designerPlan)validateNativePlan(g.designerPlan);
 if(!g||!Array.isArray(g.items)||!Array.isArray(g.walls)||!Array.isArray(g.envelope)||g.envelope.length<4||!g.envelope.every(point)||g.items.length>2000||g.walls.length>1000)throw Error('项目户型结构无效');
 unique(g.items,'id');unique(g.walls,'id');
 for(const i of g.items){if(typeof i.name!=='string')throw Error('家具名称无效');editGeometry({design:{items:[clone(i)],walls:[]}},i.id,{});}
 for(const w of g.walls)editGeometry({design:{items:[],walls:[clone(w)]}},w.id,{});
 if(g.old_walls){if(!Array.isArray(g.old_walls))throw Error('原始墙线无效');for(const w of g.old_walls)editGeometry({design:{items:[],walls:[clone(w)]}},w.id,{});}
 if(!legacy){if(!Array.isArray(g.rooms)||(!g.rooms.length&&!g.designerPlan))throw Error('项目空间数据缺失');unique(g.rooms,'id');for(const r of g.rooms)if(typeof r.name!=='string'||(r.polygon!=null?(!Array.isArray(r.polygon)||r.polygon.length<3||!r.polygon.every(point)):!g.designerPlan))throw Error('空间边界无效');}
}
export function validateProject(p,seen=new Set()){
 if(seen.has(p))throw Error('项目备份含循环引用');seen.add(p);
 if(!p||p.schemaVersion!==1||typeof p.title!=='string'||!Array.isArray(p.records)||!Array.isArray(p.sheets)||!Array.isArray(p.files)||!Array.isArray(p.issues)||!Array.isArray(p.history)||!Array.isArray(p.requirements)||!Array.isArray(p.measurements)||!Array.isArray(p.payments))throw Error('不是有效的项目备份');
 if(p.records.length>5000||p.history.length>2000||p.files.length>1000)throw Error('项目数据过大');
 validateDesign(p.design);validateDesign(p.baseline,true);if(p.draftDesign)validateDesign(p.draftDesign);
 if(p.designVersions){if(!Array.isArray(p.designVersions)||p.designVersions.length>5)throw Error('设计存档无效');for(const v of p.designVersions)validateDesign(v.design);}
 unique(p.records,'key');unique(p.files,'id');unique(p.issues,'id');unique(p.sheets,'name');unique(p.payments,'id');
 for(const s of p.sheets)if(!Array.isArray(s.headers)||!s.headers.every(h=>typeof h==='string'))throw Error('项目清单结构无效');
 for(const r of p.records){if(typeof r.name!=='string'||typeof r.id!=='string'||typeof r.sheet!=='string'||typeof r.room!=='string'||!r.fields||typeof r.fields!=='object'||Array.isArray(r.fields)||Object.values(r.fields).some(v=>v!=null&&!['string','number','boolean'].includes(typeof v)))throw Error('清单项目字段无效');for(const k of ['quantity','unitPrice','fees'])if(r[k]!=null&&(!finite(r[k])||r[k]<0))throw Error('数量或金额无效');if(total(r)!=null&&!finite(total(r)))throw Error('金额过大');if(r.order&&((r.order.total!=null&&(!finite(r.order.total)||r.order.total<0))||typeof r.order.date!=='string'||typeof r.order.spec!=='string'))throw Error('订单记录无效');}
 for(const f of p.files){for(const k of ['type','date','source','category','room'])if(f[k]!=null&&typeof f[k]!=='string')throw Error('资料元数据无效');if(f.size!=null&&(!finite(f.size)||f.size<0))throw Error('资料大小无效');if(typeof f.name!=='string'||typeof f.url!=='string'||!(/^(https:\/\/|\/assets\/|\/api\/files\/)/).test(f.url)||/[\x00-\x20]/.test(f.url))throw Error('资料链接无效');}
 for(const v of p.payments){if(!finite(v.amount)||v.amount<0||typeof v.date!=='string')throw Error('付款金额或日期无效');for(const k of ['recordId','recordKey','orderId','vendor','notes','voidedAt','voidReason'])if(v[k]!=null&&typeof v[k]!=='string')throw Error('付款记录元数据无效');}
 for(const h of p.history)if(!h||typeof h.text!=='string'||typeof h.date!=='string')throw Error('修改记录无效');
 for(const i of p.issues)if(typeof i.title!=='string'||typeof i.status!=='string'||typeof i.room!=='string')throw Error('待办字段无效');
 for(const m of p.measurements){if(!m||typeof m.id!=='string'||(m.value!=null&&(!finite(m.value)||m.value<=0)))throw Error('实测记录无效');for(const k of ['room','name','source','assumptions','endpoints','date','evidence'])if(m[k]!=null&&typeof m[k]!=='string')throw Error('实测记录元数据无效');}
 if(p.recoveryCopies!=null){if(!Array.isArray(p.recoveryCopies))throw Error('恢复副本无效');for(const v of p.recoveryCopies){if(!v||typeof v.date!=='string'||typeof v.label!=='string')throw Error('恢复副本无效');validateProject(v.project,seen);}}
 seen.delete(p);
 return true;
}
export function mergeProjects(base,local,remote){
 const conflicts=[],eq=(a,b)=>JSON.stringify(a)===JSON.stringify(b);
 function merge(b,l,r,path){
  if(eq(l,b))return clone(r);if(eq(r,b)||eq(l,r))return clone(l);
  if(path==='项目.updatedAt')return [l,r].filter(v=>typeof v==='string').sort().at(-1);
  if(path==='项目.history'&&Array.isArray(l)&&Array.isArray(r)){const map=new Map([...l,...r].map(v=>[v.date+'|'+v.text,v]));return [...map.values()].sort((a,b)=>b.date.localeCompare(a.date)).slice(0,300);}
  if(l&&r&&typeof l==='object'&&typeof r==='object'&&!Array.isArray(l)&&!Array.isArray(r)){const out={};for(const k of new Set([...Object.keys(b??{}),...Object.keys(l),...Object.keys(r)])){const v=merge(b?.[k],l[k],r[k],path+'.'+k);if(v!==undefined)out[k]=v;}return out;}
  if(Array.isArray(l)&&Array.isArray(r)){const key=['key','id'].find(k=>[l,r,Array.isArray(b)?b:[]].every(rows=>rows.every(v=>v?.[k])&&new Set(rows.map(v=>v[k])).size===rows.length));if(key&&[...l,...r].every(v=>v?.[key])){const bm=new Map((b??[]).map(v=>[v[key],v])),lm=new Map(l.map(v=>[v[key],v])),rm=new Map(r.map(v=>[v[key],v]));return [...new Set([...lm.keys(),...rm.keys()])].map(k=>merge(bm.get(k),lm.get(k),rm.get(k),path+'/'+k)).filter(Boolean);}}
  conflicts.push(path);return clone(l);
 }
 return {project:merge(base,local,remote,'项目'),conflicts};
}
export function syncRecordText(r){const f=r.fields;const names={'需求与待定':'需求／问题','现场复尺':'测量位置／项目','设备尺寸接口':'设备／家具','点位与灯具':'服务对象','进度与到货':'事项','验收与整改':'检查事项','资料与版本':'名称'};const key=COST_SHEETS.includes(r.sheet)?'品名／工程':names[r.sheet];if(key&&key in f)r.name=String(f[key]);const roomKey=COST_SHEETS.includes(r.sheet)?'空间／类别':'空间';if(roomKey in f)r.room=String(f[roomKey]);return r;}
export function collisions(design){const its=design.items.filter(i=>!i.detail&&i.key!=='mirror'),result=[];for(let a=0;a<its.length;a++)for(let b=a+1;b<its.length;b++){const i=its[a],j=its[b];if(Math.max(i.z??0,j.z??0)>=Math.min((i.z??0)+i.h,(j.z??0)+j.h))continue;const A=bounds(i),B=bounds(j);if(Math.min(A[2],B[2])-Math.max(A[0],B[0])>35&&Math.min(A[3],B[3])-Math.max(A[1],B[1])>35)result.push(`${i.name}与${j.name}占位重叠`);}return result;}
