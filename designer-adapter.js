// The current project owns persistence. This module only projects its design into
// the bundled designer's native v2 model and merges that model back losslessly.
export const DESIGNER_CHANNEL='renovation-designer/v1';
const copy=v=>v===undefined?undefined:structuredClone(v);
const extras=['elec','mep','structs','beams','voids','prices','comments','look','north','site','phase','measures'];
const active=p=>p.kind==='building'?p.floors[Math.min(p.cur??0,p.floors.length-1)].plan:p;
const basePlan=()=>({version:2,name:'当前项目',height:2600,phase:'renovate',nodes:[],walls:[],openings:[],furniture:[],rooms:[],structs:[],beams:[],voids:[],measures:[],elec:[],prices:{},comments:[]});
const extent=i=>{const a=i.rot*Math.PI/180,c=Math.abs(Math.cos(a)),s=Math.abs(Math.sin(a));return [i.w*c+i.d*s,i.w*s+i.d*c];};
const tidy=n=>Math.abs(n-Math.round(n))<1e-7?Math.round(n):n;
const centroid=p=>p?.length?p.reduce((a,v)=>[a[0]+v[0]/p.length,a[1]+v[1]/p.length],[0,0]):[0,0];
const inside=(p,polygon)=>{let yes=false;for(let i=0,j=polygon.length-1;i<polygon.length;j=i++){const a=polygon[i],b=polygon[j];if((a[1]>p[1])!==(b[1]>p[1])&&p[0]<(b[0]-a[0])*(p[1]-a[1])/(b[1]-a[1])+a[0])yes=!yes;}return yes;};
// A scan line finds a guaranteed interior label even for a concave room.
function labelPoint(room){if(Number.isFinite(room.x)&&Number.isFinite(room.y)&&(!room.polygon||inside([room.x,room.y],room.polygon)))return [room.x,room.y];const p=room.polygon??[],c=centroid(p);if(p.length<3||inside(c,p))return c;for(const y of [...new Set(p.map(v=>v[1]))].sort((a,b)=>a-b).slice(0,-1).map((y,i,a)=>(y+(a[i+1]??Math.max(...p.map(v=>v[1]))))/2)){const xs=[];for(let i=0,j=p.length-1;i<p.length;j=i++){const a=p[i],b=p[j];if((a[1]>y)!==(b[1]>y))xs.push(a[0]+(y-a[1])*(b[0]-a[0])/(b[1]-a[1]));}xs.sort((a,b)=>a-b);if(xs.length>1)return [(xs[0]+xs[1])/2,y];}return c;}
const clean=(o,keys)=>{const r=copy(o);for(const key of keys)delete r[key];return r;};
// A missing field in the native snapshot is a deletion when it was part of the
// preceding native input. Keep only metadata that never belonged to that input.
function projectNativeRecord(native,previous,priorNative){const result={...copy(previous??{}),...copy(native)};for(const key of Object.keys(priorNative??{}))if(!Object.hasOwn(native,key))delete result[key];return result;}

