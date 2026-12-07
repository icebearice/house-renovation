import {bounds,clone,validateProject} from './model.js?v=c949b3a3fe01';

const SOURCE='建议假设（沿用历史模型坐标，非现场实测）';
const EPS=0.01;
const roomIds={'厨房':'kitchen','玄关':'entry','卫浴与家务区':'bath','客卧':'guest','多功能房':'multi','主卧':'master','休闲阳台':'balcony','客餐厅':'living'};
const overlap=(a,b)=>Math.min(a[2],b[2])-Math.max(a[0],b[0])>EPS&&Math.min(a[3],b[3])-Math.max(a[1],b[1])>EPS;
const corners=b=>[[b[0],b[1]],[b[2],b[1]],[b[2],b[3]],[b[0],b[3]],[(b[0]+b[2])/2,b[1]],[b[2],(b[1]+b[3])/2],[(b[0]+b[2])/2,b[3]],[b[0],(b[1]+b[3])/2]];
function inside(p,poly){
 let yes=false;
 for(let i=0,j=poly.length-1;i<poly.length;j=i++){
  const a=poly[j],b=poly[i],cross=(p[0]-a[0])*(b[1]-a[1])-(p[1]-a[1])*(b[0]-a[0]);
  if(Math.abs(cross)<EPS&&p[0]>=Math.min(a[0],b[0])-EPS&&p[0]<=Math.max(a[0],b[0])+EPS&&p[1]>=Math.min(a[1],b[1])-EPS&&p[1]<=Math.max(a[1],b[1])+EPS)return true;
  if((a[1]>p[1])!==(b[1]>p[1])&&p[0]<(b[0]-a[0])*(p[1]-a[1])/(b[1]-a[1])+a[0])yes=!yes;
 }
 return yes;
}
const contained=(b,p)=>corners(b).every(v=>inside(v,p));
const verticalOverlap=(a,b)=>Math.min((a.z??0)+a.h,(b.z??0)+b.h)-Math.max(a.z??0,b.z??0)>EPS;
function solidIntervals(w,item){
 let spans=[[0,w.len]];
 for(const o of w.openings){
  if((item.z??0)<(o.sill??0)-EPS||(item.z??0)+item.h>(o.head??w.top)+EPS)continue;
  spans=spans.flatMap(([a,b])=>o.to<=a||o.from>=b?[[a,b]]:[[a,Math.max(a,o.from)],[Math.min(b,o.to),b]].filter(([x,y])=>y-x>EPS));
 }
 return spans;
}
function wallHits(w,i){
 if((i.z??0)>=(w.top??2600)-EPS)return false;
 const [x,y,xe,ye]=bounds(i),dx=(w.b[0]-w.a[0])/w.len,dy=(w.b[1]-w.a[1])/w.len;
 const pts=[[x,y],[xe,y],[xe,ye],[x,ye]].map(([px,py])=>[(px-w.a[0])*dx+(py-w.a[1])*dy,-(px-w.a[0])*dy+(py-w.a[1])*dx]);
 const a=[Math.min(...pts.map(p=>p[0])),Math.min(...pts.map(p=>p[1])),Math.max(...pts.map(p=>p[0])),Math.max(...pts.map(p=>p[1]))];
 // This custom counter includes the supporting half-wall in its overall depth;
 // its storage doors face the kitchen, not through the supporting partition.
 if(i.integratedWallId===w.id&&w.openings.some(o=>a[0]>=o.from-EPS&&a[2]<=o.to+EPS&&(i.z??0)+i.h<=(o.sill??0)+EPS))return false;
 return solidIntervals(w,i).some(([s,e])=>overlap(a,[s,-w.thick/2,e,w.thick/2]));
}
function sweepHits(w,o,i){
 if(i.detail||(i.z??0)>=(o.head??2100))return false;
 const dx=(w.b[0]-w.a[0])/w.len,dy=(w.b[1]-w.a[1])/w.len,r=o.to-o.from,h=o.hinge==='end'?o.to:o.from,side=o.side??1,along=o.hinge==='end'?-1:1;
 const local=corners(bounds(i)).slice(0,4).map(([x,y])=>[((x-w.a[0])*dx+(y-w.a[1])*dy-h)*along,(-(x-w.a[0])*dy+(y-w.a[1])*dx)*side]);
 const loX=Math.min(...local.map(p=>p[0])),hiX=Math.max(...local.map(p=>p[0])),loY=Math.min(...local.map(p=>p[1])),hiY=Math.max(...local.map(p=>p[1]));
 if(hiX<=EPS||hiY<=EPS||loX>=r-EPS||loY>=r-EPS)return false;
 return Math.hypot(Math.max(0,loX),Math.max(0,loY))<r-EPS;
}
function slidingFrontHits(w,o,i,depth=600){
 if(!['slide','sliding','pocket','folding'].includes(o.type)||(o.sill??0)>100||(i.z??0)>=(o.head??2100)||i.h<200||i.key==='mirror')return false;
 const dx=(w.b[0]-w.a[0])/w.len,dy=(w.b[1]-w.a[1])/w.len;
 const pts=corners(bounds(i)).slice(0,4).map(([x,y])=>[(x-w.a[0])*dx+(y-w.a[1])*dy,-(x-w.a[0])*dy+(y-w.a[1])*dx]);
 const a=[Math.min(...pts.map(p=>p[0])),Math.min(...pts.map(p=>p[1])),Math.max(...pts.map(p=>p[0])),Math.max(...pts.map(p=>p[1]))];
 return [1,-1].some(side=>{const edges=[side*w.thick/2,side*(w.thick/2+depth)].sort((x,y)=>x-y);return overlap(a,[o.from,edges[0],o.to,edges[1]]);});
}

