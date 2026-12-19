// 单位 mm。总图以北侧餐厅墙为 y=0，西墙为 x=0。卫浴切换时保留次卧门线。
// 北侧卫浴与卧室凹位采用同一组选项，图和尺寸卡共用这些量线。
window.currentGeometry = function({tub=true,thin=false,legacy=false}={}){
 const id=legacy?'第 56 轮后':!tub?'E1':thin?'A1':'A0'
 const wet=tub?1230:1150, bottom=tub?1900:legacy?1550:1830
 const bay=legacy&&tub?1230:1200, back=legacy||id==='A0'?120:30
 const base=bottom+120, x=wet+120, wardrobe=550, cabinet=2170-x
 return {id,wet,bottom,bay,base,x,wardrobe,cabinet,front:3530-base-wardrobe,back,pass:2380-1550-back}
}
window.drawCurrentPlan = function(options={}){
 const {mini=false,room="all",tub=true,fold=false,route=false}=options
 const W="#273e36",paper="#fffcf3",teal="#577f78",wood="#bd8357",pale="#ebc59f",ink="#193c33",sand="#f0e2c9",aqua="#d3e8e3",line="#a97b50"
 let s='<svg viewBox="-350 -2110 8610 11300" xmlns="http://www.w3.org/2000/svg" role="'+(mini?'img':'group')+'" aria-label="当前全屋平面示意，上北下南"><defs><pattern id="tile" width="650" height="650" patternUnits="userSpaceOnUse"><path d="M650 0H0V650" stroke="#ccbda2" stroke-width="9" opacity=".38" fill="none"/></pattern></defs>'
 const path=(d,c,w,fill="none",dash="")=>s+='<path d="'+d+'" fill="'+fill+'" stroke="'+c+'" stroke-width="'+w+'" stroke-linejoin="round" stroke-dasharray="'+dash+'"/>'
 const box=(x,y,w,h,f=W,r=0,c="none",z=10)=>s+='<rect x="'+x+'" y="'+y+'" width="'+w+'" height="'+h+'" rx="'+r+'" fill="'+f+'" stroke="'+c+'" stroke-width="'+z+'"/>'
 const oval=(x,y,r,f,c="none",z=12)=>s+='<circle cx="'+x+'" cy="'+y+'" r="'+r+'" fill="'+f+'" stroke="'+c+'" stroke-width="'+z+'"/>'
 const text=(x,y,t,size=220,c=ink,stroke=paper)=>{if(!mini)s+='<text x="'+x+'" y="'+y+'" font-size="'+size+'" dy=".35em" stroke="'+stroke+'" paint-order="stroke" stroke-width="46" stroke-linejoin="round" text-anchor="middle" fill="'+c+'" font-weight="650">'+t+'</text>'}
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
 const {id,wet,bottom,bay,base,x,wardrobe,cabinet,back,pass}=window.currentGeometry(options)
 path("M0 0H2190V-1574H6638V0H7870V8443H4294V8391H0Z","none",0,"#f6eddb")
 box(0,2500,2400,2880,sand);box(0,5500,4174,2891,sand)
 box(2190,-1574,4448,1574,"#ece7d6");box(4360,0,2198,1500,"#ece7d6");box(4294,7271,3576,1172,"#dbe4ce")
 box(0,0,4160,2380,"#e9ebe0");box(0,base,bay,2500-base,sand)
 path("M0 0H2190V-1574H6638V0H7870V8443H4294V8391H0Z","none",0,"url(#tile)")
 // 北侧洗烘、厨房和入户
 for(const [l,w] of [[2190,650],[2840,650],[3490,800]])box(l,-1574,w,650,pale,9,line,9)
 for(const l of [2515,3165]){oval(l,-1250,218,paper,line);oval(l,-1250,153,'#a0bfb6')}
 // 客餐厨专题的开口洄游方案。水槽靠北墙，灶台在东侧，西侧留落物台和冰箱。
 box(4290,-1574,2268,600,pale)
 box(4960,-1574,800,600,teal,50);box(5010,-1518,700,485,aqua,48)
 box(5958,-974,600,900,pale)
 box(5958,-74,600,800,W,15)
 for(const y of [70,592])oval(6258,y,99,'#52635d',paper,13)
 box(5958,726,600,774,'#d39861')
 box(4360,0,600,700,pale);box(4360,700,680,800,'#96aaa4',18)
 path('M4360 -974V0M5040 1500H5958M6516 18V1480',teal,23,'none','57 39')
 // 厨房专题与卫浴底图在独厕北侧的墙面相差 120。保留两条线，不默认为通行余量。
 box(3090,-120,1270,120,'#b96d434f')
 path('M3090 0V-120H4360V0','#a24425',20,'none','44 28')
 // 柜端按 580 留空、500 过渡，实际开门净宽待复测。
 path("M7870 580L7470 1080V2350H7870Z",line,12,wood)
 // 卫浴与柜前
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
 ;[[wet,0,120,50],[wet,800,120,bottom-800],[0,bottom,Math.max(bay+120,x),120],[x,1550,2190-x,back],[bay,base,120,2380-base],[bay,2380,1420-bay,120],[2320,2380,200,120],[2400,2500,120,2880],[3090,0,1070,120],[3090,120,170,400],[3090,1320,1070,120],[4160,0,200,2980],[3760,2980,600,200],[3574,4180,720,120],[4174,4300,120,4091],[0,5380,2579,120],[3479,5380,95,120]].forEach(z=>box(...z))
 // 两卧与门洞
 robe(30,base,1100,wardrobe);guestBed()
 path('M1420 2500A900 900 0 0 0 2320 3400M3479 5500A900 900 0 0 1 2579 6400',line,19,'none','44 33')
 box(2300,2500,40,900,wood);path('M2579 5500V6400',wood,40)
 robe(3574,4300,600,1200);robe(3574,5540,600,2800,7)
 masterBed();box(0,7696,420,680,wood,24);oval(668,8050,166,"#cd7146")
 path('M1264 8391L1487 8930H2688L2911 8391',W,75,"#eadac2")
 // 餐桌定位，琴和沙发沿东墙，电视在西墙
 box(4360,1660,300,1520,wood,9)
 for(const y of [2180,3680])box(5535,y,450,500,pale,85,line)
 for(const y of [2192,4110])box(5535,y,450,55,line,15)
 oval(5760,3180,500,wood);oval(5760,3180,459,'#ddb58a')
 box(6970,2998,300,554,'#835c44',35)
 box(7120,2500,650,1550,'#654335',27);box(7150,2630,185,1290,paper,12)
 for(let i=0;i<42;i++){box(7150,2640+i*30,185,5,W);if([1,2,4,5,6].includes(i%7))box(7230,2633+i*30,105,14,W)}
 box(6720,4200,1050,2100,"#343b36",119)
 for(let i=0;i<2;i++)box(6770,4330+i*940,734,914,'#555b52',97)
 box(4324,4390,535,1720,'#bbad9280',30);box(4721,4408,115,1684,W,20)
 for(const y of [4610,5890])box(4352,y,462,73,'#6c756c',21)
 // 墙线、窗、阳台，入户门外开
 // 外墙落在完成面以外，窗、门和家具不相互覆盖。外框厚度仅作图示。
 for(const a of [[-126,-120,2316,120],[-126,0,126,3166],[-126,4630,126,3881],[2010,-1754,180,864],[2010,-203,180,203],[2190,-1754,4448,180],[6558,-1574,80,1574],[6638,-170,292,170],[7780,-170,225,170],[7870,0,135,7271],[-126,8391,1390,120],[2911,8391,1383,120]])box(...a)
 path('M6930 0A850 850 0 0 1 7780 -850',line,19,'none','40 36');path("M7780 0V-850",wood,46)
 path("M-62 3166V4630M4294 7271H7870M2100 -890V-203",teal,46)
 path("M-105 3166V4630M4294 7335H7870M2050 -890V-203M2150 -890V-203",teal,15)
 path("M4210 8391V8443H7934V7271",teal,38)
 path("M4280 8375H7860V7271",teal,13)
 if(!mini){
  const areas={
   entry:'M6650 0H7870V2380H6650Z',
   kitchen:'M2190 -1574H6638V1500H4360V0H2190Z',
   living:'M4360 1500H6620V2380H7870V7271H4294V3180H4360Z',
   wash:'M0 0H4160V2980H3540V1550H'+x+'V'+bottom+'H0Z',
   guest:'M0 '+base+'H'+bay+'V2500H2400V5380H0Z',
   main:'M0 5500H3574V4300H4174V8391H0Z',
   balcony:'M4294 7271H7870V8443H4294Z'
  }
  if(route){
   const trace='M4960 3180V3480Q4960 3680 4670 3680H3330Q2870 3680 2870 3290V2420Q2870 2170 2640 1900V-240Q2640 -455 2880 -455H5280Q5500 -455 5500 -250V1680Q5500 1840 5290 1840H5120Q4960 1840 4960 2070Z'
   path(trace,paper,94);path(trace,"#ac4825",54,'none','100 41')
   for(const a of ['M2450 1050L2650 800L2850 1050','M3820 -630L4060 -455L3820 -280','M5320 690L5500 911L5680 690','M3640 3470L3360 3660L3640 3850'])path(a,'#ac4825',74)
  }
  for(const r of window.homeStatus.rooms.slice(1)){
   const active=room===r.id
   s+='<a href="#'+r.id+'" class="zone'+(active?' chosen':'')+'" aria-label="查看'+r.name+'"><path d="'+areas[r.id]+'"/></a>'
  }
  text(3110,route?-726:-525,'家政',235);text(5488,route?-131:584,'厨房',235);text(7050,1110,'玄关',244)
  text(4660,345,'落物',186);text(6258,-526,'切配',182);text(6258,1118,'传菜',182);text(4690,1100,'冰箱',219);text(5360,-1260,'单槽',224);text(6258,329,'灶',206)
  text(4510,2350,'餐',195);text(4510,2580,'边',195);text(4510,2810,'柜',195)
  text(4070,3080,'L 柱',173);text(4518,5210,'电',207);text(4518,5455,'视',207);text(4495,5700,'车',207)
  text(7513,3140,'钢',202);text(7513,3390,'琴',202);text(7300,5260,'沙发',232)
  text(580,base+275,'衣柜',228)
  for(const y of [4890,6960]){
   text(3874,y-117,'干净',200);text(3874,y+117,'衣物',200)
  }
  text(2070,8610,'飘窗',229)
  text(656,597,'双淋浴',244);if(tub)text(610,1552,'缸位',255)
  if(id==='E1')text(575,1655,'坐洗位',207)
  const mid=2380-pass/2
  path('M1440 '+(2380-pass)+'h140m-70 0V2380m-70 0h140','#a24425',21)
  text(1920,mid,String(pass),215,'#88391e')
  text((x+2170)/2,420,'更衣',247);text((x+2170)/2,1200,'生活柜',221)
  text(3700,990,'独厕',251);text(3860,2180,'洗漱',213)
  text(1070,fold?3750:4280,'次卧',275);if(fold)text(1200,5150,'床已收起',207);text(1710,6715,'主卧',290)
  text(5730,3170,'餐厅',266);text(5780,5330,'客厅',291);text(6080,7830,'南阳台',270)
  path("M700 -710V-1530L548 -1170M700 -1530L852 -1170",ink,37);text(700,-1770,'北',210)
 }
 return s+'</svg>'
}