// Imported PDF footprints use world-axis bounds and keep sourceRotation as
// evidence. Project recognized items into native catalog coordinates only; the
// parent source record stays unchanged until the user actually edits geometry.
const sourceFurnitureProfiles={
 'kjl-rug':['rug','rug'],'kjl-washbasin':['vanity','vanity'],'kjl-coffee-table':['coffeeTable','coffeeTable'],
 'kjl-toilet':['toilet','toilet'],'kjl-bathtub':['bathtub','bathtub'],'kjl-master-bed':['bed18','bed'],
 'kjl-multi-sofa-bed':['loveseat','sofa'],'kjl-multi-desk':['desk','desk'],'kjl-living-desk':['desk','desk'],
 'kjl-kitchen-north-counter':['counter','counter'],'kjl-kitchen-west-counter':['counter','counter'],'kjl-kitchen-east-counter':['counter','counter'],
 'kjl-guest-bed':['bed15','bed'],'kjl-living-sofa':['sofa','sofa'],'kjl-shower-fixture':['showerSet','showerSet'],
 'kjl-multi-office-chair':['officeChair','officeChair'],'kjl-living-office-chair':['officeChair','officeChair'],
 'kjl-digital-piano':['piano','piano'],'kjl-piano-bench':['bedBench','bedBench'],'kjl-mobile-tv':['mobileDisplay','mobileDisplay'],
 'kjl-fridge':['fridge','fridge'],'kjl-living-tall-cabinet':['cabTall','cabinet'],'kjl-utility-cabinet':['cabTall','cabinet'],
 'kjl-guest-wardrobe-west':['wardrobe','wardrobe'],'kjl-guest-wardrobe-south':['wardrobe','wardrobe'],'kjl-master-wardrobe':['wardrobe','wardrobe'],
 'kjl-master-vanity-table':['dresser','dresser'],'kjl-master-vanity-chair':['chair','chair'],
 'kjl-round-dining-table':['roundTable','roundTable'],'kjl-dining-chair-north':['chair','chair'],
 'kjl-dining-chair-west':['chair','chair'],'kjl-dining-chair-east':['chair','chair']
};
const sourceProjectionKey='projectSourceFurniture';
const closeNumber=(a,b)=>Math.abs(a-b)<1e-7;
function projectFurniture(item,before,catalog){
 const [width,depth]=extent(item),profile=sourceFurnitureProfiles[item.id];
 if(!profile||item.key!=='custom'||item.type!=='free'||!Number.isFinite(item.sourceRotation)){
  const cat=catalog[item.key]??{},native={...copy(cat),...copy(before),...copy(item),x:tidy(item.x+width/2),y:tidy(item.y+depth/2),type:before.type??item.type??cat.type??'free'};delete native[sourceProjectionKey];return native;
 }
 let rotation=((item.sourceRotation+item.rot)%360+360)%360;const angle=rotation*Math.PI/180,c=Math.abs(Math.cos(angle)),sin=Math.abs(Math.sin(angle)),denom=c*c-sin*sin;
 let localWidth=(c*width-sin*depth)/denom,localDepth=(c*depth-sin*width)/denom;
 // An axis-aligned bounding rectangle at 45 degrees cannot determine two local
 // dimensions. Preserve occupied bounds using the parent coordinates instead.
 if(Math.abs(denom)<1e-8||localWidth<=0||localDepth<=0){rotation=item.rot;localWidth=item.w;localDepth=item.d;}
 const [key,type]=profile,cat=catalog[key]??{},native={...copy(cat),...copy(before),...copy(item),key,type,w:tidy(localWidth),d:tidy(localDepth),rot:rotation,x:tidy(item.x+width/2),y:tidy(item.y+depth/2)};
 native[sourceProjectionKey]={version:1,parent:{key:item.key,type:item.type,x:item.x,y:item.y,w:item.w,d:item.d,rot:item.rot},native:{key,type,x:native.x,y:native.y,w:native.w,d:native.d,rot:native.rot},defaults:copy(cat)};
 return native;
}
function unprojectFurniture(native,before,priorNative){
 const marker=native[sourceProjectionKey]??priorNative?.[sourceProjectionKey],record=projectNativeRecord(native,before,priorNative),[width,depth]=extent(native);
 let item={...record,x:tidy(native.x-width/2),y:tidy(native.y-depth/2)};delete item[sourceProjectionKey];
 if(marker?.version===1&&before?.key==='custom'&&before?.type==='free'&&sourceFurnitureProfiles[native.id]){
  for(const [key,value]of Object.entries(marker.defaults??{}))if(!Object.hasOwn(before,key)&&JSON.stringify(native[key])===JSON.stringify(value))delete item[key];
  const shapeUnchanged=['w','d','rot'].every(key=>closeNumber(native[key],marker.native[key]))&&native.key===marker.native.key&&native.type===marker.native.type;
  if(shapeUnchanged){
   const dx=native.x-marker.native.x,dy=native.y-marker.native.y;
   Object.assign(item,{key:before.key,type:before.type,w:before.w,d:before.d,rot:before.rot,x:closeNumber(dx,0)?before.x:tidy(before.x+dx),y:closeNumber(dy,0)?before.y:tidy(before.y+dy)});
  }else{item.key=native.key;item.type=native.type;}
 }
 if(before){if(closeNumber(item.x,before.x))item.x=before.x;if(closeNumber(item.y,before.y))item.y=before.y;if(!Object.hasOwn(before,'type'))delete item.type;}return item;
}