/** Audit the current geometry anew; no stored issue status is used as evidence. */
export function checkRecommendation(d){
 const get=id=>{const i=d.items.find(i=>i.id===id);if(!i)throw Error(`建议方案缺少家具：${id}`);return i;};
 const wall=id=>{const w=d.walls.find(w=>w.id===id);if(!w)throw Error(`建议方案缺少墙线：${id}`);return w;};
 const b=id=>bounds(get(id)),checks=[];
 const add=(id,title,actual,required,evidence,mode='min',unit='mm')=>checks.push({id,title,actual,required,unit,pass:mode==='max'?actual<=required+EPS:mode==='equal'?Math.abs(actual-required)<EPS:actual>=required-EPS,evidence,source:SOURCE});
 const report=(id,title,problems)=>checks.push({id,title,actual:problems.length,required:0,unit:'处',pass:problems.length===0,evidence:problems.length?problems.join('；'):'按当前模型逐项计算未发现冲突',source:SOURCE});
 add('counter-length','右手整段台面',Math.max(b('k-e')[2]-b('k-e')[0],b('k-e')[3]-b('k-e')[1]),1000,'由 k-e 实际外框长边计算，未使用玻璃洞口长度','equal');
 add('kitchen-aisle','U形厨房两台面间净距',b('k-e')[1]-b('k-n')[3],1000,'南侧短吧台北沿 − 北台南沿');
 add('fridge-aisle','冰箱与U形东台间净距',b('k-w')[0]-b('fridge')[2],1000,'东侧连接台西沿 − 冰箱东沿');
 const kitchenEntry=wall('kitchen-glass').openings.find(o=>o.type==='slide');
 add('kitchen-entry','厨房独立入口净宽',kitchenEntry?kitchenEntry.to-kitchenEntry.from:0,800,'南隔断独立门洞，不经过吧台或冰箱');
 const bar=b('k-e'),fw=wall('fold-up-pass'),fo=fw.openings[0];
 const alignment=Math.max(Math.abs(fw.a[0]+fo.from-bar[0]),Math.abs(fw.a[0]+fo.to-bar[2]),Math.abs(fw.a[1]-bar[3]),Math.abs(fw.b[1]-bar[3]));
 add('bar-window-alignment','整段吧台与上翻窗位置对应误差',alignment,0,'窗洞两端与1000台面两端重合，窗平面位于台面南沿','equal');
 const north=b('k-n'),east=b('k-w');
 const joined=Math.abs(north[3]-east[1])<EPS&&Math.abs(east[3]-bar[1])<EPS&&Math.min(north[2],east[2])-Math.max(north[0],east[0])>0&&Math.min(east[2],bar[2])-Math.max(east[0],bar[0])>0;
 add('u-connected','北台、东连接台、南吧台连续连接',joined?1:0,1,'检查两处共边及共边投影长度','equal','组');
 add('entry-aisle','一体柜与镜面前直线通道',Math.min(b('entry-cab')[0],b('mirror')[0])-(wall('pass-return').a[0]+wall('pass-return').thick/2),700,'取柜体和镜面较突出西沿，减厨房侧隔断东完成面；此值单独不能证明入户可转弯');
 const entryWall=wall('entry'),entryDoor=entryWall.openings.find(o=>o.entry),entryInside=entryWall.a[1]+entryWall.thick/2;
 add('entry-turn-landing','柜前端退离入户内完成面的深度',b('entry-cab')[1]-entryInside,400,'柜体北沿 − 入户墙南完成面，提供转向柜前走道的落脚带');
 add('entry-turn-corner-gap','入户左门垛至柜前角的转弯间隙',entryDoor?Math.hypot(b('entry-cab')[0]-(entryWall.a[0]+entryDoor.from),b('entry-cab')[1]-entryInside):0,700,'按门洞左边/内完成面转角至柜体西北角的最短对角距离计算，检查两处350人体半径不能重叠');
 const wc=wall('wc-south');
 add('toilet-front','马桶前方净距',wc.a[1]-wc.thick/2-b('toilet')[3],800,'厕间南完成面 − 马桶前沿；厕门改从南面独立进入');
 add('toilet-side','马桶较小侧向净距',Math.min(b('toilet')[0]-(wall('wc-west').a[0]+wall('wc-west').thick/2),wall('wc-east').a[0]-wall('wc-east').thick/2-b('toilet')[2]),250,'按厕间东西完成面到马桶两侧分别计算');
 add('tub-side','浴缸长边可用入缸深度',wall('bath-join').a[1]-wall('bath-join').thick/2-b('tub')[3],700,'浴缸南沿至原北凸段南墙完成面；适用西段，不把淋浴重叠区计入');
 add('tub-side-length','浴缸可站立的长边段',b('shower')[0]-wall('shower-glass').thick/2-b('tub')[0],1000,'浴缸西沿至淋浴玻璃西端，排除被淋浴占据的东端');
 add('shower-size','淋浴最小边',Math.min(get('shower').w,get('shower').d),900,'按淋浴活动区两边较小值计算');
 const bathDoor=wall('wet-door').openings.find(o=>o.type==='door');
 add('bath-door-clear','内退浴室门净开口',bathDoor?bathDoor.to-bathDoor.from:0,800,'门洞 from/to；北向内开，门扇扫掠另行检查');
 add('dry-basin-aisle','外置双盆前干区净距',b('vanity')[0]-(wall('bath-west-guest').a[0]+wall('bath-west-guest').thick/2),750,'双盆西沿 − 干区西墙完成面');
 add('laundry-front','洗衣机前操作与过道',wall('master-door').a[1]-wall('master-door').thick/2-b('washer')[3],800,'洗衣机面向南；前沿至卧室门墙北完成面，需另核真实机门');
 add('laundry-west-aisle','东侧洗烘前段的西侧连续走道',b('washer')[0]-(wall('bath-west-guest').a[0]+wall('bath-west-guest').thick/2),700,'洗烘和双盆均在东侧，不再以横排设备封住整个干区入口');
 const utility=['washer','dryer','mini','clean','robot'];
 add('utility-hall-intrusion','家务设备越过原浴室东界',Math.max(...utility.map(id=>b(id)[2]))-(wall('wc-west').a[0]-wall('wc-west').thick/2),0,'全部设备东沿与原浴室一侧完成面比较','max');
 const passageBoundary=(seat)=>{
  const A=b(seat);let edge=wall('master-east').a[0]+wall('master-east').thick/2;
  for(const id of ['washer','mini','clean','vanity','toilet','tvbase','round','chair1','chair2','sideboard']){const B=b(id);if(B[1]<A[3]&&B[3]>A[1]&&B[2]<A[0])edge=Math.max(edge,B[2]);}
  for(const id of ['wc-east']){const w=wall(id);if(Math.min(w.a[1],w.b[1])-w.thick/2<A[3]&&Math.max(w.a[1],w.b[1])+w.thick/2>A[1])edge=Math.max(edge,w.a[0]+w.thick/2);}
  return edge;
 };
 add('desk-depth','双台式电脑桌进深',get('desk').d,600,'以家具本地进深计算；每人1000桌长，主机另放桌下侧边');
 add('desk-pulled-passage','两把电脑椅继续外拉250后最小通道',Math.min(...['seat1','seat2'].map(id=>b(id)[0]-250-passageBoundary(id))),1000,'两把椅子各向西再拉250，分别比较同一纵向段实际障碍物东沿');
 add('sofa-reclined-passage','沙发展开线至电视底座间距',b('sofa')[0]-600-b('tvbase')[2],1000,'沙发西沿 − 600伸展区 − 电视底座东沿；这不是桌椅之间全程通道的证明');
 add('dining-west-passage','圆桌西侧主绕行净距',b('round')[0]-(wall('master-east').a[0]+wall('master-east').thick/2),800,'主通路改为圆桌西侧；桌东侧与办公区之间的局部窄缝不作为主通路');
 add('balcony-front','沙发至阳台门北侧操作区',wall('balcony-door').a[1]-wall('balcony-door').thick/2-b('sofa')[3],600,'阳台门北完成面至沙发南沿');
 add('bed-foot','主卧床尾净距',wall('south-west').a[1]-wall('south-west').thick/2-b('main-bed')[3],700,'床架2050进深，至南墙完成面；不将飘窗深度计入通道');
 add('bed-wardrobe','床与推拉衣柜间距',b('main-closet')[0]-b('main-bed')[2],800,'衣柜西沿 − 床架东沿');
 const its=d.items.filter(i=>!i.detail&&i.key!=='mirror'),out=[],rooms=[],furniture=[],walls=[],doors=[],slides=[];
 for(const i of d.items){
  if(!contained(bounds(i),d.envelope))out.push(i.id);
  const r=d.rooms.find(r=>r.id===(i.roomId??roomIds[i.room]));
  if(!r||!contained(bounds(i),r.polygon))rooms.push(i.id);
  for(const w of d.walls)for(const o of w.openings)if(slidingFrontHits(w,o,i))slides.push(`${i.id}/${w.id}`);
 }
 for(let n=0;n<its.length;n++){
  const i=its[n];
  for(const j of its.slice(n+1))if(verticalOverlap(i,j)&&overlap(bounds(i),bounds(j)))furniture.push(`${i.id}/${j.id}`);
  for(const w of d.walls){if(wallHits(w,i))walls.push(`${i.id}/${w.id}`);for(const o of w.openings)if(o.type==='door'&&sweepHits(w,o,i))doors.push(`${i.id}/${w.id}`);}
 }
 report('envelope','家具位于模型外轮廓内',out);
 report('room-containment','家具属于对应房间范围',rooms);
 report('furniture-overlaps','实物家具三维外框重叠',furniture);
 report('wall-overlaps','实物家具与墙体实体重叠',walls);
 report('door-sweeps','内开门90度扫掠与实物家具',doors);
 report('sliding-door-fronts','落地推拉门两侧600操作与通行区',slides);
 const expanded={...get('sofa'),x:get('sofa').x-600,d:get('sofa').d+600},reclineHits=[],pullHits=[];
 for(const i of d.items.filter(i=>!i.detail||i.physicalObstacle)){
  if(i.id!=='sofa'&&verticalOverlap(expanded,i)&&overlap(bounds(expanded),bounds(i)))reclineHits.push(i.id);
  for(const id of ['seat1','seat2']){
   if(i.id===id)continue;
   const pulled={...get(id),x:get(id).x-250};
   if(verticalOverlap(pulled,i)&&overlap(bounds(pulled),bounds(i)))pullHits.push(`${id}/${i.id}`);
  }
 }
 report('recliner-overlaps','功能沙发完整展开600后的实物相交',reclineHits);
 report('pulled-chair-overlaps','两把电脑椅再外拉250后的实物相交',pullHits);
 return checks;
}

