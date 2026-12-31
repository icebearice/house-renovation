// Only 65S uses the revised partition. The east face stays at x4360 and both 600 × 200 column arms stay in place.
window.diningWall=(opt={},cold=window.coldLine(opt.cold||'inside'))=>{
 const enabled=opt.alt==='65S'
 const mode=!enabled||String(opt.wall)==='200'?'200':opt.wall==='dining'&&!cold.outside?'dining':'bath'
 const bath=mode==='bath',step=mode==='dining'?80:0
 const start=step?1556:0,end=2580,west=bath?4240:4160,x=4360-step
 const parts=[[west,start,x,end],[4160,end,4360,2980],[3760,2980,4360,3180]]
 if(start)parts.unshift([4160,0,4360,start])
 return {mode,enabled,bath,west,thickness:x-west,x,start,end,span:end-start,across:7870-x,step,parts}
}
window.bathGain=(d,wall)=>{
 if(!wall.bath)return d
 // 65S 四面 120。保留走廊边线、马桶和龙头中心，南墙及 800 门洞北移 50。
 return {...d,wc:[3210,120,4240,1270],wcDoor:[3090,470,3210,1270],
  walls:[[3090,0,4240,120],[3090,1270,4240,1390],[3090,120,3210,470]],
  sink:[3610,1410,4160,2960],ledge:[4160,1410,4240,2580]}
}
// Original bedroom wall stays fixed. Positive shift moves the parked cart north.
window.westFit=(opt={})=>{
 const other=opt.scheme==='B'
 const clear=other&&opt.south===350
 const deskHere=clear&&opt.desks&&!opt.fold&&opt.bath!=='65S'
 const shift=clear?(deskHere?-248:-350):other?window.houseSchemes.layout.tvShift:[0,150,200,262,280,300].includes(Number(opt.tvshift))?Number(opt.tvshift):280
 // The trial envelope includes folds and hardware measured from the door datum, not the ceiling pocket.
 const curtain=[120,160].includes(Number(opt.drape))?Number(opt.drape):200
 const wall=4283,door=7271,start=4303-shift,end=start+1720
 const w=560,d=400,h=550,gap=50,top=end+gap+(deskHere?102:0),bottom=top+w
 const left=4324,right=left+d
 const line=door-curtain,spare=line-bottom
 // South to north, as viewed from the sofa.
 const stacks=[2]
 const turn=other?[[3160,3700],[4150,3830],[4560,3870],[4880,3920],[5070,3970],[5190,4010],[5290,4210],[5510,4670]]:[[3160,3580],[4810,3580],[5060,3640],[5210,3880],[5260,4120],[5320,4400],[5510,4670]]
 const chair=window.mealFit(opt).seats[1]
 const corner=Math.round(Math.hypot(Math.max(0,chair[0]-4859),Math.max(0,start-chair[3])))
 return {clear,deskHere,ornament:other&&!clear?window.houseSchemes.layout.ornament:null,turn,corner,shift,wall,door,curtain,line,stacks,start,end,center:start+860,w,d,h,gap:top-end,top,bottom,left,right,
   over:wall-start,neck:start-3180,tail:door-bottom,spare,
   unit:[w,d,h].join(' × '),size:[w,d,h*2].join(' × ')}
}
window.teaFit=opt=>{
 if(opt.scheme!=='B'||!window.liveDiningB)return null
 const side=opt.tea==='side'||(opt.desks&&!opt.fold)
 const y=window.houseSchemes.layout.sofaY
 return side?[6020,y+2199,6720,y+2599]:[5820,y+1100,6520,y+1500]
}
window.sofaFit=(opt={})=>{
 const gap=Number(opt.sofa)===100?100:0
 const width=opt.scheme==='B'&&window.liveDiningB?2600:2400,depth=1000
 const back=7870-gap,front=back-depth,top=opt.scheme==='B'?window.houseSchemes.layout.sofaY:4200,bottom=top+width
 const center=(top+bottom)/2,carCenter=window.westFit(opt).center
 return {sideY:bottom+235,gap,width,depth,top,bottom,center,back,front,seats:2,
   size:width+' × '+depth,clear:front-4859,balcony:7271-bottom,offset:center-carCenter}
}
// Only enable the deeper buffet in the live overview. Keep archive coordinates intact.
const currentBuffet400=typeof document!=='undefined' && !!document.currentScript?.hasAttribute('data-buffet400')
// 全屋 B 固定北端，旧专题按原记录展示。
// 只在全屋新版启用 600 L 试排，厨房 16 及早期资料按各自的坐标回看。
const pearPlan=typeof document!=='undefined' && !!document.currentScript?.hasAttribute('data-pear600')
window.diningSizeB=(length=1200,model)=>{
 const pear=pearPlan&&!!window.liveDiningB
 const leaf=pear?450:425,lip=pear?826:626,barShift=pear?150:0
 const seatOffset=pear?320:350
 const live=!!window.liveDiningB, depth=live&&[600,650,700].includes(+model)?+model:live&&!pear?700:600
 const extended=Number(length)===1600,x=pear?5870:live?5760:5600,r=extended?800:600,y=live?(pear?1206:1056)+r:3500-r,half=400,flat=r-50
 const west=x-half,east=x+half,north=y-r,south=y+r
 const inset=live?350:300
 const chairs=t=>[west-500+t,east-t].flatMap((l,i)=>(live?[north+seatOffset,north+seatOffset+500]:[2750,3250]).map(c=>[l,c-225,l+500,c+225]))
 function distance(a,b){
   const px=Math.min(east-50,Math.max(west+50,a)),py=Math.min(south-50,Math.max(north+50,b))
   const dx=a-px,dy=b-py,len=Math.hypot(dx,dy)||1
   return {mm:Math.round(len-50),from:[px+50*dx/len,py+50*dy/len],to:[a,b]}
 }
 const fridge=live?[4360,3180-2*leaf,4360+depth,3180]:[7270,2105,7870,2955],pianoY=live?(pear?2641:2841):fridge[3]+30,sofaY=pianoY+1550+30
 function door(side,degrees){
   const top=side==='north',hy=fridge[top?1:3],hx=fridge[live?2:0]
   const [tx,ty]=distance(hx,hy).from
   const at=degrees??Math.atan2(Math.abs(hx-tx),Math.max(0,(ty-hy)*(top?1:-1)))*180/Math.PI
   const rad=at*Math.PI/180,vx=(live?1:-1)*Math.sin(rad),vy=(top?1:-1)*Math.cos(rad)
   const tip=[hx+leaf*vx,hy+leaf*vy]
   // 离桌最近点可能在门扇中段，求门扇和折桌封闭凸外廓间的最短距离。
   const point=l=>distance(hx+l*vx,hy+l*vy)
   const gap=l=>{const {from,to}=point(l);return Math.hypot(to[0]-from[0],to[1]-from[1])}
   let lo=0,hi=leaf
   for(let j=0;j<45;j++){
     const a=(2*lo+hi)/3,b=(lo+2*hi)/3
     if(gap(a)<gap(b))hi=b;else lo=a
   }
   return {...point(hi),angle:at,hinge:[hx,hy],tip}
 }
 function sweepSeat(side,seat){
   const top=side==='north',hx=fridge[0],hy=fridge[top?1:3]
   const from=[seat[2],Math.max(seat[1],Math.min(hy,seat[3]))]
   const a=door(side,Math.atan2(hx-from[0],Math.max(0,(from[1]-hy)*(top?1:-1)))*180/Math.PI)
   return {...a,from,mm:Math.round(Math.hypot(a.tip[0]-from[0],a.tip[1]-from[1]))}
 }
 const room={x,y,r,extended,length:r*2,west,east,north,south,folded:true,fixed:true,distance}
 const gaps={span:north-(live?lip:850),toEntry:distance(7470,pear?2600:2075).mm,north:door('north'),south:door('south'),fully:door('north',90),fullySouth:door('south',90),
   fridge:distance(fridge[live?2:0],Math.max(fridge[1],Math.min(fridge[3],y))).mm,entry:live?7470-chairs(0)[2][2]:Math.round(Math.hypot(7470-chairs(0)[2][2],chairs(0)[2][1]-2075)),piano:distance(7220,pianoY).mm,
   straight:Math.round(2*flat),overNorth:0,overSouth:0}
 const scenes=live?{daily:[646+barShift,'餐桌四人'],bar:[831+barShift,'吧台两人'],both:[831+barShift,'吧二＋桌四'],pull:[931+barShift,'后退 100'],empty:[646+barShift,'全部收好']}:{daily:[870,'餐桌四人'],bar:[1100,'吧台两人'],pull:[1200,'后退 100'],empty:[870,'全部收好']}
 function use(scene=live?'both':'daily',insertion=inset){
   const mode=Object.hasOwn(scenes,scene)?scene:'daily'
   const [sy,label]=scenes[mode],stowed=sy===(live?646+barShift:870)
   const dining=mode==='daily'||live&&(mode==='both'||mode==='pull'),tuck=dining?0:Math.min(350,Math.max(0,Number(insertion)||0))
   const end=sy+(live||stowed?200:250),seats=chairs(tuck),[nw,,ne,se]=seats
   if(live){
     const benchGap=(a,b)=>Math.round(Math.hypot(Math.max(0,a-se[2]),Math.max(0,b-se[3])))
     // 西南椅始终在北铰点以北，桌南沿另算。南扇的最高点在合门中缝。
     const sw=seats[1],dx=Math.max(0,sw[0]-fridge[2])
     const northClear=Math.round(Math.hypot(Math.max(0,dx-leaf),fridge[1]-sw[3]))
     const southClear=Math.round(Math.hypot(dx,fridge[3]-sw[3])-leaf)
     const overlap=south-fridge[1],frontGap=west-fridge[2]
     // 机位是沿墙的预留区。90° 零厚门只扫过半个机位宽，下抽行程须另量。
     const doorGap=pear?frontGap-leaf:-overlap
     const barText=north<end?'吧位与桌重叠 '+(end-north):(stowed?'收凳':'人背')+'距桌 '+(north-end)
     const doorText=pear?'门扇按 450 试开 90°，与桌沿横向'+(doorGap>0?'余 '+doorGap:doorGap===0?'无余量':'重叠 '+(-doorGap))+'。机位与桌沿纵向重叠 '+overlap+'，下抽前方仅 '+frontGap:doorGap<0?'加长后挡北门，桌南沿越过铰线 '+(-doorGap):'北门开到 90°，纵向距桌南沿 '+doorGap
     return {sy,label,stowed,dining,tuck,end,seats,benchGap,leaf,frontGap,overlap,westBack:nw[0]-4760,doorGap,barText,doorText,fridgeBack:fridge[1]-sw[3],entryBack:7470-ne[2],
       barDepth:end-lip,exposed:500-tuck,chair:north-end,foot:north-sy-200,table:north-end,sofa:sofaY-se[3],
       northClear,southClear,depth,fridge,pianoBack:Math.round(Math.hypot(7220-se[2],pianoY-se[3]))}
   }
   const nearNorth=sweepSeat('north',ne),nearSouth=sweepSeat('south',ne),southEast=sweepSeat('south',se)
   const benchGap=(a,b)=>Math.round(Math.hypot(Math.max(0,a-se[2]),Math.max(0,b-se[3])))
   return {sy,label,stowed,dining,tuck,end,seats,nearNorth,nearSouth,southEast,benchGap,westBack:nw[0]-4360,fridgeBack:7270-ne[2],pianoBack:7220-se[2],
     barDepth:end-850,exposed:500-tuck,chair:north-end,foot:north-sy-200,table:north-end,sofa:sofaY-se[3],
     diagonal:Math.round(Math.hypot(6870-se[2],sofaY-se[3]))}
 }
 return {room,gaps,door,use,scenes,inset,fridge,pianoY,sofaY,depth}
}
window.fixedDiningB=window.diningSizeB()
// 早期专题及全屋 A 继续使用西、南两席和原收展逻辑。
window.mealFit=(opt={})=>{
 if(opt.scheme==='B')return {...window.fixedDiningB.room,...window.fixedDiningB.use(opt.scene)}
 const [x,y]=[currentBuffet400?5960:5860,2880]
 const r=600,w=450,d=500
 const folded=!!opt.tableFold,half=folded?450:r
 const west=x-half,east=x+half,north=y-r,south=y+r
 const seats=[[west-d,y-w/2,west,y+w/2],[x-w/2,south,x+w/2,south+d]]
 const distance=(a,b)=>{
  const dx=a-x,dy=b-y,len=Math.hypot(dx,dy)
  if(folded&&Math.abs(r*dx/len)>half){
    const arc=Math.sqrt(r*r-half*half),endY=Math.max(-arc,Math.min(arc,dy))
    const gap=Math.abs(dx)-half
    return {mm:Math.round(Math.abs(dy)<=arc?gap:Math.hypot(gap,dy-endY)),from:[x+Math.sign(dx)*half,y+endY],to:[a,b]}
  }
  return {mm:Math.round(len-r),from:[x+r*dx/len,y+r*dy/len],to:[a,b]}
 }
 return {x,y,r,folded,west,east,north,south,seats,distance}
}
window.diningTable=window.mealFit()
window.pianoFit = (opt={}) => {
 const gap=0 // Piano back fixed to the east wall in the plan.
 const state=['south','park','play','rise'].includes(opt.seat)?opt.seat:opt.scheme==='B'?'park':'south'
 const length=1550,depth=650,bench=300,span=554,wall=7870,table=window.mealFit(opt)
 const rear=wall-gap,front=rear-depth,top=opt.scheme==='B'?window.houseSchemes.layout.pianoY:2500,bottom=top+length
 const reach={south:150,park:150,play:350+bench,rise:350+bench+150}[state]
 const left=front-reach, north=(top+bottom-span)/2+(state==='south'?400:0)
 // Nearest point is the north-west corner of the bench in all four positions.
 const diagonal=table.distance(left,north),toBench=diagonal.mm
 const toBody=table.fixed?table.distance(front,top).mm:front-table.east,parked=state==='south'||state==='park'
 const pinch=Math.min(toBody,toBench)
 // A 600-wide test strip, only drawn where it clears every object including seated diners.
 const revisedLane=table.folded?[[6760,2400],[6750,2910],[6750,3270],[6680,3460],[6500,3700]]:
  [[6880,2480],[6870,2880],[6858,3020],[6820,3170],[6760,3320],[6660,3465],[6500,3650]]
 // 600 试走只覆盖琴凳南收、沙发贴墙、脚托收好的一档。沿折线每毫米复核。
 // 本次 B 以餐椅和双门扫区分别量距，不沿用旧通行带。
 const laneB=null
 const lane=opt.scheme==='B'?laneB:currentBuffet400?(parked&&pinch>=600?[[7275,0],[7040,520],[7010,1500],...revisedLane,[6500,4020],[6420,4250],[6140,4670],[5510,4670]]:null):parked&&pinch>=600?[[7275,0],[7040,520],[7010,1500],[6820,2200],
    ...(state==='park'?[[6765,2730],[6765,3200],[6650,3580]]:
      [[6840,2880],[6818,3100],[6715,3398]]),
    [6480,3900],[6420,4250],[6140,4670],[5510,4670]]:null
 return {gap,state,depth,length,top,bottom,front,rear,reach,bench,span,left,north,
   name:{south:'南移收凳',park:'居中收凳',play:'弹奏',rise:'起身'}[state],
   toBody,toBench,diagonal,parked,pinch,lane,clearance:toBench<0?'重叠 '+(-toBench):'余 '+toBench,
   body:length+' × '+depth,stool:span+' × '+bench}
}
// Only the inside-fridge plan has these two comparison states.
window.drinkStation = (cold,variant,wall,opt={}) => {
  const key=!cold.outside && ['short','clear'].includes(variant) ? variant : 'long'
  const short=key==='short', clear=key==='clear'
  const depth=short?450:clear?0:currentBuffet400?400:300, length=opt.scheme==='B'&&window.liveDiningB?(pearPlan?1400:1704):opt.scheme==='B'?1200:short?900:clear?0:cold.side
  const top=opt.scheme==='B'?window.houseSchemes.layout.buffet[1]:cold.sideTop, bottom=top+length, back=short && wall ? wall.x:4360, edge=back+depth
  const t=window.mealFit(opt),near=t.distance(edge,Math.min(bottom,Math.max(t.y,top)))
  return {key,short,clear,top,bottom,edge,back,length,depth,chair:t.seats[0][0]-edge,gap:near.mm,
    ex:near.from[0],ey:near.from[1], label:clear?'留空对照':short?'咖啡柜':'餐边柜',
    size:clear?'留空':length+' × '+depth}
}
// Both spans measure projected furniture faces, before accounting for dining chairs.
// Endpoints must fall on both faces, including with the alternate fridge or the short cabinet.
window.diningSpans=(bar,piano,opt={})=>{
 const entryX=7470,entryEnd=opt.scheme==='B'&&window.houseSchemes?window.houseSchemes.layout.entryEnd:currentBuffet400||opt.entry4?2075:2350
 const cut=(x,start,end,y)=>{
   const lo=Math.max(start,bar.top),hi=Math.min(end,bar.bottom)
   if(bar.clear||lo>hi)return null
   return {from:bar.edge,to:x,y:Math.max(lo,Math.min(y,hi)),mm:x-bar.edge,overlap:hi-lo}
 }
 return {
   entry:cut(entryX,390,entryEnd,Math.max(2040,bar.top+75)),
   keys:cut(piano.front,piano.top,piano.bottom,piano.top+40),
   tableEntry:window.mealFit(opt).distance(entryX,entryEnd).mm
 }
}
// 数值沿用厨房 06 A 北移版。原点为入户墙端，向南为正。
window.coldLine = value => {
  const outside = value !== 'inside'
  const side = outside && Number(value)>=1000 && Number(value)<=1500 ? Math.round(Number(value)) : outside ? 1200 : 1500
  const sideTop = 3180-side
  const reserve = outside ? 54 : 124
  const fridge = outside ? sideTop-850 : 606
  const door = outside ? fridge-reserve : 1556
  const end = door-100
  return {outside,side,sideTop,reserve,fridge,door,end,bench:end-426,west:outside?end-606:0,
    back:window.diningTable.north-door,storage:end-526,key:outside?String(side):'inside'}
}
// 单位 mm。总图以北侧餐厅墙为 y=0，西墙为 x=0。卫浴切换时保留次卧门线。
// 北侧卫浴与卧室凹位采用同一组选项，图和尺寸卡共用这些量线。
window.alternatives58 = {"A":{"id":"A","wet":[700,0,2070,1230],"cab":[0,1350,700,2150],"dry":[700,1350,1550,2150],"bowl":[3485,120,3935,820],"sink":[3610,1460,4160,2960],"wc":[3260,120,4160,1320],"tub":[0,0,700,1230],"rail":[1532,1350,1568,2150],"door":[750,1230,1500,1350],"wcDoor":[3090,520,3260,1320],"parts":[[2070,0,2190,1350],[0,1230,750,1350],[1500,1230,2070,1350],[0,2150,1550,2270]],"walls":[[3090,0,4160,120],[3090,1320,4160,1440],[3090,120,3260,520]],"room":[[1200,2270,1320,2380],[1200,2380,1420,2500],[2320,2380,2520,2500],[2400,2500,2520,5380]],"ward":[30,2270,1130,2820],"gap":710,"top":2270,"cw":800},"B":{"id":"B","wet":[0,940,1490,2140],"cab":[0,0,700,820],"dry":[700,0,1540,820],"bowl":[3485,120,3935,820],"sink":[3610,1460,4160,2960],"wc":[3260,120,4160,1320],"tub":null,"rail":[1522,0,1558,820],"door":[735,820,1455,940],"wcDoor":[3090,520,3260,1320],"parts":[[0,820,735,940],[1455,820,1610,940],[1490,940,1610,2140],[0,2140,1610,2260]],"walls":[[3090,0,4160,120],[3090,1320,4160,1440],[3090,120,3260,520]],"room":[[1200,2260,1320,2380],[1200,2380,1420,2500],[2320,2380,2520,2500],[2400,2500,2520,5380]],"ward":[30,2260,1130,2810],"gap":720,"top":2260,"cw":820},"C":{"id":"C","wet":[3060,120,4160,1340],"cab":[3260,2280,4160,2980],"dry":[3260,1460,4160,2280],"bowl":[0,225,700,675],"sink":[0,1020,1500,1570],"wc":[0,0,1200,900],"tub":null,"rail":[3242,1460,3278,2280],"door":[3320,1340,4070,1460],"wcDoor":[1200,50,1370,850],"parts":[[2940,0,4160,120],[2940,120,3060,1340],[2940,1340,3320,1460],[4070,1340,4160,1460],[3240,2280,3260,2980],[3240,2980,3760,3100],[0,2190,1320,2310]],"walls":[[0,900,1500,1020],[1200,0,1370,50],[1200,850,1370,900]],"room":[[1200,2310,1320,2380],[1200,2380,1420,2500],[2320,2380,2520,2500],[2400,2500,2520,5380]],"ward":[30,2310,1130,2860],"gap":670,"top":2310,"cw":900}}
window.alternatives59 = {"59A":{"id":"A","name":"西北停，转身取衣","wet":[0,1020,1200,2170],"dry":[700,0,2170,900],"cab":[1320,900,2170,1350],"cart":[25,35,675,465],"bay":[0,0,700,500],"bowl":[3485,120,3935,820],"sink":[3610,1460,4160,2960],"wc":[3260,120,4160,1320],"tub":null,"rail":[2152,0,2188,900],"door":[450,900,1200,1020],"wcDoor":[3090,520,3260,1320],"parts":[[0,900,450,1020],[1200,900,1320,1020],[1200,1020,1320,2170],[0,2170,1320,2290],[1320,1350,2190,1470],[2170,900,2190,1350]],"walls":[[3090,0,4160,120],[3090,1320,4160,1440],[3090,120,3260,520]],"room":[[1200,2290,1320,2380],[1200,2380,1420,2500],[2320,2380,2520,2500],[2400,2500,2520,5380]],"ward":[30,2290,1130,2840],"gap":690,"top":2290,"cw":850,"dep":450,"front":910,"flat":false,"dir":"N"},"59B":{"id":"B","name":"拉帘一起收车","wet":[0,960,1200,2160],"dry":[450,0,2070,840],"cab":[0,0,450,840],"cart":[1345,875,1995,1305],"bay":[1320,840,2020,1340],"bowl":[3485,120,3935,820],"sink":[3610,1460,4160,2960],"wc":[3260,120,4160,1320],"tub":null,"rail":[2052,0,2088,1340],"door":[450,840,1200,960],"wcDoor":[3090,520,3260,1320],"parts":[[0,840,450,960],[1200,840,1320,960],[1200,960,1320,2160],[0,2160,1320,2280],[1320,1340,2070,1460]],"walls":[[3090,0,4160,120],[3090,1320,4160,1440],[3090,120,3260,520]],"room":[[1200,2280,1320,2380],[1200,2380,1420,2500],[2320,2380,2520,2500],[2400,2500,2520,5380]],"ward":[30,2280,1130,2830],"gap":700,"top":2280,"cw":840,"dep":450,"front":920,"flat":false,"dir":"E"},"59C":{"id":"C","name":"车在帘外靠淋浴","wet":[0,960,1200,2160],"dry":[450,0,1320,840],"cab":[0,0,450,840],"cart":[1345,995,1995,1425],"bay":[1320,960,2020,1460],"bowl":[3485,120,3935,820],"sink":[3610,1460,4160,2960],"wc":[3260,120,4160,1320],"tub":null,"rail":[1302,0,1338,840],"door":[450,840,1200,960],"wcDoor":[3090,520,3260,1320],"parts":[[0,840,450,960],[1200,840,1320,960],[1200,960,1320,2160],[0,2160,1320,2280]],"walls":[[3090,0,4160,120],[3090,1320,4160,1440],[3090,120,3260,520]],"room":[[1200,2280,1320,2380],[1200,2380,1420,2500],[2320,2380,2520,2500],[2400,2500,2520,5380]],"ward":[30,2280,1130,2830],"gap":700,"top":2280,"cw":840,"dep":450,"front":920,"flat":false,"dir":"E"},"59D":{"id":"D","name":"南侧取衣，北墙停车","wet":[0,0,1200,1200],"dry":[450,1320,1320,2160],"cab":[0,1320,450,2160],"cart":[1345,35,1995,465],"bay":[1320,0,2020,500],"bowl":[3485,120,3935,820],"sink":[3610,1460,4160,2960],"wc":[3260,120,4160,1320],"tub":null,"rail":[1302,1320,1338,2160],"door":[450,1200,1200,1320],"wcDoor":[3090,520,3260,1320],"parts":[[1200,0,1320,1320],[0,1200,450,1320],[0,2160,1320,2280]],"walls":[[3090,0,4160,120],[3090,1320,4160,1440],[3090,120,3260,520]],"room":[[1200,2280,1320,2380],[1200,2380,1420,2500],[2320,2380,2520,2500],[2400,2500,2520,5380]],"ward":[30,2280,1130,2830],"gap":700,"top":2280,"cw":840,"dep":450,"front":1880,"flat":false,"dir":"E"},"59E":{"id":"E","name":"加宽柜，长边朝外","wet":[0,1120,1200,2220],"dry":[480,0,1320,1000],"cab":[0,0,480,1000],"cart":[25,43,455,693],"bay":[0,18,480,718],"bowl":[3485,120,3935,820],"sink":[3610,1460,4160,2960],"wc":[3260,120,4160,1320],"tub":null,"rail":[1302,0,1338,1000],"door":[480,1000,1200,1120],"wcDoor":[3090,520,3260,1320],"parts":[[0,1000,480,1120],[1200,1000,1320,1120],[1200,1120,1320,2220],[0,2220,1320,2340]],"walls":[[3090,0,4160,120],[3090,1320,4160,1440],[3090,120,3260,520]],"room":[[1200,2340,1320,2380],[1200,2380,1420,2500],[2320,2380,2520,2500],[2400,2500,2520,5380]],"ward":[30,2340,1130,2890],"gap":640,"top":2340,"cw":1000,"dep":480,"front":2380,"flat":true,"dir":"E"}}
window.alternatives60 = {"60A3":{"id":"A3","name":"南柜从东侧取车","wet":[0,0,1230,1200],"dry":[1350,0,2170,850],"cab":[1350,850,2170,1350],"cart":[1495,885,2145,1315],"bay":[1470,850,2170,1350],"bowl":[3485,120,3935,820],"sink":[3610,1460,4160,2960],"wc":[3260,120,4160,1320],"tub":[0,1200,1230,1900],"rail":[2152,0,2188,850],"door":[1230,50,1350,800],"wcDoor":[3090,520,3260,1320],"parts":[[1230,0,1350,50],[1230,800,1350,1900],[0,1900,1350,2020],[1350,1350,2190,1470]],"walls":[[3090,0,4160,120],[3090,1320,4160,1440],[3090,120,3260,520]],"room":[[1230,2020,1350,2380],[1230,2380,1420,2500],[2320,2380,2520,2500],[2400,2500,2520,5380]],"ward":[30,2020,1130,2570],"gap":960,"top":2020,"cw":820,"dep":500,"front":910,"dir":"N","hand":"E"},"60F":{"id":"F","name":"湿区错位，留长挂格","wet":[0,0,1100,1460],"dry":[1220,0,2170,840],"cab":[1220,840,2170,1340],"cart":[1495,875,2145,1305],"bay":[1470,840,2170,1340],"bowl":[3485,120,3935,820],"sink":[3610,1460,4160,2960],"wc":[3260,120,4160,1320],"tub":[0,1460,1230,2160],"rail":[2152,0,2188,840],"door":[1100,50,1220,800],"wcDoor":[3090,520,3260,1320],"parts":[[1100,0,1220,50],[1100,800,1220,1340],[1100,1340,1350,1460],[1230,1460,1350,2160],[0,2160,1350,2280],[1220,1340,2190,1460]],"walls":[[3090,0,4160,120],[3090,1320,4160,1440],[3090,120,3260,520]],"room":[[1230,2280,1350,2380],[1230,2380,1420,2500],[2320,2380,2520,2500],[2400,2500,2520,5380]],"ward":[30,2280,1130,2830],"gap":700,"top":2280,"cw":950,"dep":500,"front":920,"dir":"N","hand":"E"},"60E":{"id":"E","name":"西柜分格，车头外露","wet":[700,0,1900,1230],"dry":[700,1350,1400,2170],"cab":[0,1350,500,2170],"cart":[25,1705,675,2135],"bay":[0,1670,700,2170],"bowl":[3485,120,3935,820],"sink":[3610,1460,4160,2960],"wc":[3260,120,4160,1320],"tub":[0,0,700,1230],"rail":[1382,1350,1418,2170],"door":[700,1230,1400,1350],"wcDoor":[3090,520,3260,1320],"parts":[[1900,0,2020,1350],[0,1230,700,1350],[1400,1230,1900,1350],[0,2170,1420,2290]],"walls":[[3090,0,4160,120],[3090,1320,4160,1440],[3090,120,3260,520]],"room":[[1230,2290,1350,2380],[1230,2380,1420,2500],[2320,2380,2520,2500],[2400,2500,2520,5380]],"ward":[30,2290,1130,2840],"gap":690,"top":2290,"cw":820,"dep":500,"front":1030,"dir":"E","hand":"E"},"60B3":{"id":"B3","name":"北柜从东侧取车","wet":[0,700,1230,1900],"dry":[1350,500,2170,1440],"cab":[1350,0,2170,500],"cart":[1495,35,2145,465],"bay":[1470,0,2170,500],"bowl":[3485,120,3935,820],"sink":[3610,1460,4160,2960],"wc":[3260,120,4160,1320],"tub":[0,0,1230,700],"rail":[2152,500,2188,1440],"door":[1230,720,1350,1420],"wcDoor":[3090,520,3260,1320],"parts":[[1230,0,1350,720],[1230,1420,1350,1900],[0,1900,1350,2020],[1350,1440,2190,1470]],"walls":[[3090,0,4160,120],[3090,1320,4160,1440],[3090,120,3260,520]],"room":[[1230,2020,1350,2380],[1230,2380,1420,2500],[2320,2380,2520,2500],[2400,2500,2520,5380]],"ward":[30,2020,1130,2570],"gap":960,"top":2020,"cw":820,"dep":500,"front":910,"dir":"S","hand":"E"},"60D2":{"id":"D2","name":"西淋，向东横拉","wet":[0,0,1200,1230],"dry":[500,1350,1400,2170],"cab":[0,1350,500,2170],"cart":[35,1393,465,2043],"bay":[0,1368,500,2068],"bowl":[3485,120,3935,820],"sink":[3610,1460,4160,2960],"wc":[3260,120,4160,1320],"tub":[1200,0,1900,1230],"rail":[1382,1350,1418,2170],"door":[500,1230,1200,1350],"wcDoor":[3090,520,3260,1320],"parts":[[1900,0,2020,1350],[0,1230,500,1350],[1200,1230,1900,1350],[0,2170,1420,2290]],"walls":[[3090,0,4160,120],[3090,1320,4160,1440],[3090,120,3260,520]],"room":[[1230,2290,1350,2380],[1230,2380,1420,2500],[2320,2380,2520,2500],[2400,2500,2520,5380]],"ward":[30,2290,1130,2840],"gap":690,"top":2290,"cw":820,"dep":500,"front":1030,"dir":"E","hand":"S"},"60C2":{"id":"C2","name":"西缸，向东横拉","wet":[700,0,1900,1230],"dry":[500,1350,1400,2170],"cab":[0,1350,500,2170],"cart":[35,1393,465,2043],"bay":[0,1368,500,2068],"bowl":[3485,120,3935,820],"sink":[3610,1460,4160,2960],"wc":[3260,120,4160,1320],"tub":[0,0,700,1230],"rail":[1382,1350,1418,2170],"door":[700,1230,1400,1350],"wcDoor":[3090,520,3260,1320],"parts":[[1900,0,2020,1350],[0,1230,700,1350],[1400,1230,1900,1350],[0,2170,1420,2290]],"walls":[[3090,0,4160,120],[3090,1320,4160,1440],[3090,120,3260,520]],"room":[[1230,2290,1350,2380],[1230,2380,1420,2500],[2320,2380,2520,2500],[2400,2500,2520,5380]],"ward":[30,2290,1130,2840],"gap":690,"top":2290,"cw":820,"dep":500,"front":1030,"dir":"E","hand":"S"}}
window.alternatives61 = {"61D2":{"id":"D2","wet":[0,0,1200,1200],"tub":null,"cab":[1320,500,1770,1320],"cart":[1345,35,1995,465],"bowl":[3485,120,3935,820],"sink":[3610,1460,4160,2960],"rail":[1284,1320,1320,2160],"door":[450,1200,1200,1320],"wcDoor":[3090,520,3260,1320],"wc":[3260,120,4160,1320],"ward":[30,2280,1130,2830],"parts":[[1200,0,1320,1320],[0,1200,450,1320],[0,2160,1320,2280]],"walls":[[3090,0,4160,120],[3090,1320,4160,1440],[3090,120,3260,520]],"room":[[1200,2280,1320,2380],[1200,2380,1420,2500],[2320,2380,2520,2500],[2400,2500,2520,5380]],"top":2280,"gap":700,"front":1060,"cw":820,"dep":450,"wetPart":null,"dock":null,"edge":1200,"dry":[0,1320,1320,2160],"dir":"E","name":"柜靠帘","source":61},"61C":{"id":"C","wet":[0,960,1200,2160],"tub":null,"cab":[1320,840,2170,1340],"cart":[1495,875,2145,1305],"bowl":[3485,120,3935,820],"sink":[3610,1460,4160,2960],"rail":[1284,0,1320,840],"door":[450,840,1200,960],"wcDoor":[3090,520,3260,1320],"wc":[3260,120,4160,1320],"ward":[30,2280,1130,2830],"parts":[[0,840,450,960],[1200,840,1320,960],[1200,960,1320,2160],[0,2160,1320,2280],[1320,1340,2190,1460]],"walls":[[3090,0,4160,120],[3090,1320,4160,1440],[3090,120,3260,520]],"room":[[1200,2280,1320,2380],[1200,2380,1420,2500],[2320,2380,2520,2500],[2400,2500,2520,5380]],"top":2280,"gap":700,"front":920,"cw":850,"dep":500,"wetPart":null,"dock":[1320,840,2170,1340],"edge":1200,"dry":[0,0,1320,840],"dir":"N","name":"前室","source":61},"61E1":{"id":"E1","wet":[0,1020,1200,2170],"tub":null,"cab":[1520,900,2170,1350],"cart":[25,35,675,465],"bowl":[3485,120,3935,820],"sink":[3610,1460,4160,2960],"rail":[1502,0,1538,900],"door":[450,900,1200,1020],"wcDoor":[3090,520,3260,1320],"wc":[3260,120,4160,1320],"ward":[30,2290,1130,2840],"parts":[[0,900,450,1020],[1200,900,1320,1020],[1200,1020,1320,2170],[0,2170,1320,2290],[1320,1350,2190,1470],[2170,900,2190,1350]],"walls":[[3090,0,4160,120],[3090,1320,4160,1440],[3090,120,3260,520]],"room":[[1200,2290,1320,2380],[1200,2380,1420,2500],[2320,2380,2520,2500],[2400,2500,2520,5380]],"top":2290,"gap":690,"front":910,"cw":650,"dep":450,"wetPart":[1320,900,1520,1350],"dock":null,"edge":1200,"dry":[700,0,1520,900],"dir":"N","name":"宽干柜","source":61},"61A":{"id":"A","wet":[0,0,1230,1200],"tub":[0,1200,1230,1900],"cab":[1350,970,2170,1470],"cart":[1495,885,2145,1315],"bowl":[3485,120,3935,820],"sink":[3610,1460,4160,2960],"rail":[2152,0,2188,850],"door":[1230,50,1350,800],"wcDoor":[3090,520,3260,1320],"wc":[3260,120,4160,1320],"ward":[30,2020,1130,2570],"parts":[[1230,0,1350,50],[1230,800,1350,1900],[0,1900,1350,2020],[1350,1350,2190,1470]],"walls":[[3090,0,4160,120],[3090,1320,4160,1440],[3090,120,3260,520]],"room":[[1230,2020,1350,2380],[1230,2380,1420,2500],[2320,2380,2520,2500],[2400,2500,2520,5380]],"top":2020,"gap":960,"front":910,"cw":820,"dep":500,"wetPart":[1350,850,2170,970],"dock":[1350,850,2170,1350],"edge":1230,"dry":[1350,0,2170,850],"dir":"S","name":"柜朝南","source":61},"61D1":{"id":"D1","wet":[0,0,1200,1200],"tub":null,"cab":[1320,0,1770,900],"cart":[1345,935,1995,1365],"bowl":[3485,120,3935,820],"sink":[3610,1460,4160,2960],"rail":[1284,1320,1320,2160],"door":[450,1200,1200,1320],"wcDoor":[3090,520,3260,1320],"wc":[3260,120,4160,1320],"ward":[30,2280,1130,2830],"parts":[[1200,0,1320,1320],[0,1200,450,1320],[0,2160,1320,2280]],"walls":[[3090,0,4160,120],[3090,1320,4160,1440],[3090,120,3260,520]],"room":[[1200,2280,1320,2380],[1200,2380,1420,2500],[2320,2380,2520,2500],[2400,2500,2520,5380]],"top":2280,"gap":700,"front":980,"cw":900,"dep":450,"wetPart":null,"dock":null,"edge":1200,"dry":[0,1320,1320,2160],"dir":"E","name":"车靠帘","source":61},"61E2":{"id":"E2","wet":[0,1020,1200,2170],"tub":null,"cab":[1640,900,2170,1350],"cart":[25,35,675,465],"bowl":[3485,120,3935,820],"sink":[3610,1460,4160,2960],"rail":[1622,0,1658,900],"door":[450,900,1200,1020],"wcDoor":[3090,520,3260,1320],"wc":[3260,120,4160,1320],"ward":[30,2290,1130,2840],"parts":[[0,900,450,1020],[1200,900,1320,1020],[1200,1020,1320,2170],[0,2170,1320,2290],[1320,1350,2190,1470],[2170,900,2190,1350]],"walls":[[3090,0,4160,120],[3090,1320,4160,1440],[3090,120,3260,520]],"room":[[1200,2290,1320,2380],[1200,2380,1420,2500],[2320,2380,2520,2500],[2400,2500,2520,5380]],"top":2290,"gap":690,"front":910,"cw":530,"dep":450,"wetPart":[1320,900,1640,1350],"dock":null,"edge":1200,"dry":[700,0,1640,900],"dir":"N","name":"宽湿格","source":61},"61B":{"id":"B","wet":[0,0,1230,1200],"tub":[0,1200,1230,1900],"cab":[1720,850,2170,1350],"cart":[1495,885,2145,1315],"bowl":[3485,120,3935,820],"sink":[3610,1460,4160,2960],"rail":[2152,0,2188,850],"door":[1230,50,1350,800],"wcDoor":[3090,520,3260,1320],"wc":[3260,120,4160,1320],"ward":[30,2020,1130,2570],"parts":[[1230,0,1350,50],[1230,800,1350,1900],[0,1900,1350,2020],[1350,1350,2190,1470]],"walls":[[3090,0,4160,120],[3090,1320,4160,1440],[3090,120,3260,520]],"room":[[1230,2020,1350,2380],[1230,2380,1420,2500],[2320,2380,2520,2500],[2400,2500,2520,5380]],"top":2020,"gap":960,"front":910,"cw":500,"dep":450,"wetPart":[1350,850,1720,1350],"dock":[1350,850,2170,1350],"edge":1230,"dry":[1350,0,2170,850],"dir":"E","name":"柜朝东","source":61}}
window.alternatives62 = {"62A":{"id":"A","wet":[0,960,1200,2160],"cab":[0,0,400,840],"tub":null,"cart":[1345,875,1995,1305],"park":[1320,840,2020,1340],"ward":[30,2280,1130,2830],"bowl":[3485,120,3935,820],"wc":[3260,120,4160,1320],"sink":[3610,1460,4160,2960],"parts":[[0,840,450,960],[1200,840,1320,960],[1200,960,1320,2160],[0,2160,1320,2280],[1320,1340,2190,1460]],"walls":[[3090,0,4160,120],[3090,1320,4160,1440],[3090,120,3260,520]],"room":[[1200,2280,1320,2380],[1200,2380,1420,2500],[2320,2380,2520,2500],[2400,2500,2520,5380]],"door":[450,840,1200,960],"wcDoor":[3090,520,3260,1320],"rail":[2152,0,2188,1340],"top":2280,"front":920,"gap":700,"cw":840,"dep":400,"edge":1200,"dock":null,"hangs":[[1030,0,1490,160],[1520,0,1980,160]],"hook":[460,0,980,75],"cloth":null,"dry":[400,0,2170,840],"dir":"E","bay":[1320,840,2020,1340],"source":62,"name":"柜靠西，车靠帘"},"62B":{"id":"B","wet":[0,1020,1200,2170],"cab":[1320,900,2170,1350],"tub":null,"cart":[25,35,675,465],"park":[0,0,700,500],"ward":[30,2290,1130,2840],"bowl":[3485,120,3935,820],"wc":[3260,120,4160,1320],"sink":[3610,1460,4160,2960],"parts":[[0,900,450,1020],[1200,900,1320,1020],[1200,1020,1320,2170],[0,2170,1320,2290],[1320,1350,2190,1470],[2170,900,2190,1350]],"walls":[[3090,0,4160,120],[3090,1320,4160,1440],[3090,120,3260,520]],"room":[[1200,2290,1320,2380],[1200,2380,1420,2500],[2320,2380,2520,2500],[2400,2500,2520,5380]],"door":[450,900,1200,1020],"wcDoor":[3090,520,3260,1320],"rail":[2152,0,2188,900],"top":2290,"front":910,"gap":690,"cw":850,"dep":450,"edge":1200,"dock":null,"hangs":[[1100,0,1560,160],[1590,0,2050,160]],"hook":[750,0,1050,140],"cloth":null,"dry":[0,0,2170,900],"dir":"N","bay":[0,0,700,500],"source":62,"name":"柜靠浴门，车在里侧"},"62C":{"id":"C","wet":[0,960,1200,2160],"cab":[1320,840,2130,1340],"tub":null,"cart":[1455,875,2105,1305],"park":[1430,840,2130,1340],"ward":[30,2280,1130,2830],"bowl":[3485,120,3935,820],"wc":[3260,120,4160,1320],"sink":[3610,1460,4160,2960],"parts":[[0,840,450,960],[1200,840,1320,960],[1200,960,1320,2160],[0,2160,1320,2280],[1320,1340,2190,1460]],"walls":[[3090,0,4160,120],[3090,1320,4160,1440],[3090,120,3260,520]],"room":[[1200,2280,1320,2380],[1200,2380,1420,2500],[2320,2380,2520,2500],[2400,2500,2520,5380]],"door":[450,840,1200,960],"wcDoor":[3090,520,3260,1320],"rail":[2152,0,2188,1340],"top":2280,"front":920,"gap":700,"cw":810,"dep":500,"edge":1200,"dock":[1320,840,2130,1340],"hangs":[[280,0,740,160],[760,0,1220,160]],"hook":[0,290,75,810],"cloth":[0,20,260,280],"dry":[0,0,2170,840],"dir":"N","bay":[1430,840,2130,1340],"source":62,"name":"车停柜下"},"62D":{"id":"D","wet":[0,0,1230,1200],"cab":[1350,850,2130,1350],"tub":[0,1200,1230,1900],"cart":[1455,885,2105,1315],"park":[1430,850,2130,1350],"ward":[30,2020,1130,2570],"bowl":[3485,120,3935,820],"wc":[3260,120,4160,1320],"sink":[3610,1460,4160,2960],"parts":[[1230,0,1350,50],[1230,800,1350,1900],[0,1900,1350,2020],[1350,1350,2190,1470]],"walls":[[3090,0,4160,120],[3090,1320,4160,1440],[3090,120,3260,520]],"room":[[1230,2020,1350,2380],[1230,2380,1420,2500],[2320,2380,2520,2500],[2400,2500,2520,5380]],"door":[1230,50,1350,800],"wcDoor":[3090,520,3260,1320],"rail":[2152,0,2188,1350],"top":2020,"front":910,"gap":960,"cw":780,"dep":500,"edge":1230,"dock":[1350,850,2130,1350],"hangs":[[1370,0,1830,160]],"hook":[1850,0,2150,105],"cloth":null,"dry":[1350,0,2170,850],"dir":"N","bay":[1430,850,2130,1350],"source":62,"name":"保留泡缸"}}
window.alternatives63 = {"63D":{"id":"D","wet":[0,0,1230,1200],"cab":[1350,850,2130,1350],"cart":[1455,885,2105,1315],"park":[1430,850,2130,1350],"ward":[30,2020,1130,2570],"bowl":[3485,120,3935,820],"wc":[3260,120,4160,1320],"sink":[3610,1460,4160,2960],"parts":[[1230,0,1350,50],[1230,800,1350,1900],[0,1900,1350,2020],[1350,1350,2190,1470]],"walls":[[3090,0,4160,120],[3090,1320,4160,1440],[3090,120,3260,520]],"room":[[1230,2020,1350,2380],[1230,2380,1420,2500],[2320,2380,2520,2500],[2400,2500,2520,5380]],"door":[1230,50,1350,800],"wcDoor":[3090,520,3260,1320],"rail":[2152,0,2188,1350],"top":2020,"front":910,"gap":960,"cw":780,"dep":500,"edge":1230,"dock":[1350,850,2130,1350],"hangs":[[1370,0,1830,160]],"hook":[1850,0,2150,105],"cloth":null,"west":1420,"east":2320,"panels":[400,400,300],"dry":[1350,0,2170,850],"dir":"N","bay":[1430,850,2130,1350],"source":63,"name":"原 D","tub":[15,1200,1215,1900]},"63M":{"id":"M","wet":[0,0,1230,1200],"cab":[1350,990,2130,1450],"cart":[1455,1005,2105,1435],"park":[1430,990,2130,1450],"ward":[30,2020,1130,2570],"bowl":[3485,120,3935,820],"wc":[3260,120,4160,1320],"sink":[3610,1460,4160,2960],"parts":[[1230,0,1350,100],[1230,850,1350,1900],[0,1900,1350,2020],[1350,1450,2190,1570]],"walls":[[3090,0,4160,120],[3090,1320,4160,1440],[3090,120,3260,520]],"room":[[1230,2020,1350,2380],[1230,2380,1420,2500],[2320,2380,2520,2500],[2400,2500,2520,5380]],"door":[1230,100,1350,850],"wcDoor":[3090,520,3260,1320],"rail":[2152,0,2188,1450],"top":2020,"front":810,"gap":960,"cw":780,"dep":460,"edge":1230,"dock":[1350,990,2130,1450],"hangs":[[1630,0,2090,250]],"hook":null,"cloth":null,"west":1420,"east":2320,"panels":[400,400,300],"dry":[1350,0,2170,990],"dir":"N","bay":[1430,990,2130,1450],"source":63,"name":"门前 810 版","tub":[15,1200,1215,1900]},"63N":{"id":"N","wet":[0,0,1330,1200],"cab":[1450,990,2130,1450],"cart":[1465,1005,2115,1435],"park":[1450,990,2130,1450],"ward":[15,2020,1315,2570],"bowl":[3485,120,3935,820],"wc":[3260,120,4160,1320],"sink":[3610,1460,4160,2960],"parts":[[1330,0,1450,100],[1330,850,1450,1900],[0,1900,1450,2020],[1450,1450,2190,1570]],"walls":[[3090,0,4160,120],[3090,1320,4160,1440],[3090,120,3260,520]],"room":[[1330,2020,1450,2380],[1330,2380,1460,2500],[2360,2380,2520,2500],[2400,2500,2520,5380]],"door":[1330,100,1450,850],"wcDoor":[3090,520,3260,1320],"rail":[2152,0,2188,1450],"top":2020,"front":810,"gap":960,"cw":680,"dep":460,"edge":1330,"dock":[1450,990,2130,1450],"hangs":[[1630,0,2090,250]],"hook":null,"cloth":null,"west":1460,"east":2360,"panels":[325,325,325,325],"dry":[1450,0,2170,990],"dir":"N","bay":[1450,990,2130,1450],"source":63,"name":"双 1300","tub":[15,1200,1315,1900]}}
window.alternatives64 = {"64O":{"id":"O","wet":[0,700,1330,1900],"cab":[1450,0,2130,460],"cart":[1465,15,2115,445],"park":[1450,0,2130,460],"ward":[15,2020,1315,2570],"bowl":[3485,120,3935,820],"wc":[3260,120,4160,1320],"sink":[3610,1460,4160,2960],"parts":[[1330,0,1450,750],[1330,1500,1450,1900],[0,1900,1450,2020]],"walls":[[3090,0,4160,120],[3090,1320,4160,1440],[3090,120,3260,520]],"room":[[1330,2020,1450,2380],[1330,2380,1460,2500],[2360,2380,2520,2500],[2400,2500,2520,5380]],"door":[1330,750,1450,1500],"wcDoor":[3090,520,3260,1320],"rail":[2152,0,2188,1570],"top":2020,"front":1920,"gap":960,"cw":680,"dep":460,"edge":1330,"dock":[1450,0,2130,460],"hangs":[],"hook":null,"cloth":null,"west":1460,"east":2360,"panels":[325,325,325,325],"stack":[1450,1500,1560,1570],"dry":[1450,460,2170,1570],"dir":"S","bay":[1450,0,2130,460],"source":64,"name":"北柜开帘","tub":[15,0,1315,700]},"64C":{"id":"C","wet":[0,700,1330,1900],"cab":[1450,0,2130,460],"cart":[1465,15,2115,445],"park":[1450,0,2130,460],"ward":[15,2020,1315,2570],"bowl":[3485,120,3935,820],"wc":[3260,120,4160,1320],"sink":[3610,1460,4160,2960],"parts":[[1330,0,1450,750],[1330,1500,1450,1900],[0,1900,1450,2020]],"walls":[[3090,0,4160,120],[3090,1320,4160,1440],[3090,120,3260,520]],"room":[[1330,2020,1450,2380],[1330,2380,1460,2500],[2360,2380,2520,2500],[2400,2500,2520,5380]],"door":[1330,750,1450,1500],"wcDoor":[3090,520,3260,1320],"rail":[2152,0,2188,1570],"top":2020,"front":810,"gap":960,"cw":680,"dep":460,"edge":1330,"dock":[1450,0,2130,460],"hangs":[[1690,1350,2150,1550]],"hook":null,"cloth":null,"west":1460,"east":2360,"panels":[325,325,325,325],"stack":[1450,1500,1560,1570],"dry":[1450,460,2170,1570],"dir":"S","bay":[1450,0,2130,460],"source":64,"name":"北柜关帘","tub":[15,0,1315,700]}}
window.alternatives65 = Object.fromEntries(['纯帘','独立落地','单扇旋转','双扇折叠'].map((name,i)=>{
 const id='ABCD'[i]
 return ['65'+id,{...window.alternatives64['64O'],source:65,id,name,front:i?810:1920}]
}))
// 65S 仅用于旧专题与对照，不对其原始对象做原位修改。
window.alternatives65['65S'] = {
 ...window.alternatives65['65B'], id:'S', name:'南缸与落地挂架',
 wet:[0,0,1330,1200], tub:[15,1200,1315,1900],
 door:[1330,360,1450,1160], parts:[[1330,0,1450,360],[1330,1160,1450,1900],[0,1900,1450,2020]],
 dry:[1450,460,2170,1532], reserve:[1450,1160,2170,1532],
 rack:[1560,1200,2060,1500], screen:[1450,1532,2170,1570],
 feet:[[1506,1400,1554,1700],[2066,1400,2114,1700]]
}
// North passage dimensions use the same limits as the visible wall and curtain stack.
window.northPassage=Object.freeze({
  returnX:2190, curtainX:2170, stack:Object.freeze([2142,8,2198,150])
})
window.currentGeometry = function(options={}){
 const {tub=true,thin=false,legacy=false,alt=''}=options
 const original=window.alternatives65[alt]||window.alternatives64[alt]||window.alternatives63[alt]||window.alternatives62[alt]||window.alternatives61[alt]||window.alternatives60[alt]||window.alternatives59[alt]||window.alternatives58[alt]
 const d=options.bath==='single'&&alt==='65S'?window.homeTrials.wet(original,options):original
 if(d)return {id:alt,wet:d.wet[2]-d.wet[0],bottom:d.wet[3],bay:d.edge||(d.hand?1230:1200),base:d.top,x:d.edge?d.edge+120:d.hand?1350:1320,wardrobe:550,cabinet:d.cw,front:d.gap,alt:window.bathGain(d,window.diningWall(options))}
 const id=legacy?'第 56 轮后':!tub?'E1':thin?'A1':'A0'
 const wet=tub?1230:1150, bottom=tub?1900:legacy?1550:1830
 const bay=legacy&&tub?1230:1200, back=legacy||id==='A0'?120:30
 const base=bottom+120, x=wet+120, wardrobe=550, cabinet=2170-x
 return {id,wet,bottom,bay,base,x,wardrobe,cabinet,front:3530-base-wardrobe,back,pass:2380-1550-back}
}
// 主卧门位和入口衣柜在所有卫浴试排中一致。门洞与开门扫弧暂按 900，五金另核。
window.mainEntry=Object.freeze({
 west:2520, east:3574, north:7271-2988, south:7271-2988+120, oldSouth:5500,
 hinge:2579, span:900, leaf:40, firstPanel:380, filler:24, shortRun:1140, longRun:2800
})
// 主卧单套移动衣架。平面始终按挂衣后的外缘计算，两个位置共用一辆车。
window.mainValet=Object.freeze({
 wheelWidth:450,wheelDepth:350,height:1550,clothedWidth:520,clothedDepth:380,
 foot:2090,margin:60,cabinet:3574,panel:400,
 sites:Object.freeze({near:6000,far:7030})
})
window.positionValet=(site='near',opened=false)=>{
 const v=window.mainValet,x=v.foot+v.margin,y=v.sites[site]||v.sites.near
 const m=window.mainEntry
 const top=m.south+m.filler+m.shortRun+(site==='far'?4:1)*v.panel
 const right=x+v.clothedDepth,bottom=y+v.clothedWidth,leaf=v.cabinet-(opened?v.panel:0)
 return {x,y,right,bottom,top,leaf,remaining:leaf-right,midX:(x+right)/2,midY:(y+bottom)/2}
}
window.drawCurrentPlan = function(options={}){
 const {mini=false,room="all",tub=true,fold=false,route=false,detail=false,entryState='open',valetSite='near',valetView=false,valetOpen=false}=options
 // 全屋同尺对照可换入另一套客餐厨图层。其余房间继续共用本图坐标。
 const westPack=window.westFit(options)
 const study=options.eastStudy
 // 厨房 11 仅在无标注的对照底图替换北排、厨房与餐边柜。
 const branch=options.atlas && options.scheme==='B'
 const north=branch || (options.atlas && options.northTrial)
 const cold=window.coldLine(study ? "inside" : (options.cold??"inside"))
 const dw=window.diningWall(options,cold)
 const bar=window.drinkStation(cold,study?'long':options.bar,dw,options)
 const m=window.mainEntry, shut=entryState==='closed', take=entryState==='wardrobe'
 const rust='#b34824', tile=options.tileId||(detail?'entry-tile':valetView?'valet-tile':'tile')
 const scene=study?study.scene:valetView?'-158 3960 4440 5120':detail?'1450 2820 3700 3720':'-350 -2110 8610 11300'
 const desc=valetView?'主卧挂衣车停在床尾'+(valetSite==='far'?'靠窗端':'靠门端')+'，东侧衣柜'+(valetOpen?'开启一扇':'关闭'):detail?'主卧入口局部，上北下南，门位于两段衣柜北侧。'+(shut?'关门':take?'开门取衣':'开门'):'当前全屋平面示意，上北下南'
 const W="#273e36",paper="#fffcf3",teal="#577f78",wood="#bd8357",pale="#ebc59f",ink="#193c33",sand="#f0e2c9",aqua="#d3e8e3",line="#a97b50"
 let s='<svg viewBox="'+scene+'" xmlns="http://www.w3.org/2000/svg" role="'+(mini||detail||valetView?'img':'group')+'" aria-label="'+desc+'"><defs><pattern id="'+tile+'" width="650" height="650" patternUnits="userSpaceOnUse"><path d="M650 0H0V650" stroke="#ccbda2" stroke-width="9" opacity=".38" fill="none"/></pattern></defs>'
 const path=(d,c,w,fill="none",dash="")=>s+='<path d="'+d+'" fill="'+fill+'" stroke="'+c+'" stroke-width="'+w+'" stroke-linejoin="round" stroke-dasharray="'+dash+'"/>'
 const box=(x,y,w,h,f=W,r=0,c="none",z=10)=>s+='<rect x="'+x+'" y="'+y+'" width="'+w+'" height="'+h+'" rx="'+r+'" fill="'+f+'" stroke="'+c+'" stroke-width="'+z+'"/>'
 const oval=(x,y,r,f,c="none",z=12)=>s+='<circle cx="'+x+'" cy="'+y+'" r="'+r+'" fill="'+f+'" stroke="'+c+'" stroke-width="'+z+'"/>'
 const text=(x,y,t,size=220,c=ink,stroke=paper)=>{if(!mini&&!options.atlas)s+='<text x="'+x+'" y="'+y+'" font-size="'+size+'" dy=".35em" stroke="'+stroke+'" paint-order="stroke" stroke-width="46" stroke-linejoin="round" text-anchor="middle" fill="'+c+'" font-weight="650">'+t+'</text>'}
 const guestBed=()=>{
  // 南墙为翻转轴，展开后床垫长边东西向。床柜厚度只在收起时显示。
  if(fold){
   box(200,4930,2150,450,wood,25)
   path('M250 4980H2300M1275 4980V5340',line,15)
   return
  }
  box(200,3530,2150,1850,wood,32)
  box(275,3650,2000,1500,paper,42)
  box(287,3662,1433,1476,'#aec5b6',48)
  box(1430,3662,230,1476,'#8ba69a',12)
  for(let y of [3680,4450])box(1825,y,425,630,'#e8d9c7',56)
 }
 const masterBed=()=>{
  box(0,5870,2090,1810,wood,22)
  box(50,5875,2000,1800,paper,33)
  box(500,5880,1540,1790,pale,32)
  box(436,5925,120,1700,'#f8dabe',20)
  for(let j=0;j<2;j++)box(72,5943+j*903,385,770,'#e9dfce',68)
 }
 const robe=(x,y,w,h,k=3)=>{box(x,y,w,h,wood,14);for(let i=0;i<k;i++){let a=w>h;box(x+13+(a?i*w/k:0),y+13+(a?0:i*h/k),(a?w/k:w)-26,(a?h:h/k)-26,"#d6a477",6)}}
 const {alt,id,wet,bottom,bay,base,x,wardrobe,cabinet,back,pass}=window.currentGeometry(options)
 path("M0 0H2190V-1574H6638V0H7870V8443H4294V8391H0Z","none",0,"#f6eddb")
 box(0,2500,2400,2880,sand);box(0,5500,4174,2891,sand)
 box(m.west,m.south,4174-m.west,m.oldSouth-m.south,sand)
 box(2190,-1574,4448,1574,"#ece7d6");if(!north)box(4360,0,2198,cold.door,"#ece7d6");box(4294,7271,3576,1172,"#dbe4ce")
 box(0,0,dw.west,2380,"#e9ebe0");box(0,base,bay,2500-base,sand)
 path("M0 0H2190V-1574H6638V0H7870V8443H4294V8391H0Z","none",0,'url(#'+tile+')' )
 // 北侧洗烘、厨房和入户
 if(branch)window.schemeDrawings.kitchen({box,oval,path,layer:t=>{s+=t}},options)
 else if(north)s+=north
 else{
 for(const [l,w] of [[2190,650],[2840,650],[3490,800]])box(l,-1574,w,650,pale,9,line,9)
 for(const l of [2515,3165]){oval(l,-1250,218,paper,line);oval(l,-1250,153,'#a0bfb6')}
 if(study&&study.kitchen)s+=study.kitchen
 else{
 // 厨房 06，局部原点在 (4360,0)。无翻板试排，保留两侧隔断，灶中线距西边 1049。
 box(4360,-1574,2198,650,pale)
 box(4959,-1574,900,650,'#67786b')
 box(4979,-1504,860,460,W,26)
 for(const cx of [5140,5678])oval(cx,-1274,112,'#52635d',paper,13)
 box(5908,-924,650,600,'#edc387',0,line,9)
 box(5908,-324,650,750,teal,8);box(5983,-324,480,750,aqua,38)
 path('M6516 51H6400',W,21)
 box(5908,426,650,cold.bench,'#f8ddab',0,line,9)
 box(4360,-124,600,730,'#b78055');if(cold.west)box(4360,606,600,cold.west,pale,0,line,8)
 box(4360,cold.fridge,600,850,'#96aaa4',18)
 box(4360,cold.end,680,100,teal,6)
 path('M4360 -924V-124M5040 '+cold.door+'H5908V'+cold.end+'H6558V0',teal,23,'none','57 39')
 }
 }
 // 原墙朝家政的墙面在 −120。虚线仅作对照，65S 试排的独厕北墙从 0 起。
 path('M3090 -120H4360','#957050',10,'none','42 26')
 if(study)s+=study.entry
 else{
 // 全屋与厨房现行图采用第四版，旧专题保留原分段。
 const entry4=currentBuffet400||options.entry4
 path("M7700 0V140L7470 390V"+(branch?window.houseSchemes.layout.entryEnd:entry4?2075:2350)+"H7870V0Z",line,12,wood)
 path("M7700 0V140L7470 390V660H7870V0Z",line,8,pale)
 box(7670,185,80,390,wood,0,line,6)
 box(7715,12,130,106,wood,0,line,5)
 if(entry4)box(7470,1300,400,275,teal,0,line,8)
 else box(7470,1650,400,200,pale,0,line,8)
 box(7470,660,400,90,teal,0,line,8)
 box(7470,entry4?1575:1850,400,500,pale,0,line,8)
 if(branch)box(7470,2075,400,window.houseSchemes.layout.entryEnd-2075,'#ce996b',0,line,8)
 }
 // 卫浴与柜前
 if(alt){
  const rect=(z,c=W,r=0)=>box(z[0],z[1],z[2]-z[0],z[3]-z[1],c,r)
  const mid=(z,t,size=171,c=ink)=>text((z[0]+z[2])/2,(z[1]+z[3])/2,t,size,c)
  const {wet:water,cab,dry,bowl,sink,wc,tub:pool,rail,door,wcDoor}=alt
  rect(water,'#b5d9d2');rect(dry,(id==='64O'||id==='65A')?'#e1ebd7':id==='64C'?'#f3dce0':alt.source>=61?'#cde2ed':'#f5d3ad');if(alt.wetPart)rect(alt.wetPart,'#8cb4c0');rect(cab,wood,10);rect(wc,aqua)
  if(pool){
   rect(pool,teal,63)
   box(pool[0]+55,pool[1]+55,pool[2]-pool[0]-110,pool[3]-pool[1]-110,'#e7f4ee',89)
  }
  if(alt.source===62||alt.source>=63){
   if(id==='62B')rect([0,500,700,900],'#cde2ed')
   if(alt.hook)rect(alt.hook,'#315f84',9)
   if(alt.cloth)rect(alt.cloth,paper,7)
   for(const z of alt.hangs)box(z[0],z[1],z[2]-z[0],z[3]-z[1],'#e6cfe3',15,'#72426f',8)
   if(alt.single){
     s+='<g data-key="single-shower">'
     box(539,1616,252,44,teal,10)
     path('M665 1630V1495',ink,19)
     oval(665,1480,85,paper,teal,14)
     const p=alt.entry
     if(!p.pocket){
       // 两片等宽折扇向内收在南侧。图示为全开位置，不代替开门轨迹。
       const leaf=p.opening/2
       box(1330-leaf,p.end,leaf,p.fold,'#bc8a55',7)
       box(1330,p.end,120,p.fold,'#a36239',9)
       for(const dy of [28,70])path('M'+(1343-leaf)+' '+(p.end+dy)+'H1330',paper,8)
       path('M1330 '+p.end+'l60 90 60 -90',paper,10)
     }
     s+='</g>'
   }else for(const p of [.24,.76])oval(pool?115:water[2]*p,pool?water[1]+(water[3]-water[1])*p:water[3]-106,69,paper,teal,18)
  }else if(alt.source===61){
   const [towel,shelf,clothes]={"D2":[[0,1350,75,1870],[0,1880,150,2140],[[280,2000,740,2160],[760,2000,1220,2160]]],"C":[[0,290,75,810],[0,20,150,280],[[280,0,740,160],[760,0,1220,160]]],"E1":[[715,0,1235,70],[1320,900,1520,1050],[[1250,0,1490,160]]],"A":[[1490,0,2010,75],[1430,850,1810,970],[[1830,710,2070,850]]],"D1":[[0,1350,75,1870],[0,1880,150,2140],[[280,2000,740,2160],[760,2000,1220,2160]]],"E2":[[715,0,1235,70],[1320,900,1640,1050],[[1300,0,1540,160]]],"B":[[1490,0,2010,75],[1350,850,1720,1000],[[1830,710,2070,850]]]}[alt.id]
   rect(towel,'#315f84',9)
   box(shelf[0],shelf[1],shelf[2]-shelf[0],shelf[3]-shelf[1],paper,8,'#315f84',9)
   for(const z of clothes)box(z[0],z[1],z[2]-z[0],z[3]-z[1],'#e6cfe3',15,'#72426f',8)
   for(const p of [.235,.765])oval(pool?129:water[2]*p,pool?water[3]*p:id.startsWith('61D')?120:water[3]-120,69,paper,teal,18)
  }else if(alt.hand){
   for(const p of [.22,.78]){
    const left=alt.dir!=='E'
    oval(left?145:water[0]+(water[2]-water[0])*p,left?water[1]+(water[3]-water[1])*p:water[1]+145,69,paper,teal,18)
   }
  }else for(const p of [.23,.77])oval(water[0]+(water[2]-water[0])*p,(id==='B'||(alt.cart&&id!=='59D'))?water[3]-150:water[1]+150,73,paper,teal,18)
  rect(bowl,'#486f69',180)
  box(bowl[0]+55,bowl[1]+55,bowl[2]-bowl[0]-110,bowl[3]-bowl[1]-110,aqua,125)
  if(alt.ledge)rect(alt.ledge,'#cc9650')
  if(!branch){
   rect(sink,teal,18)
   box(sink[0]+39,sink[1]+39,sink[2]-sink[0]-78,sink[3]-sink[1]-78,aqua,28)
   for(const j of (dw.bath?[425,1175]:[375,1125]))oval(id==='C'?j:4080,id==='C'?1080:sink[1]+j,32,wood)
  }
  for(const z of [...alt.parts,...alt.walls,...alt.room,...dw.parts])rect(z)
  if(alt.source===65){
   if(alt.single){
    s+=window.homeTrials.privacyArt(alt.entry)
    if(alt.entry.pocket){
     s+='<g data-key="bath-pocket">'
     box(1347,0,86,alt.entry.doorNorth,'#e9f0e9')
     box(1361,0,58,840,'#80bbb8',4,'#20576b',7)
     path('M1390 600V275m-21 42 21-42 21 42','#20576b',11)
     s+='</g>'
    }
   }
   else path('M'+window.northPassage.curtainX+' 0V1570'+(id==='65A'?'H1450':''),'#9d3c5a',13,'none','27 46')
   if(branch)window.schemeDrawings.basin({box,oval,path})
   else path('M4145 1460V2760','#325c81',23)
   if(id==='65A')rect(alt.stack,'#9d3c5a',6)
   else if(!alt.single){
    rect(window.northPassage.stack,'#9d3c5a',6)
    if(id==='65B')for(const x of [1530,2090])rect([x-24,1350,x+24,1650],'#895833')
    if(alt.screen&&alt.feet){
      for(const foot of alt.feet)rect(foot,'#895833')
      rect(alt.screen,'#6b3518')
      if(alt.rack){
      rect(alt.rack,'#fae2bd',12)
      for(const [y,c] of [[alt.rack[1]+90,'#af5833'],[alt.rack[1]+210,'#396881']]){
        box(1580,y-48,460,96,c,24)
        path('M1595 '+y+'l215 -20 215 20','#fff6e6',10)
      }
      path('M1810 '+(alt.rack[1]+30)+'v240','#60482c',15)
      }
    }else rect([1455,1532,2165,1568],'#6b3518')
    if(id==='65D')oval(1810,1550,30,'#e2a264',ink,8)
    if(id!=='65B'&&!alt.rack&&!alt.single)oval(1460,1550,30,'#e2a264',ink,8)
   }
  }else if(alt.source===64){
   path('M2170 0V1570H1450','#9d3c5a',id==='64O'?13:36,'none',id==='64O'?'27 46':'')
   if(id==='64O')rect(alt.stack,'#9d3c5a',6)
   path('M4145 1460V2760','#325c81',23)
  }
  for(const z of (alt.source>=64?[door,wcDoor]:[door,wcDoor,rail])){
   let a=(z[0]+z[2])/2,b=(z[1]+z[3])/2
   path(z[2]-z[0]>z[3]-z[1]?'M'+z[0]+' '+b+'H'+z[2]:'M'+a+' '+z[1]+'V'+(z===door&&alt.single?z[3]-alt.entry.fold:z[3]),z===rail?'#994565':teal,23,'none','45 27')
  }
  mid(water,alt.single?'单淋浴':'双淋浴',192);if(pool)mid(pool,alt.source>=63?'缸 '+(pool[2]-pool[0]):'缸',alt.source>=63?174:210)
  if(id!=='64O'&&id!=='65A')mid(alt.rack?[1450,460,2170,1160]:dry,'更衣');if(alt.source===62||alt.source>=63)mid(cab,alt.dock?'柜车':'柜',149);else if(alt.source===61)mid(cab,alt.dock?'柜车':'干柜',143);else if(!alt.flat&&!alt.hand)mid(cab,alt.cart&&alt.dir==='E'?'柜':'生活柜',162);mid(sink,'盆',190)
  if(alt.single&&alt.cart){
   const [x,y,r,b]=alt.cart
   s+='<g data-key="laundry-cart">'
   rect(alt.cart,'#526963',30)
   box(x+20,y+22,565,b-y-44,'#ebefdf',23)
   box(x+46,y+48,513,b-y-96,'#cedbd2',19,'#719084',7)
   path('M'+(r-39)+' '+(y+42)+'v346','#c8894c',35)
   s+='</g>'
  }else if(alt.cart&&!alt.dock){
   const [x1,y1,x2,y2]=alt.cart
   if(alt.hand||alt.source===62)rect(alt.bay,'#f7cf81',12)
   rect(alt.cart,'#ffda6b',20);mid(alt.cart,'车',160)
   path((alt.flat||alt.hand==='S')?'M'+(x1+20)+' '+(y2-12)+'H'+(x2-20):'M'+(x2-12)+' '+(y1+25)+'V'+(y2-25),'#ba4825',39)
   path('M1420 2380V1480H2320V2380',teal,14,'none','24 20')
  }
  if(!options.atlas&&alt.source>=64){
   const a=2380-alt.front/2
   path('M1910 2380V'+(a+110)+'M1910 '+(a-110)+'V'+(2380-alt.front),teal,12)
   text(1910,a,''+alt.front,160,teal)
  }else if(!options.atlas&&alt.source>=63){
   path('M'+alt.west+' 2380v-'+alt.front+'h900v'+alt.front,teal,14,'none','24 20')
   text(alt.west+450,2380-alt.front/2,''+alt.front,151,teal)
  }else if(!options.atlas&&alt.dock)path('M1420 2380V1480H2320V2380',teal,14,'none','24 20')
  if(id==='C')text(954,440,'厕',174)
  else text(3700,1060,'独厕',209)
  text(560,alt.ward[3]+alt.gap/2,''+alt.gap,185,'#88391e')
 }else{
 box(0,0,wet,bottom,'#b5d9d2');box(x,0,2170-x,850,"#f5d3ad")
 for(const j of [300,tub?900:1160]){box(0,j-13,150,26,teal);oval(178,j,75,paper,teal)}
 if(tub){box(0,1200,wet,700,teal,65);box(68,1268,wet-136,564,'#e7f4ee',90)}
 if(id==='E1')box(0,1480,1150,350,teal,13)
 box(x,850,cabinet,700,wood,17);box(2170,850,20,700);box(3260,120,900,1200,aqua)
 box(3485,120,450,700,"#486f69",191);box(3520,158,380,623,aqua,141);box(3485,120,450,164,teal,17)
 box(3610,1460,550,1500,teal,24);box(3650,1500,330,1420,aqua,112)
 for(const y of [1835,2585])box(3910,y-25,154,50,wood)
 path("M4142 1460V2760","#64d3ca",27)
 path("M2170 0V850","#994565",26,"none","55 29")
 path("M"+(wet+60)+" 50V800M3175 520V1320",teal,24,"none","50 32")
 ;[[wet,0,120,50],[wet,800,120,bottom-800],[0,bottom,Math.max(bay+120,x),120],[x,1550,2190-x,back],[bay,base,120,2380-base],[bay,2380,1420-bay,120],[2320,2380,200,120],[2400,2500,120,2880],[3090,0,1070,120],[3090,120,170,400],[3090,1320,1070,120],[4160,0,200,2980],[3760,2980,600,200]].forEach(z=>box(...z))
 }
 // 两卧与门洞
 if(alt?.source>=63){
  const {ward,panels,west,east}=alt
  if(!(alt.single&&options.desks&&options.ward==='step')){
  box(ward[0],ward[1],ward[2]-ward[0],ward[3]-ward[1],wood,14)
  let at=ward[0]
  for(const w of panels){box(at+13,ward[1]+13,w-26,524,"#d6a477",6);at+=w}
  }
  text((ward[2]+ward[0])/2,ward[1]+275,'衣柜 '+(ward[2]-ward[0]),169,ink)
  guestBed()
  path('M'+west+' 2500A900 900 0 0 0 '+east+' 3400',line,19,'none','44 33')
  box(east-20,2500,40,900,wood)
 }else{
  robe(30,base,1100,wardrobe);guestBed()
  path('M1420 2500A900 900 0 0 0 2320 3400',line,19,'none','44 33')
  box(2300,2500,40,900,wood)
 }
 // 原门洞处取消两段返墙，横隔墙止于次卧的东墙外侧。
 box(0,5380,m.west,120)
 box(4174,m.south,120,8391-m.south)
 box(m.west,m.north,m.hinge-m.west,m.south-m.north)
 box(m.hinge+m.span,m.north,4294-m.hinge-m.span,m.south-m.north)
 // 关门、开门和取衣共用同一组墙与柜子。灰色只表示已取消的旧门线。
 // 沿原墙连续排柜。3988 = 24 + 1140 + 2800 + 24，完成面与收口待核。
 const shortStart=m.south+m.filler
 robe(m.east,shortStart,600,m.shortRun);robe(m.east,shortStart+m.shortRun,600,m.longRun,7)
 const {hinge:h,south:y,span:w,leaf}=m
 const doorColor=(detail||room==='main')?rust:'#b15b35'
 if(!shut){
  if(!take)path('M'+(h+w)+' '+y+'A'+w+' '+w+' 0 0 1 '+h+' '+(y+w),doorColor,detail?13:19,'none',detail?'32 24':'44 33')
  box(h-leaf/2,y,leaf,w,doorColor,4)
 }else box(h,y-leaf,w,leaf,doorColor,4)
 oval(h,y,detail?30:25,doorColor,paper,8)
 if(take){
  const cx=m.east,cy=m.south+m.filler+m.firstPanel,r=m.firstPanel
  path('M'+cx+' '+(cy-r)+' A'+r+' '+r+' 0 0 0 '+(cx-r)+' '+cy,teal,12,'none','23 16')
  box(cx-r,cy-10,r,20,teal);oval(cx,cy,21,teal)
 }
 masterBed();box(0,7696,420,680,wood,24);oval(668,8050,166,"#cd7146")
 path('M1264 8391L1487 8930H2688L2911 8391',W,75,"#eadac2")
 if(study)s+=study.furniture
 else{
 // 餐桌定位，琴和沙发沿东墙，电视在西墙
 if(!north&&!bar.clear)box(bar.back,bar.top,bar.depth,bar.length,wood,9)
 if(bar.short){
  box(bar.back+30,1705,400,350,'#42524a',18)
  box(bar.back+340,1730,60,300,'#81918a',10)
  box(bar.back+30,2305,350,250,'#f1e6cc',18,line)
 }
 const couch=window.sofaFit(options)
 if(!study){
   s+='<g data-key="rug"><title>地毯试铺 1600 × 2400</title>'
   box(5570,couch.top,1600,2400,'#d5b493',23,'#ae8660',9)
   box(5620,couch.top+50,1500,2300,'#efe0c6',15,'#fbf3df',13)
   box(5660,couch.top+90,1420,2220,'#ead9be',9,'#b9946b',6)
   for(let k=0;k<28;k++)path('M'+(5600+k*56)+' '+couch.top+'v-22m0 2422v22','#bd986b',9)
   s+='</g>'
   if(!branch&&!options.omitSide){
   s+='<g data-key="tea-side"><title>圆边几 · 试摆 Ø350</title>'
   oval(7330,couch.sideY,175,'#914428','#763b27',8)
   oval(7330,couch.sideY,152,'#c9673a','#efa676',8)
   oval(7370,couch.sideY-30,48,'#ffefd9','#84482d',5)
   oval(7370,couch.sideY-30,34,'#633924')
   s+='</g>'
   }
 }
 const tea=window.teaFit(options)
 if(tea&&!study){
   const [x,y]=tea
   s+='<g data-key="tea-cart"><title>移动茶几 700 × 400，高 750</title>'
   box(x,y,700,400,'#aa7043',45,'#76472d',10)
   box(x+24,y+24,652,352,'#dbac75',34)
   oval(x+146,y+201,79,'#526a5c','#f7ebd0',10)
   for(const u of [500,609])oval(x+u,y+200,39,'#fff8de','#965e36',6)
   s+='</g>'
 }
 const meal=window.mealFit(options),piano=window.pianoFit(options)
 if(branch && ['dining','entry'].includes(options.room) && options.dims!==false){
  const x=meal.fridge[2],radius=meal.leaf,tip=x+radius
  for(const [name,hinge,sense] of [['north',meal.fridge[1],0],['south',meal.fridge[3],1]]){
    s+='<g data-sweep="'+name+'">'
    path('M'+x+' '+(meal.fridge[1]+radius)+'A'+radius+' '+radius+' 0 0 '+sense+' '+tip+' '+hinge+'H'+x+'Z','#a64729',11,'#e59a592e','30 17')
    path('M'+x+' '+hinge+'H'+tip,'#a64729',17)
    s+='</g>'
  }
  if(options.room==='dining'){
    path('M5450 '+meal.end+'h110M5508 '+meal.end+'V'+meal.north+'M5450 '+meal.north+'h110','#116958',11)
  }
 }
 if(options.room==='dining'&&piano.lane&&!options.paired){
  const d='M'+piano.lane.map(a=>a.join(' ')).join('L')
  s+='<g data-key="walk-strip" fill="none" stroke-linejoin="round" stroke="#328479"><path d="'+d+'" stroke-width="600" opacity=".16"/><path d="'+d+'" stroke-width="13" stroke-dasharray="45 26"/></g>'
  const [x,y]=piano.lane.at(-4)
  path('M'+(x-59)+' '+(y-132)+'l59 132 99 -100',teal,30)
 }
 s+='<g data-key="dinner">'
 // 空椅在桌板下方绘制。虚线表示收进桌下的部分。
 if(meal.fixed&&!meal.dining){
  for(const [i,[l,t,r,b]] of meal.seats.entries()){
    const up=i<2
    s+='<g class="'+(up?'west-seat':'east-seat')+'" data-empty-chair="'+i+'">'
    box(l,t,500,450,pale,45,line)
    box(up?l+13:r-79,t+17,66,416,'#8f593c',30)
    s+='</g>'
  }
 }
 // Two side leaves share the 600 mm radius of the central panel.
 if(meal.fixed){
  s+='<g data-length="'+meal.length+'" transform="translate('+meal.x+' '+meal.y+')">'
  box(-400,-meal.r,800,meal.length,'#e6bb8c',50,wood,14)
  if(meal.extended){
   box(-390,window.liveDiningB?405:-790,780,385,'#b5d4c5',42)
   path(window.liveDiningB?'M-400 400H400':'M-400 -400H400','#376c67',12,'none','26 16')
  }
  s+='</g>'
 }else{const q=Math.sqrt(600**2-450**2)
 if(!meal.folded)oval(meal.x,meal.y,meal.r,wood)
 s+='<g transform="translate('+meal.x+' '+meal.y+')"><g transform="rotate(0)"><path d="M-450 '+(-q)+' A600 600 0 0 1 450 '+(-q)+' V'+q+' A600 600 0 0 1 -450 '+q+'Z" fill="#e6bb8c" stroke="'+wood+'" stroke-width="14"/>'
 for(const dir of [-1,1]){
   s+='<g transform="scale('+dir+' 1) translate(450 0)"><g class="table-leaf" transform="scale('+(meal.folded?0:1)+' 1)"><path d="M0 '+(-q)+' A600 600 0 0 1 0 '+q+'Z" fill="#e6bb8c" stroke="'+wood+'" stroke-width="14"/></g></g>'
 }
 s+='</g></g>'
 }
 if(branch && options.dims!==false && ['dining','entry'].includes(options.room)){
   if(meal.doorGap<0){
     const x=meal.fridge[2],h=meal.fridge[1],r=meal.leaf,dy=Math.min(meal.overlap,Math.sqrt(r**2-(meal.west-x)**2))
     path('M'+meal.west+' '+h+'H'+(x+r)+'A'+r+' '+r+' 0 0 1 '+(x+Math.sqrt(Math.max(0,r*r-dy*dy)))+' '+(h+dy)+'H'+meal.west+'Z','#b74221',9,'#e36848ad')
   }
   if(meal.chair<0)box(meal.west,meal.north,5708.5-meal.west,-meal.chair,'#b74221')
 }
 if(meal.fixed&&!meal.dining){
   for(const [i,[l,t,r,b]] of meal.seats.entries()){
    const edge=i<2?meal.west:meal.east,inner=i<2?r:l
    path('M'+edge+' '+t+'H'+inner+'V'+b+'H'+edge,'#865633',8,'none','24 19')
   }
 }
 if(!meal.fixed||meal.dining){
 const diners=meal.seats.map(([l,t,r,b],i)=>{
   if(meal.fixed)return [i<2?r:l,(t+b)/2,i<2?90:-90,i<2?'#376c67':'#96523b']
   if(i===1)return [(l+r)/2,t,0,'#96523b']
   return i<2?[r,(t+b)/2,90,'#376c67']:[l,(t+b)/2,-90,'#96523b']
 })
 for(const [x,y,a,c] of diners){
  s+='<g class="'+(a===90?'west-seat':a===-90?'east-seat':a===180?'north-seat':'south-seat')+'"><g transform="translate('+x+' '+y+') rotate('+a+')">'
  if(meal.fixed)box(-225,0,450,500,pale,45,line)
  else box(-220,5,440,490,pale,70,line)
  box(-208,421,416,66,'#8f593c',30)
  if(meal.fixed)s+='<g data-diner="seated">'
  oval(0,-167,99,paper,line,8);oval(0,-167,70,'#f2e7d1')
  path('M-142 265Q-213 195 -162 36M142 265Q213 195 162 36',c,63)
  for(const dx of [-161,161])oval(dx,23,31,'#eab78a')
  box(-175,126,350,260,c,117)
  oval(0,242,114,'#ffefd9');oval(0,242,99,'#34423c')
  if(meal.fixed)s+='</g>'
  s+='</g></g>'
 }
 }
 s+='</g>'
 box(piano.left,piano.north,piano.bench,piano.span,'#835c44',35)
 if(branch&&options.room==='dining'&&piano.toBench<0){
   // 凳子按矩形外廓，冲突只涂凳角与圆弧的真实交集。
   const l=piano.left,t=piano.north
   const edgeX=meal.x+Math.sqrt(meal.r**2-(t-meal.y)**2)
   const edgeY=meal.y+Math.sqrt(meal.r**2-(l-meal.x)**2)
   s+='<g data-key="bench-hit"><title>琴凳起身位置压入桌沿约 '+(-piano.toBench)+'</title>'
   path('M'+l+' '+t+'H'+edgeX+'A600 600 0 0 1 '+l+' '+edgeY+'Z','#8d3015',10,'#fe9066')
   s+='</g>'
 }
 box(piano.front,piano.top,piano.depth,piano.length,'#654335',27)
 const ivory=piano.front+30
 box(ivory,piano.top+130,185,1290,paper,12)
 for(let i=0;i<42;i++){box(ivory,piano.top+140+i*30,185,5,W);if([1,2,4,5,6].includes(i%7))box(ivory+80,piano.top+133+i*30,105,14,W)}
 box(couch.front,couch.top,couch.depth,couch.width,"#343b36",119)
 const pitch=(couch.width-220)/couch.seats
 for(let i=0;i<couch.seats;i++)box(couch.front+40,couch.top+123+i*pitch,734,pitch-26,'#555b52',97)
 const q=westPack
 s+='<g data-key="tv-cart" transform="translate(0 '+(-q.shift)+')">'
 box(4324,4303,535,1720,'#bbad9280',30);box(4721,4321,115,1684,W,20)
 for(const y of [4523,5803])box(4352,y,462,73,'#6c756c',21)
 s+='</g>'
 }
 if(options.atlas&&options.desks&&!study){
   const layer=name=>{s+=name?'<g data-desk="'+name+'">':'</g>'}
   window.homeTrials.drawWork(options,{box,oval,path,layer})
 }
 if(!study && options.room==='hall'){
   const track='M'+westPack.turn.map(p=>p.join(' ')).join('L')
   s+='<g data-key="hall-turn" fill="none" stroke-linejoin="round" stroke="#1f7c6e"><path d="'+track+'" stroke-width="700" opacity=".15"/><path d="'+track+'" stroke-width="14" stroke-dasharray="38 26"/></g>'
   path('M5150 4320L5320 4400L5420 4240',teal,26)
 }
 const rolled=study&&study.rolled
 if(study){
  s+='<g data-key="chest" transform="'+(rolled?'translate(7240 7000) rotate(-90)':'translate(4324 6073)')+'"><title>早期短斗柜 500 × 400</title>'
  box(0,0,400,500,'#c28857',14,'#875a39',9)
  box(20,20,338,460,'#dca571',10)
  path('M362 14V486M381 166V334','#7c5234',12)
  s+='</g>'
 }else{
  const q=westPack
  s+='<g data-key="curtain-strip"><title>窗帘试留 '+q.curtain+'</title>'
  box(4294,q.line,3576,q.curtain,'#d8c0a980')
  path('M4294 '+q.line+'H7870','#967b5a',11,'none','50 24')
  s+='</g><g data-key="chest"><title>一列两只叠放。组合最大外廓 '+q.size+'</title>'
  for(const [i,count] of q.stacks.entries()){
    const y=q.bottom-(i+1)*q.w
    s+='<g data-stack="'+count+'"><title>'+'两只叠放'+' · 高 '+(count*q.h)+'</title>'
    box(q.left,y,q.d,q.w,'#72432c',7)
    box(q.left+12,y+12,q.d-49,q.w-24,'#ad704c',5)
    path('M'+(q.right-18)+' '+(y+26)+'v508','#d0a77d',10)
    s+='</g>'
  }
  if(q.ornament){
    const [x,y,x2,y2]=q.ornament
    box(x,y,x2-x,y2-y,'#cd945a',43,'#895232',9)
    oval((x+x2)/2,(y+y2)/2,64,'#885438','#f4d1a5',8)
  }
  if(q.spare<0)box(q.left,q.line,q.d,-q.spare,'#cb4927aa')
  s+='</g>'
 }
 if(study){
 s+='<g data-key="plant" transform="translate(4554 6823)"><title>原绿植冠幅 400</title>'
 oval(0,0,200,'#dae3c6','#90a47e',6)
 oval(0,0,130,'#cc8155','#a35f39',8);oval(0,0,114,'#684634')
 for(let i=0;i<8;i++){
  s+='<g transform="rotate('+i*45+')">'
  path('M0 0Q-99 -93 0 -198Q94 -78 0 0Z','#385f44',5,['#618854','#397553','#86a363'][i%3])
  path('M0 0V-161','#bfd5a6',4)
  s+='</g>'
 }
 s+='</g>'
 }
 // 墙线、窗、阳台，入户门外开
 // 外墙落在完成面以外，窗、门和家具不相互覆盖。外框厚度仅作图示。
 for(const a of [[-126,-120,window.northPassage.returnX+126,120],[-126,0,126,3166],[-126,4630,126,3881],[2010,-1754,180,864],[2010,-203,180,203],[2190,-1754,4448,180],[6558,-1574,80,1574],[6638,-170,212,170],[7700,-170,305,170],[7870,0,135,7271],[-126,8391,1390,120],[2911,8391,1383,120]])box(...a)
 path('M6850 0A850 850 0 0 1 7700 -850',line,19,'none','40 36');path("M7700 0V-850",wood,46)
 path("M-62 3166V4630M4294 7271H7870M2100 -890V-203",teal,46)
 path("M-105 3166V4630M4294 7335H7870M2050 -890V-203M2150 -890V-203",teal,15)
 path("M4210 8391V8443H7934V7271",teal,38)
 path("M4280 8375H7860V7271",teal,13)
 // 虚线外框包括肩袖和轮脚，窄实框为轮座。只有主卧局部放大时才试开床尾柜。
 const v=window.mainValet,park=window.positionValet(valetSite,valetOpen&&!detail)
 const plum='#803951',chan='#12665b'
 const rack=()=>{
  const {x,y,midX:u,midY:b}=park
  s+='<g data-valet="'+valetSite+'" aria-label="中古移动衣架，含衣物 520 × 380">'
  box(x,y,v.clothedDepth,v.clothedWidth,'#f7dde3',36,plum,valetView?12:17)
  const left=u-v.wheelDepth/2,top=b-v.wheelWidth/2
  box(left,top,v.wheelDepth,v.wheelWidth,'#f2cdba',23,'#ae7255',10)
  for(const i of [-1,1]){
   for(const j of [-1,1])box(u-19+132*i,b-33+182*j,38,66,W,13)
   path('M'+(u+88*i)+' '+(b-164)+'v328','#925434',17)
  }
  path('M'+u+' '+(b-250)+'v500',plum,38)
  for(const a of [-228,228])oval(u,b+a,26,'#eeb86a',plum,8)
  s+='</g>'
 }
 if(!detail)rack()
 if(valetOpen&&!detail){
  const {top,leaf}=park
  path('M3574 '+top+'A400 400 0 0 0 '+leaf+' '+(top+400),rust,11,'#cf712b1c','25 19')
  box(leaf,top+390,400,20,rust,4)
  oval(3574,top+400,20,rust)
 }
 if(valetView){
  const {x,y,midX:u,midY:b,leaf,top,remaining,right}=park
  const txt=(a,b,t,z=148,c=ink,bg=paper)=>{s+='<text x="'+a+'" y="'+b+'" dy=".34em" fill="'+c+'" font-size="'+z+'" font-weight="630" stroke="'+bg+'" paint-order="stroke" stroke-width="30" stroke-linejoin="round" text-anchor="middle">'+t+'</text>'}
  const dim=(a,b,y,t,z=136)=>{path('M'+a+' '+y+'H'+b+'m0 -34v68M'+a+' '+(y-34)+'v68',ink,10);txt((a+b)/2,y,t,z)}
  // 左上角是独立立面小样，不表示次卧里另放一辆车。
  box(-158,3960,2578,1420,'#fffaf0',35)
  path('M-30 5200H960','#dbd2bd',12)
  for(const u of [240,636]){
   oval(u,5149,48,W)
   oval(u,5149,21,pale)
  }
  box(155,5052,580,53,'#744629',20)
  path('M222 5050V4270H650V5050','#945338',32)
  path('M438 4193q-16 -65 32 -58q40 9 0 53v38','#98743f',15)
  path('M207 4318L374 4248H501L686 4318L755 4720L647 4745L599 4521L631 4839H258L274 4511L229 4740L123 4714Z','#275d53',10,'#548476')
  path('M374 4248L444 4426L504 4248Z',W,5,'#fff9ee')
  path('M371 4255L330 4330L388 4364L440 4440L520 4357L560 4328L503 4257M441 4440V4829','#d6e3ce',12)
  for(const y of [4480,4550,4620])oval(461,y,10,paper)
  path('M204 4703H683','#aa663d',26)
  box(289,4696,326,290,'#985535',19)
  path('M450 4717V4967M304 4961H597',pale,10)
  txt(1610,4188,'单套穿搭 · 示意',139,plum)
  txt(1610,4464,'车高约 1550',171)
  txt(1610,4728,'底座 450 × 350',148)
  txt(1610,5000,'衣肩朝南北',138,chan)
  const routeLine='M3029 4410V5400L2850 5820V7700Q2850 8035 2515 8035H1200'
  path(routeLine,chan,27,'none','62 39')
  path('M1300 7978L1200 8035L1300 8092',chan,26)
  txt(3120,4130,'门 900',130,rust)
  txt(3840,4780,'入口柜',138)
  txt(3840,4995,'1140',132)
  dim(2520,3574,5310,'1054')
  txt(1070,6680,'主卧',202)
  txt(1070,6925,'床宽 1800',144)
  txt(550,7845,'梳妆',119)
  txt(2050,8610,'真飘窗',157)
  const cabTitleY=valetSite==='far'?6150:7500
  txt(3872,cabTitleY,'东墙柜',147)
  txt(3872,cabTitleY+194,'2800',133)
  txt(1050,5685,'北侧床边 370',135,rust)
  txt(1510,7895,'南侧 711',130,chan)
  if(valetOpen)txt(3875,top+217,'开 400',132,rust)
  txt(u,b,'衣架',137,plum,'#f9e5da')
  dim(right,leaf,valetOpen?top+435:b,String(remaining),149)
  if(valetOpen)path('M3174 '+(top+400)+'v82',rust,10)
  txt(1500,b,'挂衣后',124,plum)
  txt(1500,b+155,'520 × 380',132,plum)
  path('M1850 '+(b+59)+'H2145',plum,10)
  return s+'</svg>'
 }
 if(detail){
  const tag=(x,y,t,z=132,c=ink,bg=paper)=>{s+='<text x="'+x+'" y="'+y+'" dy=".35em" text-anchor="middle" font-size="'+z+'" font-weight="650" fill="'+c+'" stroke="'+bg+'" stroke-width="23" paint-order="stroke" stroke-linejoin="round">'+t+'</text>'}
  const dim=(l,r,y,v,col=ink)=>{
   path('M'+l+' '+(y-44)+'v88m0 -44H'+r+'m0 -44v88',col,10)
   tag((l+r)/2,y,v,132,col)
  }
  tag(4050,3075,'L 柱',126,paper,W)
  tag(1840,3110,'次卧',145)
  tag(1870,3950,fold?'已收床':'侧翻床',124)
  tag(2940,3230,'↑ 去次卧',131)
  path('M5035 3660H3190Q3035 3660 3035 3815M2975 3750L3035 3815L3095 3750',teal,19)
  tag(4585,3440,'客厅来向',137)
  path('M3750 3180H3620M3685 3180V4283M3620 4283H3750',ink,10)
  tag(3685,3560,'1103',120)
  dim(h,h+w,4000,'门洞 900',rust)
  tag(3869,4660,'入口柜',128)
  tag(3869,4890,'1140',152)
  tag(3869,5085,'× 600',120)
  tag(3874,5905,'东墙柜',126)
  tag(3874,6125,'2800',150)
  tag(3874,6305,'× 600',120)
  tag(4568,5230,'电视',120)
  tag(4568,5390,'车',120)
  if(take){
   tag(2960,4520,'取衣',118,teal)
   dim(h+leaf/2,m.east-m.firstPanel,4750,'595',teal)
  }else{
   tag(3020,4740,shut?'门已关闭':'向内开',138,rust)
  }
  dim(m.west,m.east,5310,'1054')
  path('M2520 5450H3574','#91765d',9,'none','34 26')
  tag(3050,5584,'旧门位已取消',111,'#76573d')
  tag(2850,6178,'主卧',194)
  tag(1750,6245,'床尾',125)
  // 立面和家具为示意，数值均按本图坐标计算。
  return s+'</svg>'
 }
 if(!mini){
  const areas={
   entry:'M6650 0H7870V2380H6650Z',
   kitchen:'M2190 -1574H6638V0H6558V'+cold.door+'H4360V0H2190Z',
   living:'M4360 '+cold.door+'H6620V2380H7870V7271H4294V3180H4360Z',
   wash:'M0 0H4160V2980H3540V1550H'+x+'V'+bottom+'H0Z',
   guest:'M0 '+base+'H'+bay+'V2500H2400V5380H0Z',
   main:'M0 5500H2520V4403H4174V8391H0Z',
   balcony:'M4294 7271H7870V8443H4294Z'
  }
  if(alt)areas.wash='M0 0H'+dw.west+'V2580H4160V2980H2520V2380H'+(alt.source>=63?bay:1200)+'V'+base+'H0Z'
  if(route){
   // The west diner occupies the entire cabinet-side recess. Return via the piano side.
   const stool=window.pianoFit(options)
   const via=stool.lane?.slice(3).map(a=>a.join(' ')).join('L')
   const back=via?'L'+via+'L'+westPack.turn.slice(0,-1).reverse().map(p=>p.join(' ')).join('L')+'L2870 3680':''
   const trace=branch
    ? 'M2870 3680V2150H2600V-410H6158V330'+(via?'L6730 800L6960 1550'+back:'')
    : (alt?'M2870 3680V2150H2600V-380H5280V1850':'M2870 3680V2420Q2870 2170 2640 1900V-240Q2640 -455 2880 -455H5280Q5500 -455 5500 -250V1850')+'H6350'+back
   path(trace,paper,94);path(trace,"#ac4825",54,'none','100 41')
   if(!alt)for(const a of ['M2450 1050L2650 800L2850 1050','M3820 -630L4060 -455L3820 -280','M5320 690L5500 911L5680 690','M3640 3470L3360 3660L3640 3850'])path(a,'#ac4825',74)
  }
 if(options.atlas)return s+'</svg>'
 if(study)s+=study.labels
 else{
  for(const r of window.homeStatus.rooms.slice(1)){
   const active=room===r.id
   s+='<a href="#'+r.id+'" class="zone'+(active?' chosen':'')+'" aria-label="查看'+r.name+'"><path d="'+areas[r.id]+'"/></a>'
  }
  text(3110,route?-726:-525,'家政',235);text(5488,route?-131:584,'厨房',235);text(7050,1110,'玄关',244)
  text(4675,-1274,'出餐',164);text(4660,241,'电器柜',152);text(6233,-624,'切配',168);text(6233,426+cold.bench/2,'万能台',151);text(4660,cold.fridge+425,'冰箱',194);text(6219,51,'单槽',160);text(5409,-1274,'灶',196,paper,W)
  if(bar.short){text(bar.back+225,2130,'饮',161)}else if(!bar.clear){text(4510,cold.sideTop+cold.side/2-220,'餐',185);text(4510,cold.sideTop+cold.side/2,'边',185);text(4510,cold.sideTop+cold.side/2+220,'柜',185)}
  text(4070,3080,'L 柱',173);text(4518,westPack.center,'电视车',165)
  text(window.pianoFit(options).front+410,3140,'钢',196);text(window.pianoFit(options).front+410,3390,'琴',196);text(window.sofaFit(options).front+510,window.sofaFit(options).center,'沙发',232)
 }
  if(study){
    text(rolled?7490:4509,rolled?6800:6323,'斗柜',156)
    text(study.desk?4554:5025,6823,'绿植',138)
  }else text(5200,westPack.top+560,'斗柜 ×3',170)
  if(!(alt?.source>=63))text(580,base+275,'衣柜',228)
  if(!route)text(3029,4000,'主卧门',185,rust)
  for(const y of [4890,6960]){
   text(3874,y-117,'干净',200);text(3874,y+117,'衣物',200)
  }
  text(park.midX,park.midY,'衣架',175,plum)
  text(2070,8610,'飘窗',229)
  if(!alt){
  text(656,597,'双淋浴',244);if(tub)text(610,1552,'缸位',255)
  if(id==='E1')text(575,1655,'坐洗位',207)
  const mid=2380-pass/2
  path('M1440 '+(2380-pass)+'h140m-70 0V2380m-70 0h140','#a24425',21)
  text(1920,mid,String(pass),215,'#88391e')
  text((x+2170)/2,420,'更衣',247);text((x+2170)/2,1200,'生活柜',221)
  text(3700,990,'独厕',251);text(3860,2180,'洗漱',213)
  }
  text(1070,fold?3750:4280,'次卧',275);if(fold)text(1200,5150,'床已收起',207);text(1710,6715,'主卧',290)
  if(!study){text(window.diningTable.x,2880,'餐厅',266);text(5780,5330,'客厅',291);text(6080,7830,'南阳台',270)}
  path("M700 -710V-1530L548 -1170M700 -1530L852 -1170",ink,37);text(700,-1770,'北',210)
 }
 if(study)s+=study.dims
 return s+'</svg>'
}