export function toDesignerPlan(design,{title,catalog={}}={}){
 if(!design||!Array.isArray(design.items)||!Array.isArray(design.walls))throw Error('项目没有可编辑的户型');
 const raw=copy(design.designerPlan??basePlan()),plan=active(raw);plan.name=title??plan.name??'当前项目';plan.height=design.height??plan.height;
 for(const key of extras)if(Object.hasOwn(design,key))plan[key]=copy(design[key]);
 const oldNodes=new Map(plan.nodes.map(n=>[n.id,n])),oldWalls=new Map(plan.walls.map(w=>[w.id,w])),oldOpenings=new Map(plan.openings.map(o=>[o.id,o]));
 const nodes=new Map(),coordinates=new Map(),walls=[],openings=[];
 function node(pt,id){const key=pt.join(',');if(coordinates.has(key))return coordinates.get(key);let nid=id??`project-node-${nodes.size+1}`;if(nodes.has(nid)&&(nodes.get(nid).x!==pt[0]||nodes.get(nid).y!==pt[1]))nid=`${nid}-${nodes.size}`;nodes.set(nid,{...copy(oldNodes.get(nid)??{}),id:nid,x:pt[0],y:pt[1]});coordinates.set(key,nid);return nid;}
 for(const wall of design.walls){const before=oldWalls.get(wall.id)??{},w={...before,...clean(wall,['len','thick','top','openings']),a:node(wall.a,before.a),b:node(wall.b,before.b),t:wall.thick,bearing:wall.bearing??before.bearing??wall.kind==='exterior',status:wall.status??before.status??'existing',height:wall.top??plan.height};walls.push(w);
  for(const [i,o]of(wall.openings??[]).entries()){const id=o.id??`${wall.id}:opening:${i}`,beforeOpening=oldOpenings.get(id)??{},type=o.type==='slide'?'sliding':o.type;openings.push({...beforeOpening,...clean(o,['from','to']),id,wall:wall.id,type,pos:(o.from+o.to)/2,width:o.to-o.from,hinge:o.hinge==='end'||o.hinge==='to'||o.hinge===1?1:0,side:o.side??beforeOpening.side??1,sill:o.sill??0,head:o.head??(type==='window'?2400:2100)});}
 }
 // Removed walls remain native demolition data; parent old_walls is a fixed
 // comparison baseline and must never be mistaken for another editable scheme.
 for(const w of plan.walls.filter(w=>w.status==='removed'&&!walls.some(v=>v.id===w.id))){walls.push(w);for(const id of[w.a,w.b])if(!nodes.has(id)&&oldNodes.has(id))nodes.set(id,copy(oldNodes.get(id)));for(const o of plan.openings.filter(o=>o.wall===w.id))openings.push(o);}
 for(const wall of walls){const capId=`${wall.id}:project-low-wall`,top=wall.height??plan.height;if(top<plan.height&&!openings.some(o=>o.wall===wall.id&&o.type==='hole'&&o.head>=plan.height&&o.sill===top)){const a=nodes.get(wall.a),b=nodes.get(wall.b),length=Math.hypot(b.x-a.x,b.y-a.y);openings.push({id:capId,wall:wall.id,type:'hole',pos:length/2,width:length,sill:top,head:plan.height,hinge:0,side:1,projectLowWall:true});}}
 plan.nodes=[...nodes.values()];plan.walls=walls;plan.openings=openings;
 const furniture=new Map(plan.furniture.map(f=>[f.id,f]));plan.furniture=design.items.filter(i=>!i.sourceGroup).map(i=>projectFurniture(i,furniture.get(i.id)??{},catalog));
 const rooms=new Map(plan.rooms.map(r=>[r.id,r]));plan.rooms=(design.rooms??[]).map(r=>{const before=rooms.get(r.id)??{},[x,y]=labelPoint(r);return {...copy(before),...copy(r),x,y,mat:r.mat??before.mat??(/卫|厕|淋|浴/.test(r.name)?'bath':/厨/.test(r.name)?'tile':/阳台/.test(r.name)?'deck':'oak')};});
 return raw;
}