/** A design proposal only. Never closes project issues or creates measurements. */
export function proposeRecommendation(project){
 const design=clone(project.design);
 const item=(id,patch)=>{const i=design.items.find(i=>i.id===id);if(!i)throw Error(`原方案缺少家具：${id}`);Object.assign(i,patch);};
 const wall=(id,a,b,openings)=>{const w=design.walls.find(w=>w.id===id);if(!w)throw Error(`原方案缺少墙线：${id}`);Object.assign(w,{a,b,len:Math.hypot(b[0]-a[0],b[1]-a[1]),source:SOURCE});if(openings)w.openings=openings;};
 const room=(id,polygon)=>Object.assign(design.rooms.find(r=>r.id===id),{polygon,source:SOURCE});
 Object.assign(design,{version:'V03-recommended',date:'2026-12-07',label:'V03 · 建议假设方案（待复尺）',source:SOURCE,sourceDate:'2026-12-07',measurementStatus:'unverified',height_source:'沿用历史模型的建议假设，非现场实测'});
 for(const i of design.items)i.source=SOURCE;
 for(const w of design.walls)w.source=SOURCE;
 item('entry-cab',{name:'玄关连续一体柜：鞋包钥匙次净衣',x:7745,y:2100,w:1420,d:350,h:2400,rot:90,z:0,sections:['鞋履','包与钥匙抽屉','次净衣挂区','镜面柜门']});
 const entryCab=design.items.find(i=>i.id==='entry-cab');
 const oldModule=design.items.find(i=>i.id==='entry-cab-end')??entryCab.components?.find(c=>c.id==='entry-cab-end')?.historicalItem;
 entryCab.components=[...(entryCab.components??[]).filter(c=>c.id!=='entry-cab-end'),{id:'entry-cab-end',name:'次净衣柜内分区',kind:'internal-cabinet-section',offset:980,length:440,depth:350,height:2200,source:SOURCE,historicalItem:clone(oldModule??{id:'entry-cab-end'})}];
 design.items=design.items.filter(i=>i.id!=='entry-cab-end');
 item('mirror',{x:7725,y:2450,w:700,d:20,h:1750,rot:90,z:290,parentId:'entry-cab'});
 Object.assign(design.walls.find(w=>w.id==='entry').openings[0],{side:-1,entry:true});
 item('k-n',{x:4520,y:70,w:2340,d:600});
 item('k-w',{name:'U形东侧连接台',x:6260,y:670,w:1000,d:600,rot:90});
 item('k-e',{name:'玄关旁整段传菜吧台1000',x:5860,y:1670,w:1000,d:600,rot:180,integratedWallId:'fold-up-pass'});
 item('k-hob',{x:4660,y:170,w:580,d:440,rot:0,z:900});
 item('fridge',{x:4520,y:720,w:600,d:650,rot:270});
 wall('pass-return',[6930,1605],[6930,2270],[{type:'glassWall',from:0,to:665,sill:0,head:2450}]);
 wall('fold-up-pass',[5860,2270],[6860,2270],[{type:'highWindow',from:0,to:1000,sill:900,head:2450,partition:'pass',mechanism:'upfold',operation:'上翻折叠；框架与整段吧台一体，非落地推拉门'}]);
 wall('kitchen-glass',[4445,2270],[5860,2270],[{type:'glassWall',from:0,to:455,sill:0,head:2450},{type:'slide',from:455,to:1255,sill:0,head:2450,partition:'dining'},{type:'glassWall',from:1255,to:1415,sill:0,head:2450}]);
 const endFrame={id:'kitchen-frame-return',a:[6860,2270],b:[6930,2270],len:70,thick:80,top:2600,kind:'proposed',openings:[],source:SOURCE};
 const priorFrame=design.walls.find(w=>w.id===endFrame.id);
 if(priorFrame)Object.assign(priorFrame,endFrame);else design.walls.push(endFrame);
 item('sideboard',{name:'紧凑咖啡茶饮柜750×380',x:4515,y:2320,w:750,d:380,h:910,rot:270});
 item('coffee',{x:4545,y:2450,w:255,d:300,rot:270,z:910});
 item('round',{x:5365,y:5580,w:900,d:900,rot:0,shape:'round'});
 item('chair1',{x:5790,y:6480,w:450,d:470,rot:180});
 item('chair2',{name:'紧凑餐椅380×430',x:6265,y:5570,w:380,d:430,rot:90});
 item('desk',{x:7495,y:3800,w:2000,d:600,rot:90});
 item('seat1',{x:6795,y:3975,w:590,d:590,rot:270});
 item('seat2',{x:6795,y:4975,w:590,d:590,rot:270});
 item('pc1',{x:7850,y:3980,w:75,d:580,z:750});
 item('pc2',{x:7850,y:4980,w:75,d:580,z:750});
 item('sofa',{name:'紧凑三人功能沙发（展开另留600）',x:7095,y:5955,w:2050,d:1000,rot:90,reclineExtension:600,seats:3});
 item('tvbase',{x:4495,y:7200,w:600,d:800,rot:0,physicalObstacle:true});
 item('tv',{x:4780,y:6760,w:72,d:1680,z:680,diagonalInches:75,mobile:true,physicalObstacle:true});
 item('tvpost',{x:4780,y:7530,z:110,physicalObstacle:true});
 item('main-bed',{x:900,y:7200,w:1900,d:2050,mattressWidth:1800});
 item('main-closet',{x:3765,y:7300,w:2500,d:600,rot:90});
 item('night',{x:490,y:7245});
 item('tub',{name:'北凸段横放浴缸1500×700',x:2210,y:80,w:1500,d:700,rot:0});
 item('shower',{name:'北侧开放淋浴900×900',x:3400,y:870,w:900,d:900,rot:0});
 wall('shower-glass',[3400,840],[4330,840],[{type:'glassWall',from:0,to:930,sill:0,head:2100}]);
 wall('shower-door',[4330,840],[4330,1800],[{type:'glassWall',from:0,to:960,sill:0,head:2100}]);
 wall('bath-shared',[4445,0],[4445,1605],[]);
 wall('retained-east',[4445,1605],[4445,3140],[]);
 wall('wet-door',[3000,2800],[4445,2800],[{type:'door',from:100,to:900,sill:0,head:2150,side:-1,hinge:'start',interior:'wet'}]);
 wall('wc-west',[4445,3140],[4445,4800],[]);
 wall('wc-north',[4445,3140],[5465,3140],[]);
 wall('wc-east',[5465,3140],[5465,4800],[]);
 wall('wc-south',[4445,4800],[5465,4800],[{type:'slide',from:80,to:880,sill:0,head:2150,interior:'wc'}]);
 for(const id of ['bath-shared','bath-join','wc-west'])Object.assign(design.walls.find(w=>w.id===id),{thick:140,source:'建议完成面总厚140（拟增找平/衬板；结构基墙厚度未知，非实测）',finishBuildUpProposed:true});
 item('toilet',{x:4770,y:3200,w:390,d:650,rot:0});
 item('vanity',{name:'出浴室左手外置双盆1400',x:3835,y:2900,w:1400,d:520,h:300,rot:90,z:550,floating:true});
 item('washer',{x:3775,y:4390,w:600,d:700,h:850,rot:0,z:0});
 item('dryer',{x:3775,y:4390,w:600,d:700,h:850,rot:0,z:850});
 item('mini',{name:'盆下前开小洗衣机占位',x:3835,y:3000,w:350,d:420,h:475,rot:90,z:0,selectionConstraint:'前开或可完整拉出使用；不适合原位上掀盖机型'});
 item('clean',{name:'多功能房北侧清洁柜',x:2250,y:4700,w:305,d:600,h:2200,rot:90,z:0,room:'多功能房'});
 item('robot',{x:3895,y:3900,w:385,d:350,h:500,rot:90,z:0,parentId:'vanity'});
 item('balcony-seat',{x:4555,y:9340,w:690,d:600,rot:180});
 item('piano',{x:300});
 item('pianostool',{x:765});
 item('work-shelf',{x:1900,w:350});
 const guestDoor=design.walls.find(w=>w.id==='bath-west-guest').openings[0];
 guestDoor.to=2935;
 wall('b-slide',[3000,4615],[3000,5965],[{type:'slide',from:635,to:1335,sill:0,head:2300,work:true,source:SOURCE}]);
 room('kitchen',[[4445,0],[6930,0],[6930,2270],[4445,2270]]);
 room('entry',[[6930,1605],[8165,1605],[8165,3520],[6930,3520]]);
 room('bath',[[2130,0],[4445,0],[4445,3140],[5465,3140],[5465,4800],[4445,4800],[4445,5100],[3000,5100],[3000,1605],[2130,1605]]);
 Object.assign(design.rooms.find(r=>r.id==='bath'),{x:3450,y:3600});
 room('living',[[4445,2270],[6930,2270],[6930,3520],[8165,3520],[8165,8665],[4425,8665],[4425,5965],[3000,5965],[3000,5100],[4445,5100],[4445,4800],[5465,4800],[5465,3140],[4445,3140]]);
 for(const r of [{id:'bath-wet',name:'浴缸与淋浴',x:3500,y:2100,polygon:[[2130,0],[4445,0],[4445,2800],[3000,2800],[3000,1605],[2130,1605]],source:SOURCE},{id:'wc-room',name:'独立卫生间',x:4970,y:4100,polygon:[[4445,3140],[5465,3140],[5465,4800],[4445,4800]],source:SOURCE}]){
  const prior=design.rooms.find(v=>v.id===r.id);if(prior)Object.assign(prior,r);else design.rooms.push(r);
 }
 const proposedStructs=[
  {id:'drain-shower-proposed',kind:'drain',name:'建议淋浴地漏',x:3850,y:1320,w:120,d:120,rot:0,forItem:'shower'},
  {id:'drain-tub-proposed',kind:'drain',name:'建议浴缸检修排水',x:2300,y:430,w:120,d:120,rot:0,forItem:'tub'},
  {id:'drain-laundry-proposed',kind:'drain',name:'建议洗衣机排水点',x:4380,y:4740,w:120,d:120,rot:0,forItem:'washer'},
  {id:'drain-mini-proposed',kind:'drain',name:'建议小机排水点',x:4360,y:3150,w:120,d:120,rot:0,forItem:'mini'},
  {id:'soil-toilet-proposed',kind:'sewer',name:'建议马桶排污口',x:4965,y:3505,w:160,d:160,rot:0,forItem:'toilet'}
 ].map(s=>({...s,source:SOURCE,measurementStatus:'unverified',proposed:true}));
 design.structs=[...(design.structs??[]).filter(s=>!proposedStructs.some(v=>v.id===s.id)),...proposedStructs];
 const pointUpdates={E1:[7900,2470],K1:[5900,435],K2:[4540,1000],K3:[4520,1060],K4:[6360,2270],D1:[4515,2600],P1:[8040,4270],P2:[8040,5270],L1:[4505,7610],W1:[2250,380],W2:[3975,1300],W3:[4970,3220],W4:[4380,3510],W5:[4380,4440],W6:[4350,1930],R1:[4380,4100],W7:[4360,3150],B1:[890,7180]};
 design.points=design.points.map(p=>pointUpdates[p[0]]?[p[0],`${p[1]}（建议，待核现场）`,...pointUpdates[p[0]],p[4]]:p);
 validateProject({...project,draftDesign:design});
 const decisions=[
  {id:'D-kitchen',room:'厨房',issueIds:['I1'],title:'U形转向西开，1000整段吧台与上翻窗对应',detail:'北台2340×600；东侧连接台600×1000；南侧整段传菜吧台1000×600，正对1000上翻窗。拟将卫浴东隔断整体向东20，让出洗烘西侧715走道；相应厨房北台及冰箱向东20，北南台间1000、冰箱与东连接台间1090；独立厨房门800不变。吧台整体600进深包括支撑半墙。'},
  {id:'D-entry',room:'玄关',issueIds:['I2'],title:'连续柜后退，保留入户转弯落脚带',detail:'1420×350连续柜北端退至y2100，距入户内完成面425；左门垛至柜前角对角约711，满足本模型700转弯目标。柜前直线775，镜面处755，不能仅以直线宽度证明入户转弯。原深柜ID保留为内部components。门外公共空间未建模，外开条件待现场核对。'},
  {id:'D-wet',room:'卫浴与家务区',issueIds:['I3','I4'],title:'北侧浴缸及开放淋浴，内退门、左手双盆',detail:'浴缸横放1500×700；900×900淋浴向南超出1605凸段165，保持开放西侧、共用湿区地面，入缸西段1160长、755深。门退至2800并向北内开；出门朝南，左手为东侧1400双盆，前净775。'},
  {id:'D-wc',room:'卫浴与家务区',issueIds:['I4','I5'],title:'独立厕间朝南进出，厕前900',detail:'厕间1020×1660，内净900×1560；西侧建议完成面总厚140，并将连续卫浴东隔断整体向东20、马桶同步移20；基墙厚度与可移动条件仍未知。南侧800推拉门，东突体块至5465。排污、楼板和防水范围待专业核实。'},
  {id:'D-utility',room:'卫浴与家务区',issueIds:['I5'],title:'洗烘与双盆同靠东侧，保留西侧715和机前815',detail:'600×700洗烘叠放放x3775、y4390朝南；西侧连续715、南侧815，设备不横封干区。350×420×475小机放550净高的浮空双盆第一段下，须前开或可完整拉出；机器人在另一端。清洁柜移相邻多功能房北侧600×305，书架缩为350宽，不把洗烘移进音乐房或大厅。阳台保留休闲并留双侧600门前区。'},
  {id:'D-living',room:'客餐厅',issueIds:['I6'],title:'圆桌改走西侧连续通路，原尺寸办公椅与紧凑餐椅',detail:'2000×600双电脑桌y3800–5800；采用历史占位590×590办公椅，中心y4270/5270，各再西拉250后局部最小1030。圆桌900放x5365、y5580，主绕行在西侧880；南椅450×470，东椅限定380×430，避免把吧台、餐桌、电脑椅串成封路。2050三人功能沙发y5955–8005保留阳台600；完整展开600与再拉250椅子均另查实体相交，连续通路使用原生700四态回归。'},
  {id:'D-private',room:'主卧与多功能房',issueIds:[],title:'保留立式钢琴，主卧加强储物',detail:'钢琴和琴凳留多功能房；主卧1800床垫采用1900床架占位，床尾705、衣柜侧965。推拉柜2500×600。客卧门按700开口建议调整，真实洞口及墙体能否改动待核。'}
 ];
 const checks=checkRecommendation(design);
 const unresolved=[
  {id:'I7',room:'全屋',status:'待复尺',title:'原图端点、完成面净距、真实墙厚和业主新图仍待补齐',detail:'本建议只复用历史模型坐标；未将图上轴线或手工复原数字转换成现场实测。所有数值仅用于设计推演。'},
  {id:'site-feasibility',room:'全屋',status:'待现场核实',title:'结构、管线、门外和设备条件未获现场证据',detail:'红框只代表用户提供的可拆信息，不是结构批准。厕间新排污位置、北阳台改湿区、浴缸荷载、防水/排风、洗烘排水、电路、外开门公共空间和柜内散热均未验证。'},
  {id:'wet-projection',room:'卫浴与家务区',status:'建议取舍',title:'浴缸与900淋浴不能完全塞进2295×1605凸段',detail:'推荐让淋浴南伸165，且共用开放湿区通行地面；若要求两件均完整在凸段内、浴缸旁另留独立干通道，此模型不成立，需改变浴缸/淋浴要求或扩大湿区。'},
  {id:'glass-detail',room:'厨房',status:'待深化',title:'横向传菜吧台与上翻窗的五金、支承待深化',detail:'1000窗与1000整段吧台位置对应；吧台窗已旋转为面向餐区/玄关转角，未保留旧竖窗。整体600进深包括半墙支撑，需柜体厂家核定可用柜深、窗框、开启轨迹和台面构造。'},
  {id:'finish-build-up',room:'卫浴与家务区',status:'待复尺',title:'连续墙面以建议找平衬板对齐，基墙厚度仍未知',detail:'bath-shared、bath-join与wc-west按建议完成面总厚140；bath-shared、retained-east与厕间整体东移20，均为设计假设。结构基墙厚度及是否能移仍待实测和专业意见。'},
  {id:'piano-access',room:'多功能房',status:'待复尺与搬运验证',title:'多功能房推拉门暂按700净口避开家务设备',detail:'门洞移至y5250–5950；700净口不是无障碍适配结论，也不保证1450×600钢琴转弯搬运。搬琴前验证可拆门扇/门框与路径，或改为900及重新校核。'},
  {id:'selection-limits',room:'全屋',status:'待选型与实物核对',title:'590办公椅、380紧凑餐椅及盆下小机是硬性选型约束',detail:'当前连续路由不能证明650办公椅或450宽东侧餐椅也适用。盆下小机h475低于净高550，必须前开或完整拉出，原位上掀盖不可用；确认进排水、抽拉接头、检修和防水。'}
 ];
 for(const c of checks.filter(c=>!c.pass))unresolved.push({id:`geometry-${c.id}`,room:'全屋',status:'需调整',title:c.title,detail:c.evidence});
 return {design,decisions,checks,unresolved};
}
