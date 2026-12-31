// 本文件只描述各视角范围内的家具，镜头外相邻墙体省略。
export function furnish(v,state,{box:B,oval:O,cyl:C,ring:R,pipe:P,shadow:S,rng}){
 const {id,w,deep:d,height:H}=v,m=w/2,open=state==='inside',use=state==='use'
 const home=v.home
 const ink='ink',metal='steel',black='dark',pale='linen',oak='oak',wood='teak',nut='walnut',milk='white',sage='velvet'
 function cup(x,y,z,r=39,k=milk){
  S(x,y,z,3*r,r*2.5);C(x,y,z,r*.86,r*2.1,k,r);C(x,y+r*2.1,z,r-4,1,nut);R(x+r,y+r,z,r*.5,r*.095,k)
 }
 function bowl(x,y,z,r,k=milk){
  C(x,y,z,r/2,r*.56,k,r);C(x,y+r*.56,z,r*.95,2,'putty');R(x,y+r*.56,z,r,3,k,true)
 }
 function pot(x,y,z,r=100){
  S(x,y,z,r*4,3*r);C(x,y,z,r*.68,r*1.5,'clay',r);C(x,y+1.5*r,z,r*.94,3,nut)
  for(let i=0;i<18;i++){
   const a=i*2.4,dx=r*(.5+rng()*1.6)*Math.sin(a),dy=r*(.9+rng()*2.3),dz=r*1.2*Math.cos(a)
   P([x,y+1.25*r,z],[x+dx,y+dy+1.5*r,z+dz],3.3,'fern')
   const b=O(x+dx,y+dy+1.5*r,z+dz,r*.56,r*1.33,r*.29,['green','fern','#819062'][i%3]);b.rotation.z=-dx/(2*r);b.rotation.x=dz/r
  }
 }
 function art(x,y,z,width,h){
  B(x,y,z,width,h,26,nut);B(x+10,y+10,z+25,width-20,h-20,4,milk)
  B(x+width*.095,y+h*.09,z+31,width*.81,h*.82,3,'#e8d8bf')
  O(x+width*.66,y+h*.66,z+37,width*.29,width*.29,6,'clay')
  O(x+width*.39,y+h*.34,z+42,width*.48,h*.4,6,'#708174')
  B(x+width*.15,y+h*.13,z+46,width*.7,h*.13,4,'#ccad83')
 }
 function bottle(x,y,z,h,k='green'){
  C(x,y,z,h*.16,h*.72,k);C(x,y+h*.72,z,h*.16,h*.12,k,h*.069);C(x,y+h*.83,z,h*.069,h*.17,k);C(x,y+h,z,h*.075,h*.085,ink)
 }
 function books(x,y,z,n=7){
  for(let i=0;i<n;i++)B(x+i*31,y,z,28,154+87*rng(),163,[sage,pale,nut,'putty','clay'][i%5])
 }
 function faucet(x,y,z){
  C(x,y,z,21,255,metal)
  P([x,y+253,z],[x,y+253,z+193],18,metal);C(x,y+197,z+193,18,57,metal);C(x+42,y,z,17,91,metal)
 }
 function panel(x,y,z,w,h,k=wood,pull=0){
  B(x+2,y+2,z-20,w-4,h-4,20,k,2.5)
  if(pull)B(x+w*.5-Math.min(75,w*.28),y+h-36,z,Math.min(150,w*.56),10,21,pull===2?'gold':ink,3)
 }
 function carcass(x,y,z,width,h,d,k=oak){
  B(x,y,z,width,h,18,k);B(x,y,z,width,18,d,k);B(x,y+h-18,z,width,18,d,k)
  for(const a of [x,x+width-18])B(a,y,z,18,h,d,k)
 }
 function dishes(x,y,z,width,n){
  const last=width>410
  for(let i=0;i<3;i++)bowl(x+width*(last?.31:.5),y+i*26,z,Math.min(width*.32,99))
  if(last){if(n%2)bottle(x+width*.73,y,z,152);else cup(x+width*.73,y,z,42,'green')}
 }
 function drawer(x,y,z,width,h,k=wood,out=0){
  if(out){B(x+12,y+12,z-105,width-24,18,out+74,oak);for(let u of [x+14,x+width-28])B(u,y+18,z-90,14,h*.6,out+59,oak)
   dishes(x,y+31,z+out*.47,width,0)}
  panel(x,y,z+out,width,h,k,1)
 }
 function low(x,y,z,width,h,d,k=wood,kind='hinge'){
  B(x+6,y,z+25,width-12,74,d-88,'shadow')
  carcass(x,y+74,z,width,h-74,d-22,open?oak:nut)
  if(open){
   if(kind==='sink'){
    B(x+65,y+h-177,z+82,width-130,159,d-150,metal,33)
    P([x+width*.5,y+h-125,z+d*.45],[x+width*.5,y+230,z+d*.45],30,'putty');P([x+width*.5,y+230,z+d*.45],[x+width*.5,y+230,z+15],30,'putty')
    for(let i=0;i<2;i++)bottle(x+width*(.19+i*.13),y+94,z+d*.55,186,i?sage:milk)
   }else for(let i=0;i<3;i++){
    const Y=y+74+i*(h-84)/3
    B(x+15,Y,z+20,width-30,18,d-55,oak)
    if(width<300)bottle(x+width/2,Y+18,z+d*.58,150+i*10)
    else dishes(x,Y+18,z+d*.58,width,i)
   }
  }else if(kind==='drawer'){
   const dh=(h-74)/3
   for(let i=0;i<3;i++)drawer(x,y+74+i*dh,z+d,width,dh,k,use&&i===2?295:0)
  }else{
   const n=width>570?2:1
   for(let j=0;j<n;j++)panel(x+width*j/n,y+74,z+d,width/n,h-74,k,kind==='flush'?0:1)
  }
 }
 function cooker(x,y,z,k=ink){
  B(x-151,y,z-135,302,306,270,k,65)
  B(x-136,y+184,z+117,272,75,24,black,12);C(x,y,z,1,1,k)
  B(x-91,y+223,z+141,56,7,3,milk)
  B(x-19,y+40,z+130,38,140,47,metal,9)
  S(x,y,z,460,380)
 }
 function rice(x,y,z){
  S(x,y,z,450,420);C(x,y,z,152,216,milk,163);C(x,y+200,z,165,14,ink);O(x,y+215,z,331,93,330,milk)
  B(x-64,y+147,z+142,128,51,26,ink,9)
 }
 function hood(x,h){
  B(x-190,h+195,25,380,1320,286,metal,9);B(x-453,h+20,20,906,182,397,ink,15)
  B(x-450,h,0,900,34,470,metal,10);B(x-132,h+75,419,264,28,4,black)
  for(let a=-2;a<3;a++)O(x+39*a,h+89,426,9,9,3,a===0?'light':'steel')
  B(x-326,h-5,300,652,8,39,'light')
 }
 function hob(x,y,width){
  B(x-width/2,y,75,width,25,508,'dark',10)
  const n=width>900&&id==='cook'?3:2
  for(let j=0;j<n;j++){
   const mid=n===3&&j===1,X=x+(j-(n-1)/2)*(n===3?302:373),z=mid?271:310,r=mid?82:129
   C(X,y+25,z,r*.62,32,'rubber');R(X,y+54,z,r,9,ink,true)
   for(let a=0;a<4;a++){const dx=Math.cos(a*1.57),dz=Math.sin(a*1.57);P([X+r*.6*dx,y+60,z+r*.6*dz],[X+(r+12)*dx,y+60,z+(r+12)*dz],8,ink)}
   C(x+78*(j-(n-1)/2),y+25,515,25,22,metal)
  }
  const px=x+width*.31
  C(px,y+67,315,102,120,'green',124);C(px,y+187,315,130,12,ink);O(px,y+198,315,248,46,248,sage);C(px,y+210,315,24,23,ink)
 }
 function washMachine(x,y,z,h=835){
  B(x+2,y,z-566,596,h,544,ink,9)
  if(use){
   B(x+6,y,z-20,588,23,634,'rubber',8)
   for(let i=0;i<13;i++)B(x+35,y+50,z+33+i*37,530,9,7,metal)
   for(let i=0;i<8;i++){const o=C(x+145,y+57,z+98+i*41,104,10,milk);o.rotation.x=1.45}
  }else{
   B(x+3,y+56,z-22,594,h-60,22,metal,4);B(x+7,y+h-139,z,586,54,7,ink)
   B(x+78,y+h-81,z+6,444,20,31,'rubber',6)
   for(let i=0;i<4;i++)B(x+418+i*31,y+h-116,z+8,9,4,3,milk)
  }
 }
 function backsplash(width){
  for(let j=0;j<6;j++)for(let x=0;x<width-3;x+=300)B(x,800+j*148,1,Math.min(298,width-x-1),146,11,'tile')
  for(let x of [153,width-228]){
   B(x-62,1090,14,124,76,14,'putty',6)
   for(let a of [-1,1])for(let i of [-1,1])B(x+a*26+i*8,1127,29,5,12,3,ink)
  }
 }
 function sink(x,y){
  B(x-375,y,80,750,12,480,metal,5);B(x-344,y+12,125,688,4,404,'shadow',2)
  B(x-322,y+16,143,644,4,369,'#757a72');faucet(x,y+8,109);bottle(x+293,y+12,108,171)
 }
 function fridge(x,width,depth,h=1910){
  B(x+5,8,0,width-10,h-8,depth-(open||use?218:67),'putty',22)
  const a=(width-16)/2,cut=775
  B(x+8,44,depth-72,width-16,open||use?724:h-54,10,ink)
  if(open||use){
   B(x+30,cut,depth-215,width-60,h-cut-24,55,milk)
   for(let j=0;j<4;j++){
    const y=cut+45+j*243
    B(x+36,y,depth-159,width-72,8,113,'mirror')
    for(let i=0;i<5;i++)bottle(x+118+i*(width-170)/5,y+9,depth-90,132+(i*23+j*14)%66,[milk,'green','clay'][i%3])
   }
  }
  if(!open){
   for(let i=0;i<2;i++){
    const u=x+8+i*a
    if(use){
     B(i?x+width-59:x+4,cut,depth-68,55,h-cut-4,a,milk,10)
     for(let j=0;j<3;j++)B(i?x+width-126:x+49,873+j*305,depth-19,76,79,a-85,'glass',6)
    }else B(u+3,cut,depth-64,a-6,h-cut-5,64,milk,9)
   }
   B(x+70,h-140,depth,92,13,3,'putty')
  }
  for(let i=0;i<2;i++){
   const y=44+i*366
   B(x+9,y,depth-59,width-18,338,59,milk,10)
   B(x+25,y+340,depth-44,width-50,15,38,oak,6)
  }
 }
 function coffee(x,y,width){
  low(x,0,0,width*.34,y-34,400,wood,'drawer')
  low(x+width*.34,0,0,width*.66,y-34,400,wood,'flush')
  B(x,y-34,0,width,34,403,oak,5)
  const c=x+262
  B(c-156,y,23,312,345,241,ink,21);B(c-161,y,34,322,26,330,metal,9)
  B(c-157,y+220,26,314,130,286,metal,9)
  for(let i of [-1,1]){O(c+101*i,y+281,316,46,46,26,black);C(c+55*i,y+191,285,23,29,ink)}
  cup(c-35,y+26,291);cup(c+56,y+26,291,37,'green')
  C(c,y+350,145,86,78,'rubber');C(c,y+428,145,91,14,black)
  if(id==='coffee'){
   // 两层齐左，错开常用机器的补水和取豆位置。
   for(const [z,len] of [[1520,900],[1840,600]])B(x+175,z,0,len,24,180,wood,4)
   for(let i=0;i<3;i++)cup(x+255+i*126,1544,86,42,[pale,sage,milk][i])
   for(let i=0;i<2;i++){C(x+820+i*143,1544,89,61,164,i?'putty':nut);C(x+820+i*143,1708,89,64,15,wood)}
   art(x+214,1864,35,194,235);cup(x+520,1864,100,49,'clay')
   const u=x+554
   B(u-77,y,63,154,248,203,metal,12)
   C(u,y+247,161,51,85,'rubber',72);C(u,y+332,161,74,12,ink)
   B(u-34,y+8,226,68,130,56,ink,7)
  }else art(x+width*.59,1220,12,520,655)
  B(x+width-288,y,35,230,355,245,'white',30);B(x+width-260,y+60,277,175,216,14,'rubber',7)
  C(x+width-168,y+235,296,23,50,metal)
  pot(x+width*.59,y,143,80)
  if(id!=='coffee'){B(x+490,y+3,98,168,155,156,'putty',19);B(x+487,y+158,95,174,13,162,nut,4)}
 }
 function stool(x,z){
  S(x,0,z,580,540)
  for(const i of [-1,1])for(const j of [-1,1])P([x+186*i,7,z+186*j],[x+103*i,604,z+103*j],13,ink)
  R(x,250,z,176,11,'gold',true)
  C(x,590,z,184,46,nut,180);O(x,632,z,363,46,363,'cloth')
 }
 function chair(x,z,l){
  for(let i of [-1,1])for(let j of [-1,1])P([x+211*i,2,z+200*j],[x+145*i,440,z+150*j],17,nut)
  B(x-209,404,z-221,418,60,442,wood,19);B(x-209,455,z-222,418,44,444,pale,20)
  for(let j of [-1,1])P([x+l*175,410,z+j*187],[x+l*234,819,z+j*187],16,nut)
  B(x+(l<0?-250:193),626,z-220,56,191,440,wood,26);S(x,0,z,694,552)
 }
 function folding(x,z,width,depth){
  B(x,702,z,width,48,depth,oak,22)
  for(let i of [86,width-86])for(let j of [78,depth-78])B(x+i-22,0,z+j-22,44,704,44,nut,8)
  S(x+width/2,0,z+depth*.5,width*1.7,depth*1.2)
  pot(x+width*.5,750,z+depth*.37,60);cup(x+width*.25,750,z+depth*.64)
 }
 function island(stools){
  B(0,0,0,w,90,560,nut)
  if(!stools){
   if(home){
    for(const x of [249.5,748.5])stool(x,576-home.sy)
    for(let i=0;i<30;i++)B(i*33.26,68,-6,26,793,14,wood,3)
   }
   // 西段上格留空，选机以后再确定衬板、插座及开孔。
   carcass(600,65,0,w-600,802,578,oak)
   B(618,450,16,w-636,21,562,wood)
   if(open){
    dishes(780,83,290,430,2)
    B(718,471,99,370,134,295,pale,19)
    bowl(1260,471,290,86)
   }else drawer(600,66,600,w-600,383,wood,use?295:0)
   B(618,836,475,w-636,8,19,'light')
   carcass(0,45,0,600,825,565,nut)
   for(let i=0;i<2;i++)drawer(0,69+i*318,600,600,318,ink,use&&i?340:0)
   B(0,705,567,600,164,31,wood,4)
   B(145,611,use?940:600,305,53,6,black);B(263,629,use?947:607,52,10,3,milk)
  }else{
   B(0,0,0,400,872,850,wood)
   B(400,68,0,w-400,811,600,nut)
   for(let i=0;i<30;i++)B(400+i*33.26,70,597,26,794,15,wood,3)
   for(let x of [649.5,1148.5])stool(x,use?1005:820)
  }
  B(0,867,stools?0:-250,w,33,850,metal,5)
  // 从台面西北角量。立面与全屋用同一组外廓，厨房侧镜头反向。
  const box=(x,y,z,L,h,D,k,r=0)=>B(stools?x:w-x-L,y,stools?z:600-z-D,L,h,D,k,r)
  const dot=(x,y,z,L,h,D,k)=>O(stools?x:w-x,y,stools?z:600-z,L,h,D,k)
  const [rx,rz]=houseSchemes.layout.rack,[cx,cz]=houseSchemes.layout.cups
  const x=rx-4360,z=rz+24,cx0=cx-4360,cz0=cz+24
  for(const a of [x,x+308])for(const b of [z,z+368])box(a,900,b,12,480,12,metal)
  box(x,1380,z,320,20,380,wood,4)
  const mid=x+160,out=use&&!stools?350:0
  box(mid-132.95,900,z+39,265.9,394,289,pale,35)
  box(mid-120,916,z+38,240,196,28,ink,14)
  box(mid-113,923,z+41-out,226,179,247,black,19)
  if(out)box(mid-98,1101,z+59-out,196,4,210,'rubber',3)
  box(mid-129,914,z+26-out,258,194,31,milk,14)
  box(mid-21,937,z-out,42,143,28,'gold',9)
  dot(mid,1202,z+37,86,86,17,ink);dot(mid,1202,z+26,58,58,14,metal)
  box(mid-132.5,1400,z+9,265,254,362,milk,51)
  box(mid-132.5,1593,z+9,265,7,362,nut,3)
  box(mid-61,1490,z+8,122,58,10,ink,5)
  box(mid-28,1518,z+6,56,7,3,'light')
  dot(mid,1653,z+275,42,3,48,'putty')
  for(const a of [cx0+3,cx0+120])for(const b of [cz0+4,cz0+388])box(a,900,b,7,400,7,metal)
  for(const y of [900,1094,1287]){
   box(cx0,y,cz0,130,13,400,wood,3)
   if(y>1100)continue
   for(let i=0;i<3;i++)cup(stools?cx0+62:w-cx0-62,y+13,stools?cz0+73+i*126:600-cz0-73-i*126,37,[sage,pale,'clay'][i])
   box(cx0+123,y+38,cz0+4,5,6,392,'gold')
  }
  cup(stools?1080:310,900,stools?603:-3,43,'green')
 }
 switch(id){
  case 'cook':case 'cookA':case 'prepA':{
   const a=id==='cookA',prep=id==='prepA',y=H
   backsplash(home&&prep?924:w)
   if(!a)washMachine(prep?0:1498,0,650,y-25)
   if(!a&&!prep){
    low(0,0,0,468,835,650,wood,'drawer');low(468,0,0,800,835,650);low(1268,0,0,230,835,650)
    low(2098,0,0,900,835,650,wood,'sink')
   }else if(a){
    low(0,0,0,619,775,650,wood,'drawer');low(619,0,0,929,775,650);low(1548,0,0,650,835,650)
    B(1548,835,0,650,25,650,metal)
   }else{low(600,0,0,850,835,650,wood,'sink');low(1450,0,0,w-1450,835,650)}
   B(0,y-25,0,a?1548:w,25,650,metal,5)
   if(!prep){const x=a?1049:868;hood(x,y+748);hob(x,y,a?860:960);bottle(125,y,137,237);bottle(222,y,123,153,'clay')}
   if(!a)sink(prep?975:2473,y)
   const x=prep?1695:a?1780:1663
   B(x-154,(a?860:y),78,284,366,35,oak,15).rotation.z=.08
   B(x-94,(a?860:y),133,238,265,32,nut,12).rotation.z=-.08
   pot(x+233,a?860:y,180,70)
   if(prep)rice(2155,y,296)
   break
  }
  case 'stools':case 'island':island(id==='stools');break
  case 'coffee':fridge(0,v.widths[0],d);coffee(v.widths[0]+v.widths[1],900,v.widths[2]);break
  case 'sideA':coffee(0,900,w);break
  case 'tower':fridge(0,850,600);tall(850,730,600,2300,1);break
  case 'table':{
   const f=window.fixedDiningB
   const fit=f.use(use?'daily':'empty'),table=f.room
   const off=4360
   if(!home){
   B(0,0,0,400,900,1400,wood);B(0,0,1454,600,1918,900,'putty',9)
   B(587,50,1454,13,1840,900,milk);B(0,720,1454,610,24,900,oak)
   B(w-400,0,-826,400,2400,houseSchemes.layout.entryEnd,oak)
   B(0,0,-850,1398,864,600,nut);B(0,865,-850,1398,35,850,metal)
   for(const x of [649.5,1148.5])stool(x,-30)
   }
   folding(table.west-off,table.north-826,800,home?table.length:1200)
   for(const [l,t,r,b] of fit.seats)chair((l+r)/2-off,(t+b)/2-826,l<table.west?-1:1)
   break
  }
  case 'round':{
   const span=use?900:1200
   if(!use)C(m,712,652,600,38,wood)
   else for(let i=-45;i<45;i++){let r=Math.sqrt(360000-((i+.5)*10)**2);B(m+i*10,712,652-r,10,38,r*2,wood)}
   if(use)for(let x of [141,1041])B(x,562,255,18,155,795,wood)
   C(m,54,652,235,658,nut,133);C(m,0,652,288,55,nut);pot(m,750,611,65);cup(m-230,750,852);break
  }
  case 'entryA':case 'entry':{
   B(0,0,0,750,H,29,oak)
   for(let i=0;i<13;i++)B(i*50+6,0,29,44,1792,13,wood,3)
   for(let x of [112,302,494]){P([x,1482,34],[x,1498,96],9,nut);C(x,1495,96,13,30,nut)}
   B(64,use?407:132,59,536,use?43:345,use?356:43,nut,10)
   for(const x of [80,560])P([x,154,55],[x,use?404:373,use?378:79],8,metal)
   B(660,0,1,90,H,395,nut);panel(660,0,400,90,H,metal)
   B(690,860,400,14,242,34,ink)
   if(use&&id==='entry'){
    B(684,154,401,26,1620,357,nut,4)
    B(681,176,411,5,1578,335,'mirror')
   }
   if(id==='entry'){
    high(0,2050,660,350,400)
    B(0,1792,0,660,258,35,oak)
    B(750,180,0,550,840,16,oak)
    for(const x of [750,1282])B(x,180,0,18,840,378,oak)
    for(let j=0;j<5;j++){
     const y=180+168*j
     B(768,y,0,514,18,378,oak)
     if(open)for(const x of [789,899,1035,1145]){
      B(x,y+18,62,98,18,285,milk,8)
      B(x,y+36,66,98,56,275,j%2?pale:sage,22)
      B(x+4,y+67,207,90,66,136,j%2?'cloth':nut,17)
     }
    }
    if(!open)for(const x of [750,1025])panel(x,180,400,275,840,pale,2)
    B(750,1020,0,550,30,400,oak)
   }else{
    high(0,1792,660,608,400)
    high(750,0,550,1030,400);B(750,1030,0,550,20,400,oak)
   }
   B(750,1050,0,550,650,22,oak);pot(852,1050,157,62);bowl(1133,1050,224,85,nut)
   high(750,1700,550,700,400)
   const toe=id==='entry'?60:0
   if(toe)B(1300,0,0,275,toe,340,nut)
   carcass(1300,toe,0,275,H-toe,378)
   if(open){
    let y=toe||18
    for(let i=0;i<12;i++){
     const h=i<2?203:170
     B(1318,y,13,239,18,347,oak)
     for(const x of [1386,1490]){
      B(x-49,y+18,48,98,18,290,milk,8)
      B(x-47,y+36,55,94,60,278,i%3?pale:nut,25);B(x-45,y+80,185,90,i<2?113:55,149,i%3?'cloth':nut,18)
     }
     y+=h+18
    }
   }else panel(1300,toe,400,275,H-toe,pale)
   if(id==='entryA'){tall(1575,500,400,H);break}
   high(1575,2050,500,350,400)
   carcass(1575,0,0,500,2050,380)
   P([1825,1750,42],[1825,1750,368],12,metal)
   for(const [z,k] of [[113,nut],[223,pale],[317,sage]]){
    P([1825,1750,z],[1825,1602,z],7,metal)
    for(const a of [-1,1])P([1825,1602,z],[1825+a*205,1519,z],11,wood)
    B(1630,406,z-36,390,1117,72,k,34)
    B(1793,432,z+28,61,1083,10,k,4)
   }
   high(2075,1875,525,525,400)
   carcass(2075,0,0,525,1875,378,oak)
   if(open){
    for(let i=0;i<6;i++){
     const y=18+i*306
     if(i)B(2093,y-18,15,489,18,356,oak)
     for(const a of [0,1]){
      const xx=2113+a*235
      B(xx,y,60,214,164,264,i%2?'cloth':nut,16)
      B(xx-3,y+163,57,220,16,271,pale,4)
      B(xx+78,y+70,323,59,24,6,'gold')
     }
    }
   }else for(const a of [0,1])panel(2075+262.5*a,0,400,262.5,1875,pale,2)
   break
  }
  case 'laundryA':case 'laundryB':{
   for(const x of [0,650]){carcass(x,0,0,650,1740,645,pale);high(x,1740,650,660,650)}
   for(const y of [20,870])washer(975,y,823,600,1)
   B(18,407,0,614,46,640,pale);washer(325,453,458,598,2)
   B(16,914,0,618,32,650,'stone')
   B(203,946,55,414,99,380,milk,37);faucet(331,956,51)
   B(16,1410,0,618,23,238,oak);bottle(135,1433,127,198,milk);bottle(229,1433,128,152,sage)
   B(226,21,14,380,348,384,'white',22);B(246,38,352,341,153,51,ink)
   const z=use?959:415
   C(416,2,z,174,86,milk);C(416,87,z,46,31,metal);B(385,15,z+155,62,32,22,black)
   if(w>1300)tall(1300,800,650,2400,2)
   break
  }
  case 'eastA':case 'eastB':{
   const a=id==='eastA',x=1550+v.widths[1],s=v.widths[2]
   B(0,51,0,1550,1188,323,black,8);B(0,0,0,1550,76,439,ink);B(0,1239,0,1550,11,354,ink)
   for(const t of [0,1478]){B(t,0,0,72,735,615,ink,9);B(t,735,298,72,81,319,black,9)}
   B(57,686,296,1436,50,326,black)
   for(let i=0;i<52;i++){
    const X=74+27*i
    B(X,736,384,26,19,222,milk,2)
    if(i<51&&![2,6].includes(i%7))B(X+18,755,384,17,21,135,black,2)
   }
   B(450,826,320,641,226,21,ink);B(563,840,342,420,276,13,pale);B(770,840,355,7,276,1,'putty')
   for(let i=-1;i<2;i++)B(757+68*i,80,339,38,18,157,'gold',8)
   const z=home?7870-home.piano.left-300:a&&use?781:397
   if(home)bench(home.piano.north-home.piano.top,z,554,300,497,ink);else if(a)bench(475,z,600,365,497,ink);else bench(498,500,554,300,497,ink);S(792,1,z+102,1084,861)
   B(x+44,67,66,s-88,295,865,sage,84)
   B(x,218,25,s,672,283,sage,106)
   for(const u of [x,x+s-175])B(u,114,51,175,512,927,sage,68)
   const sw=(s-350)/3
   for(let i=0;i<3;i++){
    B(x+181+sw*i,285,236,sw-12,192,747,'#849383',74)
    B(x+182+sw*i,449,143,sw-14,503,276,'#7b8a75',107).rotation.x=-.13
   }
   for(let i=0;i<2;i++)B(x+210+i*(s-860),426,370,441,397,198,i?pale:'clay',87).rotation.z=i?.27:-.18
   art(x+s*.5-607,1240,10,1214,727)
   if(home)B(x,0,733,2400,9,1600,'putty');else B(1523,0,262,2484,9,2021,'putty')
   if(!a){
    const [x1,y1,x2,y2]=window.teaFit({scheme:'B',tea:use?'side':'center'})
    const u=y1-window.fixedDiningB.pianoY,offset=7870-x2
    for(const i of [u+52,u+648])for(const j of [offset+53,offset+347]){O(i,38,j,62,71,50,black);C(i,63,j,13,676,nut)}
    for(const y of [99,712])B(u,y,offset,700,38,400,wood,14)
    cup(u+106,750,offset+270);cup(u+573,750,offset+188);C(u+344,750,offset+168,82,126,nut,61);R(u+344,854,offset+168,80,6,ink)
   }else{C(x+s+222,0,518,42,524,nut);C(x+s+222,524,518,175,28,wood);cup(x+s+222,553,518)}
   break
  }
  case 'tvA':case 'tvB':{
   const c=home?w-860:1470
   for(let i=0;i<2;i++){
    carcass(0,550*i,0,560,550,378,oak)
    for(let j=0;j<2;j++){
     const y=550*i+j*275
     if(open){B(3,y,0,542,17,335,wood);books(62,y+17,120,9)}
     else{const out=use&&j&&i?287:0
      if(out){B(20,y+4,356,520,18,314,oak);books(69,y+22,435,9)}
      panel(0,y,400+out,560,275,wood,2)}
    }
   }
   pot(251,1100,183,89)
   for(let i of [-1,1]){
    B(c+i*352,102,170,42,781,52,black)
    B(c+i*352,66,81,43,51,531,ink,9)
    for(const j of [107,551])O(c+i*352+20,38,j,73,72,51,black)
   }
   B(c-643,208,130,1286,26,391,nut)
   B(c-860,556,186,1720,977,81,black,15)
   B(c-847,576,267,1694,943,3,'#303835');B(c-266,279,261,532,55,113,black,9)
   break
  }
  case 'sinkA':case 'sinkB':{
   const x=id==='sinkA'?0:350,a=w-x
   if(x)tall(0,x,650,2200,2)
   if(open)low(x,177,0,a,641,550,oak,'sink')
   else for(let i=0;i<2;i++)for(let j=0;j<2;j++){
    const u=x+i*a/2,y=186+j*315,t=use&&!j?300:0
    B(u+9,y,0,a/2-18,288,518+t,oak)
    panel(u,y,550+t,a/2,315,wood,2)
   }
   B(x,815,0,a,35,550,milk,9);B(x+39,850,98,a-78,6,420,'putty',3)
   for(let i=0;i<2;i++){
    const X=x+i*a/2
    faucet(x+(x?300:425)+i*(x?600:750),850,64)
    B(X,1218,0,a/2,815,126,oak);B(X+7,1226,125,a/2-14,800,12,'mirror')
   }
   B(x,1198,0,a,21,136,'light');bottle(w-112,850,74,169,sage);break
  }
  case 'ward':case 'closet':{
   let x=0;for(const [i,t] of v.widths.entries()){tall(x,t,home&&home.step&&id==="closet"&&i===0?500:d,2400,i===1?3:0);x+=t}
   break
  }
  case 'bed':case 'fold':{
   const flip=id==='fold'
   if(flip){
    carcass(0,0,0,w,H,435,pale)
    if(!use){
     for(let i=0;i<3;i++)panel(i*w/3,37,450,w/3,H-39,i===0?oak:pale)
     B(813,1442,446,524,32,57,nut,6);break
    }
    art(571,756,19,968,742)
   }else{
    art(1114,1374,21,969,628)
    B(10,720,0,680,42,420,oak);B(21,0,35,38,721,372,nut);B(625,0,35,38,721,372,nut)
    O(349,1250,33,510,510,43,'mirror');R(349,1250,37,259,8,'gold')
    bench(143,use?582:84,398,348,464,pale);bottle(552,762,149,110,'clay')
    B(711,0,0,1810,1080,92,'cloth',42)
   }
   const x=flip?0:711,l=flip?2150:1810,len=flip?1850:2090
   B(x,27,93,l,238,len-93,nut,46)
   B(x+5,265,94,l-10,189,len-94,milk,52)
   B(x+9,412,flip?282:635,l-18,111,len-(flip?282:635),pale,54)
   B(x+58,510,len-441,l-116,39,362,sage,18)
   for(let i of [0,1])B(x+105+i*(l-181)/2,450,flip?207:106,(l-229)/2,149,421,milk,73)
   break
  }
  case 'robe':case 'hall':{
   const hall=id==='hall',depth=home?home.bathEntry.depth:400
   carcass(0,0,0,680,2200,depth,oak)
   B(3,1704,0,674,24,394,wood);B(335,1723,0,20,462,388,wood)
   if(!open)for(let i=0;i<2;i++)panel(i*340,1726,depth,340,474,pale)
   else for(let x of [54,380])for(let i=0;i<4;i++)B(x,1728+i*90,44,242,85,278,i%2?pale:sage,30)
   P([339,1612,30],[339,1612,363],9,metal)
   for(let j of [0,1]){
    const z=j?248:94,k=j?pale:sage
    R(340,1588,z,25,5,nut);P([103,1478,z],[340,1561,z],8,nut);P([577,1478,z],[340,1561,z],8,nut)
    B(152,300,z-42,376,1185,94,k,47)
    for(let i of [-1,1]){
     B(285+i*214,864,z-42,110,608,109,k,50).rotation.z=i*.08
     P([340,1120,z+38],[340+i*89,1485,z+45],24,'putty')
    }
    B(149,913,z-41,382,66,128,'cloth',15)
   }
   if(home?home.bathEntry.parked:!use||hall){
    const gap=depth-400
    for(let i of [46,634])for(let j of [462+gap,815+gap]){O(i,39,j,60,75,70,ink);C(i,74,j,11,836,metal)}
    P([634,894,463+gap],[634,894,815+gap],15,oak)
    for(let y of [83,491]){
     B(15,y,420+gap,650,341,430,y>400?'cloth':'putty',30)
     B(22,y+283,420+gap,636,21,431,oak);B(259,y+231,850+gap,163,21,6,ink,3)
     for(let i=0;i<22;i++)B(43+i*28,y+53,849+gap,7,125,2,'shadow')
    }
   }
   if(hall){
    B(0,2229,1686,720,24,14,metal);B(706,2229,0,14,24,1698,metal)
    if(home?home.bathEntry.closed:use){curtain(0,720,1670,2227);if(home)for(let i=0;i<26;i++)C(717+(i%2?16:0),31,38+i*64,46,2195,pale,37)}
    else for(let i=0;i<8;i++)C(688,40,61+i*40,38,2189,pale)
   }
   break
  }
  case 'bath':{
   for(let i=0;i<4;i++)for(let j=0;j<5;j++)B(i*415,550*j,0,413,548,13,'putty')
   B(960,0,0,700,547,1300,milk,77);B(960,507,0,700,43,1300,milk,18)
   B(1026,550,88,568,4,1124,'water',1);B(1021,551,956,578,23,174,oak,4)
   B(980,1050,12,680,1107,79,oak);B(1008,1082,93,624,1043,5,'sky');B(1306,1079,94,32,1043,33,oak)
   faucet(1341,550,76);bottle(1091,575,1032,175,'green')
   C(414,917,117,17,1140,metal);P([414,2057,117],[414,2057,579],17,metal)
   C(414,2015,579,158,36,metal)
   B(220,881,11,437,87,151,metal,24)
   P([589,1162,108],[640,1439,195],19,metal);O(642,1450,199,95,135,32,metal)
   for(let i=1;i<26;i++){
    const t=(i-1)*.251,u=i*.251
    P([549+125*Math.cos(t),854-291*Math.sin(t),147],[549+125*Math.cos(u),854-291*Math.sin(u),147],7,metal)
   }
   if(use)for(let i=0;i<23;i++){
    const a=i*2.4,r=137*Math.sqrt(rng())
    P([414+r*Math.cos(a),2014,579+r*Math.sin(a)],[414+1.3*r*Math.cos(a),5,579+1.3*r*Math.sin(a)],2,'water')
   }
   B(32,1,23,844,4,41,'shadow');break
  }
  case 'wc':{
   O(802,290,532,690,228,404,milk);B(623,0,363,461,318,338,milk,77)
   B(966,323,320,184,454,424,milk,46);B(960,742,308,190,38,447,milk,15)
   O(707,407,532,518,33,377,'putty')
   if(use)B(910,411,342,32,519,380,milk,12).rotation.z=.066
   else O(707,437,532,518,42,389,milk)
   B(164,584,0,184,36,138,oak);P([207,529,68],[319,529,68],50,milk)
   B(72,916,0,390,24,161,wood);pot(261,940,86,72)
   break
  }
  case 'south':{
   B(0,0,0,w,2376,105,'sky')
   for(let i=0;i<14;i++)B(i*271,0,106,263,275+rng()*367,21,i%2?'glass':'mirror')
   for(let x of [0,874,1760,2641,3514])B(x,0,123,62,2376,85,ink)
   for(let y of [1,730,2324])B(0,y,142,w,52,67,ink)
   B(0,H,d-381,w,377,381,'wall')
   B(0,H-21,d,w,21,200,oak)
   for(let x of [0,w/2])curtain(x?use?x:w-355:0,use?w/2:355,d+94,H-23)
   break
  }
  default:throw Error('No model '+id)
 }
 function curtain(x,len,z,h){
  const n=Math.ceil(len/66)
  for(let i=0;i<n;i++)C(x+(i+.5)*len/n,31,z+(i%2?16:0),47,h-31,pale,38)
 }
 function high(x,y,t,h,d){
  carcass(x,y,0,t,h,d-21,oak)
  if(open){B(x+18,y+h*.5,5,t-36,19,d-31,oak);B(x+61,y+19,70,t*.58,h*.31,254,pale,16);bottle(x+140,y+h*.5+19,217,174,sage)}
  else {const n=t>515?2:1;for(let i=0;i<n;i++)panel(x+t*i/n,y,d,t/n,h,pale)}
 }
 function tall(x,t,d,h,type=0){
  high(x,h-525,t,525,d);carcass(x,0,0,t,h-525,d-21,oak)
  if(type===1){
   high(x,0,t,721,d)
   B(x+16,1233,0,t-32,23,d-14,wood)
   cooker(x+186,721,272);rice(x+514,721,283)
   B(x+54,1258,98,615,404,449,ink,12);B(x+81,1283,547,456,338,4,'glass');O(x+586,1355,553,58,58,17,metal)
   return
  }
  const n=t>700?2:1
  if(!open)for(let i=0;i<n;i++)panel(x+i*t/n,0,d,t/n,h-525,type===2?pale:wood,2)
  else if(type===2){
   B(x+t/2-91,32,100,182,232,219,ink,35);C(x+t/2,232,210,18,1197,metal);B(x+t/2-59,1296,168,118,173,98,'putty',17)
  }else {
   P([x+14,h-720,234],[x+t-14,h-720,234],14,metal)
   for(let i=0;i<(t-56)/102-1;i++){
    const X=x+43+i*102
    R(X+36,h-754,235,28,5,nut)
    B(X,h-1729,44,88,914,Math.min(d-74,428),[sage,pale,'cloth','clay','putty'][i%5],43)
   }
  }
  if(id==='ward'||id==='closet'){
   for(let i=0;i<n;i++)for(let j=0;j<2;j++){
    const X=x+15+i*(t-30)/n,L=(t-30)/n,y=22+j*218,out=use&&!i&&j?337:0
    if(out){B(X,y,355,L-24,174,d-355+out,oak);for(let a=0;a<2;a++)B(X+31,y+166+a*44,d+33,L-97,48,231,a?sage:pale,19)}
    panel(X,y,d+21+out,L,218,oak,2)
   }
  }
 }
 function washer(x,y,h,t,n){
  B(x-t/2,y,38,t,h,564,milk,16)
  B(x-t*.48,y+h*.85,602,t*.96,h*.13,6,'putty')
  B(x+40,y+h*.88,610,t*.33,h*.067,6,black);O(x-20,y+h*.914,617,57,57,23,metal)
  for(let i=0;i<n;i++){
   const a=x+(i-(n-1)/2)*t/n,r=t/n*.374,b=y+h*.435
   O(a,b,605,r*2,r*2,85,ink);R(a,b,626,r,15,metal);R(a,b,643,r*.8,6,'rubber');O(a,b,642,r*1.55,r*1.55,19,'#303c40')
  }
 }
 function bench(x,z,t,d,h,k){
  for(let i of [x+31,x+t-59])for(let j of [z+25,z+d-51])B(i,0,j,32,h-52,32,nut)
  B(x,h-72,z,t,72,d,k,17)
 }
}