export function fromDesignerPlan(raw,previous={}, {roomGeometry=[]}={}){
 const plan=active(raw),design=copy(previous),prior=Array.isArray(previous.items)&&Array.isArray(previous.walls)?active(toDesignerPlan(previous)):active(previous.designerPlan??basePlan());design.height=plan.height;design.designerPlan=copy(raw);
 const priorItems=new Map(prior.furniture.map(f=>[f.id,f])),priorWalls=new Map(prior.walls.map(w=>[w.id,w])),priorOpenings=new Map(prior.openings.map(o=>[o.id,o])),priorRooms=new Map(prior.rooms.map(r=>[r.id,r]));
 const oldItems=new Map((previous.items??[]).map(i=>[i.id,i]));design.items=plan.furniture.map(f=>unprojectFurniture(f,oldItems.get(f.id),priorItems.get(f.id)));
 // Logical import groups have no native solid. Retain their source metadata in
 // the original order while the six physical components stay independently editable.
 if((previous.items??[]).some(i=>i.sourceGroup)){const physical=new Map(design.items.map(i=>[i.id,i])),ordered=[];for(const item of previous.items){if(item.sourceGroup)ordered.push(copy(item));else if(physical.has(item.id)){ordered.push(physical.get(item.id));physical.delete(item.id);}}design.items=[...ordered,...physical.values()];}
 const ns=new Map(plan.nodes.map(n=>[n.id,n])),oldWalls=new Map((previous.walls??[]).map(w=>[w.id,w]));design.walls=plan.walls.filter(w=>w.status!=='removed').map(w=>{const a=ns.get(w.a),b=ns.get(w.b);if(!a||!b)throw Error(`墙 ${w.id} 的节点缺失，保留当前草稿并停止同步`);const before=oldWalls.get(w.id),item={...clean(projectNativeRecord(w,before,priorWalls.get(w.id)),['a','b','t','height']),a:[a.x,a.y],b:[b.x,b.y],thick:w.t,top:plan.openings.find(o=>o.wall===w.id&&o.projectLowWall)?.sill??w.height??plan.height,len:Math.hypot(b.x-a.x,b.y-a.y),openings:plan.openings.filter(o=>o.wall===w.id&&!o.projectLowWall).map((o,i)=>{const old=before?.openings?.find((v,index)=>(v.id??`${w.id}:opening:${index}`)===o.id);const result={...clean(projectNativeRecord(o,old,priorOpenings.get(o.id)),['wall','pos','width']),from:o.pos-o.width/2,to:o.pos+o.width/2,hinge:o.hinge===1?'end':'start'};if(old){if(!Object.hasOwn(old,'id')&&o.id===`${w.id}:opening:${i}`)delete result.id;if(!Object.hasOwn(old,'hinge')&&o.hinge===0)delete result.hinge;if(!Object.hasOwn(old,'sill')&&o.sill===0)delete result.sill;if(!Object.hasOwn(old,'side')&&o.side===1)delete result.side;if(old.type==='slide'&&o.type==='sliding')result.type='slide';}return result;})};if(before){for(const key of['bearing','status','height'])if(!Object.hasOwn(before,key)&&item[key]===({bearing:before.kind==='exterior',status:'existing',height:before.top}[key]))delete item[key];}return item;});
 const oldRooms=new Map((previous.rooms??[]).map(r=>[r.id,r]));design.rooms=plan.rooms.map(r=>{const before=oldRooms.get(r.id),item=projectNativeRecord(r,before,priorRooms.get(r.id));if(before){for(const key of['x','y','mat'])if(!Object.hasOwn(before,key))delete item[key];}const geometry=roomGeometry.find(g=>g.id===r.id);if(geometry){item.regions=copy(geometry.rects);item.area=geometry.area;const polygons=rectanglesToPolygons(geometry.rects);if(polygons.length){item.polygons=polygons;item.polygon=polygons[0];}}return item;});
 for(const key of extras){if(Object.hasOwn(plan,key)&&(Object.hasOwn(previous,key)||JSON.stringify(plan[key])!==JSON.stringify(basePlan()[key])))design[key]=copy(plan[key]);else if(!Object.hasOwn(plan,key)&&Object.hasOwn(prior,key))delete design[key];}
 const outline=deriveExteriorEnvelope(design.walls,previous);
 if(outline.polygon)design.envelope=outline.polygon;
 design.designerProjection={...copy(previous.designerProjection??{}),envelope:{status:outline.polygon?'derived':'retained',reason:outline.reason}};
 return design;
}

// Rebuild the parent outline only when known exterior segments form one simple
// closed cycle. Ambiguous redraws retain the existing outline with an explicit
// status; exports always use the native plan instead of this display projection.
function deriveExteriorEnvelope(walls,previous){
 const pointKey=p=>p.join(','),onSegment=(p,a,b)=>{
  const cross=(p[0]-a[0])*(b[1]-a[1])-(p[1]-a[1])*(b[0]-a[0]);
  return Math.abs(cross)<0.01&&p[0]>=Math.min(a[0],b[0])-0.01&&p[0]<=Math.max(a[0],b[0])+0.01&&p[1]>=Math.min(a[1],b[1])-0.01&&p[1]<=Math.max(a[1],b[1])+0.01;
 };
 const oldEnvelope=previous.envelope??[],oldWalls=new Map((previous.walls??[]).map(w=>[w.id,w]));
 const boundary=walls.filter(w=>w.kind==='exterior'||(()=>{
  const old=oldWalls.get(w.id);return old&&oldEnvelope.some((a,i)=>{const b=oldEnvelope[(i+1)%oldEnvelope.length];return onSegment(old.a,a,b)&&onSegment(old.b,a,b);});
 })());
 const graph=new Map(),points=new Map();
 for(const w of boundary){
  if(![...w.a,...w.b].every(n=>Number.isFinite(n)&&Math.abs(n)<50000))return {reason:'外轮廓坐标无效，保留已有显示轮廓'};
  const a=pointKey(w.a),b=pointKey(w.b);if(a===b)return {reason:'外墙有零长度边，保留已有显示轮廓'};
  for(const [key,next,p]of[[a,b,w.a],[b,a,w.b]]){if(!graph.has(key))graph.set(key,[]);graph.get(key).push(next);points.set(key,p);}
 }
 if(graph.size<4||[...graph.values()].some(edges=>edges.length!==2))return {reason:'已知外墙没有形成唯一闭合环，保留已有显示轮廓'};
 const first=oldEnvelope[0]&&graph.has(pointKey(oldEnvelope[0]))?pointKey(oldEnvelope[0]):[...points].sort((a,b)=>a[1][0]-b[1][0]||a[1][1]-b[1][1])[0][0];
 const keys=[],seen=new Set();let current=first,last=null;
 do{
  if(seen.has(current))return {reason:'外墙包含多个环或交叉，保留已有显示轮廓'};
  seen.add(current);keys.push(current);const next=graph.get(current).find(key=>key!==last);last=current;current=next;
 }while(current!==first&&keys.length<=graph.size);
 if(keys.length!==graph.size)return {reason:'外墙包含多个不相连的闭合环，保留已有显示轮廓'};
 const ring=keys.map(key=>copy(points.get(key))),cross=(a,b,c)=>(b[0]-a[0])*(c[1]-a[1])-(b[1]-a[1])*(c[0]-a[0]);
 for(let i=0;i<ring.length;i++)for(let j=i+1;j<ring.length;j++){
  if(j===i+1||(i===0&&j===ring.length-1))continue;
  const a=ring[i],b=ring[(i+1)%ring.length],c=ring[j],d=ring[(j+1)%ring.length];
  if((cross(a,b,c)*cross(a,b,d)<0&&cross(c,d,a)*cross(c,d,b)<0)||onSegment(a,c,d)||onSegment(b,c,d)||onSegment(c,a,b)||onSegment(d,a,b))return {reason:'外墙闭合环自交，保留已有显示轮廓'};
 }
 const area=p=>p.reduce((sum,a,i)=>{const b=p[(i+1)%p.length];return sum+a[0]*b[1]-b[0]*a[1];},0);
 if(Math.abs(area(ring))<1)return {reason:'外墙闭合环面积无效，保留已有显示轮廓'};
 if(oldEnvelope.length&&Math.sign(area(ring))!==Math.sign(area(oldEnvelope)))ring.splice(1,ring.length-1,...ring.slice(1).reverse());
 return {polygon:ring,reason:'已从当前闭合外墙环更新显示轮廓'};
}

// Keep all contours, including holes, in the projection. Native geometry stays
// authoritative for exports and is never reconstructed from these display rings.
function rectanglesToPolygons(rects=[]){const edges=new Map(),axis={x:[...new Set(rects.flatMap(r=>[r.x,r.x+r.w]))].sort((a,b)=>a-b),y:[...new Set(rects.flatMap(r=>[r.y,r.y+r.h]))].sort((a,b)=>a-b)};function edge(a,b){const key=a.join(',')+'>'+b.join(','),reverse=b.join(',')+'>'+a.join(',');if(edges.has(reverse))edges.delete(reverse);else edges.set(key,[a,b]);}for(const r of rects){const xs=axis.x.filter(x=>x>=r.x&&x<=r.x+r.w),ys=axis.y.filter(y=>y>=r.y&&y<=r.y+r.h);for(let i=1;i<xs.length;i++){edge([xs[i-1],r.y],[xs[i],r.y]);edge([xs[i],r.y+r.h],[xs[i-1],r.y+r.h]);}for(let i=1;i<ys.length;i++){edge([r.x+r.w,ys[i-1]],[r.x+r.w,ys[i]]);edge([r.x,ys[i]],[r.x,ys[i-1]]);}}
 const loops=[];while(edges.size){const [key,[a,b]]=edges.entries().next().value;edges.delete(key);const ring=[a];let end=b,guard=0;while(end.join(',')!==a.join(',')&&guard++<100000){ring.push(end);const next=[...edges].find(([,v])=>v[0].join(',')===end.join(','));if(!next)break;edges.delete(next[0]);end=next[1][1];}if(ring.length>=3)loops.push(ring);}const area=p=>Math.abs(p.reduce((s,a,i)=>{const b=p[(i+1)%p.length];return s+a[0]*b[1]-b[0]*a[1];},0));return loops.sort((a,b)=>area(b)-area(a));}

export function createDesignerBridge({iframe,onChange=()=>{},onError=()=>{},onSaveRequested=()=>{},onReady=()=>{},onLoaded=()=>{},window:host=globalThis.window,nonce=host.crypto.randomUUID()}){
 const origin=host.location.origin;if(origin==='null')throw Error('完整设计器需要通过本站网址打开');
 let revision=0,sequence=0,current=null,ready=false,dead=false;const waiting=new Map();
 const url=new URL(iframe.src,host.location.href??origin);url.hash=`renovation-session=${encodeURIComponent(nonce)}`;iframe.src=url.href;
 const send=m=>iframe.contentWindow?.postMessage({channel:DESIGNER_CHANNEL,nonce,revision,...m},origin);
 function receive(event){const m=event.data;if(dead||event.source!==iframe.contentWindow||event.origin!==origin||m?.channel!==DESIGNER_CHANNEL||m.nonce!==nonce)return;
  if(m.type==='ready'){ready=true;onReady();if(current)send({type:'set-project',...current});return;}
  if(m.revision!==revision)return;
  if(m.type==='loaded'){onLoaded();return;}
  if(m.type==='error'){const error=Error(m.message??'设计器同步失败');onError(error);for(const [id,item]of waiting){if(!m.requestId||id===m.requestId){host.clearTimeout(item.timer);waiting.delete(id);item.reject(error);}}return;}
  if(m.type==='changed'||m.type==='flushed'||m.type==='save-request'){if(!m.design||!Number.isInteger(m.sequence)||m.sequence<=sequence)return;sequence=m.sequence;current={...current,design:copy(m.design)};onChange(copy(m.design));if(m.type==='save-request')onSaveRequested(copy(m.design));if(m.type==='flushed'){const item=waiting.get(m.requestId);if(item){host.clearTimeout(item.timer);waiting.delete(m.requestId);item.resolve(copy(m.design));}}}
 }
 host.addEventListener('message',receive);
 return {nonce,setProject(project){if(dead)return;revision++;sequence=0;for(const w of waiting.values()){host.clearTimeout(w.timer);w.reject(Error('项目已更新，请重试保存'));}waiting.clear();current={design:copy(project.draftDesign??project.design),title:project.title};if(ready)send({type:'set-project',...current});},flush({timeout=10000}={}){if(dead)return Promise.reject(Error('设计器已关闭'));if(!ready)return Promise.reject(Error('完整设计器尚未加载，请稍后重试'));const requestId=`${revision}:${nonce}:${Date.now()}:${waiting.size}`;return new Promise((resolve,reject)=>{const timer=host.setTimeout(()=>{waiting.delete(requestId);reject(Error('设计器同步超时，尚未保存完整编辑'));},timeout);waiting.set(requestId,{resolve,reject,timer});send({type:'flush',requestId});});},destroy(){dead=true;host.removeEventListener('message',receive);for(const w of waiting.values()){host.clearTimeout(w.timer);w.reject(Error('设计器已关闭'));}waiting.clear();}};
}

export function installDesignerChild(runtime,{window:host=globalThis.window}={}){
 const nonce=new URLSearchParams(host.location.hash.slice(1)).get('renovation-session'),origin=host.location.origin;
 if(host.parent===host||!nonce||nonce.length<16||origin==='null')return {destroy(){}};
 let revision=0,sequence=0,current=null,loading=false,dead=false,timer,loadQueue=Promise.resolve();
 const send=m=>host.parent.postMessage({channel:DESIGNER_CHANNEL,nonce,revision,...m},origin);
 function snapshot(){
  let raw=runtime.getPlan();const before=current.designerPlan;
  if(before?.kind==='building'&&raw.kind!=='building'){
   // The native engine serializes its final remaining floor as a plain plan.
   // Its live floor container retains the surviving ID after floor deletion.
   raw=runtime.getBuildingPlan?.()??{...copy(before),cur:0,floors:[{...copy(before.floors[Math.min(before.cur??0,before.floors.length-1)]),plan:raw}]};
  }
  if(before?.kind==='building'&&raw.kind==='building')raw={...copy(before),...raw,floors:raw.floors.map(f=>({...copy(before.floors.find(b=>b.id===f.id)??{}),...f}))};
  const next=fromDesignerPlan(raw,current,{roomGeometry:runtime.getRoomGeometry?.()??[]});next.designerAssets=copy(runtime.getAssets?.()??current.designerAssets??{});return next;
 }
 function publish(type='changed',requestId){if(loading||dead)return;if(!current){send({type:'error',requestId,message:'当前项目未成功载入，保留父页面草稿并停止保存'});return;}try{current=snapshot();send({type,requestId,sequence:++sequence,design:current});}catch(error){send({type:'error',message:error.message});}}
 const off=runtime.onChange(()=>{if(loading)return;host.clearTimeout(timer);timer=host.setTimeout(()=>publish(),20);});
 async function receive(event){const m=event.data;if(dead||event.source!==host.parent||event.origin!==origin||m?.channel!==DESIGNER_CHANNEL||m.nonce!==nonce)return;
  if(m.type==='set-project'){
   if(!Number.isInteger(m.revision)||m.revision<=revision)return;
   loading=true;current=null;host.clearTimeout(timer);revision=m.revision;sequence=0;
   loadQueue=loadQueue.then(async()=>{
    if(dead||m.revision!==revision)return;
    try{
     const next=copy(m.design);
     await runtime.setAssets?.(copy(next.designerAssets??{}));
     if(dead||m.revision!==revision)return;
     await runtime.setPlan(toDesignerPlan(next,{title:m.title,catalog:runtime.catalog}));
     if(dead||m.revision!==revision)return;
     current=next;runtime.onLoaded?.();send({type:'loaded'});
    }catch(error){if(m.revision===revision)send({type:'error',message:error.message});}
    finally{if(m.revision===revision)loading=false;}
   });
   await loadQueue;return;
  }
  if(m.revision!==revision)return;
  if(m.type==='flush'){await loadQueue;if(m.revision!==revision)return;host.clearTimeout(timer);publish('flushed',m.requestId);}
 }
 host.addEventListener('message',receive);send({type:'ready'});
 return {save(){host.clearTimeout(timer);publish('save-request');},destroy(){dead=true;host.clearTimeout(timer);off?.();host.removeEventListener('message',receive);}};
}
