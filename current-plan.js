// 单位 mm。总图以北侧餐厅墙为 y=0，西墙为 x=0。卫浴切换时保留次卧门线。
window.drawCurrentPlan = function({mini=false,room="all",tub=true,fold=false,route=false}={}){
 const W="#273e36",paper="#fffcf3",teal="#577f78",wood="#bd8357",pale="#ebc59f",ink="#193c33",sand="#f0e2c9",aqua="#d3e8e3",line="#a97b50"
 let s='<svg viewBox="-350 -2110 8610 11160" xmlns="http://www.w3.org/2000/svg" role="'+(mini?'img':'group')+'" aria-label="当前全屋平面示意，上北下南"><defs><pattern id="tile" width="650" height="650" patternUnits="userSpaceOnUse"><path d="M650 0H0V650" stroke="#ccbda2" stroke-width="9" opacity=".38" fill="none"/></pattern></defs>'
 const path=(d,c,w,fill="none",dash="")=>s+='<path d="'+d+'" fill="'+fill+'" stroke="'+c+'" stroke-width="'+w+'" stroke-linejoin="round" stroke-dasharray="'+dash+'"/>'
 const box=(x,y,w,h,f=W,r=0,c="none",z=10)=>s+='<rect x="'+x+'" y="'+y+'" width="'+w+'" height="'+h+'" rx="'+r+'" fill="'+f+'" stroke="'+c+'" stroke-width="'+z+'"/>'
 const oval=(x,y,r,f,c="none",z=12)=>s+='<circle cx="'+x+'" cy="'+y+'" r="'+r+'" fill="'+f+'" stroke="'+c+'" stroke-width="'+z+'"/>'
 const text=(x,y,t,size=220,c=ink,stroke=paper)=>{if(!mini)s+='<text x="'+x+'" y="'+y+'" font-size="'+size+'" dy=".35em" stroke="'+stroke+'" paint-order="stroke" stroke-width="46" stroke-linejoin="round" text-anchor="middle" fill="'+c+'" font-weight="650">'+t+'</text>'}
 const bed=(x,y,w,h,vertical=false)=>{
  box(x,y,w,h,wood,38);box(x+36,y+36,w-72,h-72,paper,49)
  if(vertical){box(x+56,y+56,w-112,h-530,'#aec5b6',54);box(x+64,y+h-453,w-128,91,'#d2dec9',20);for(let i=0;i<2;i++)box(x+95+i*w/2,y+h-323,w/2-180,238,"#f0e4ce",70)}
  else{box(x+495,y+55,w-550,h-110,pale,54);box(x+436,y+55,120,h-110,'#f8dabe',20);for(let i=0;i<2;i++)box(x+86,y+112+i*h/2,314,h/2-186,"#e9dfce",68)}
 }
 const robe=(x,y,w,h,k=3)=>{box(x,y,w,h,wood,14);for(let i=0;i<k;i++){let a=w>h;box(x+13+(a?i*w/k:0),y+13+(a?0:i*h/k),(a?w/k:w)-26,(a?h:h/k)-26,"#d6a477",6)}}
 const wet=tub?1230:1150, bottom=tub?1900:1550, base=bottom+120, x=wet+120
 path("M0 0H2190V-1574H6638V0H7870V8443H4294V8391H0Z","none",0,"#f6eddb")
 box(0,base,1200,5500-base,sand);box(0,2500,2400,2880,sand);box(0,5500,4174,2891,sand)
 box(2190,-1574,4448,1574,"#ece7d6");box(4360,0,2198,1500,"#ece7d6");box(4294,7271,3576,1172,"#dbe4ce")
 box(0,0,4160,2380,"#e9ebe0");box(0,base,1200,2380-base,sand)
 path("M0 0H2190V-1574H6638V0H7870V8443H4294V8391H0Z","none",0,"url(#tile)")
 // 北侧洗烘、厨房和入户
 for(const [l,w] of [[2190,650],[2840,650],[3490,800],[4290,410],[4700,800],[5500,1058]])box(l+8,-1566,w-16,634,pale,16,line,12)
 for(let l of [2515,3165]){oval(l,-1250,218,paper,line);oval(l,-1250,153,'#a0bfb6')}
 box(4770,-1490,660,446,teal,85);box(4810,-1450,580,366,aqua,57);box(5958,-925,600,2425,pale,16,line,12)
 box(4360,0,600,800,wood,15);for(let a of [200,600])oval(4660,a,130,W)
 box(4360,800,680,700,'#919d90',26);path('M4360 -913V-10M5050 1500H5950',teal,25,'none','57 39')
 path("M7870 580L7538 1080V2350H7870Z",line,12,wood)
 // 卫浴与柜前
 box(0,0,wet,bottom,'#b5d9d2');box(x,0,2170-x,850,"#f5d3ad")
 for(const j of [300,tub?900:1160]){box(0,j-13,150,26,teal);oval(178,j,75,paper,teal)}
 if(tub){box(0,1200,wet,700,teal,65);box(68,1268,wet-136,564,'#e7f4ee',90)}
 box(x,850,2170-x,700,wood,17);box(2170,850,20,700);box(3260,120,900,1200,aqua)
 box(3485,120,450,700,paper,210);box(3485,120,450,164,teal,17)
 box(3610,1460,550,1500,teal,24);box(3650,1500,330,1420,aqua,112)
 for(const y of [1825,2595])box(3910,y-25,154,50,wood)
 path("M2170 0V850","#994565",26,"none","55 29")
 path("M"+(wet+60)+" 50V800M3170 520V1320",teal,24,"none","50 32")
 ;[[wet,0,120,50],[wet,800,120,bottom-800],[0,bottom,x,120],[x,1550,2190-x,120],[1200,base,120,2380-base],[1200,2380,220,120],[2320,2380,200,120],[2400,2500,120,2880],[3090,0,1070,120],[3090,120,170,400],[3090,1320,1070,120],[4160,0,200,2980],[3760,2980,600,200],[3574,4180,720,120],[4174,4300,120,4091],[0,5380,2579,120],[3479,5380,695,120]].forEach(z=>box(...z))
 // 两卧与门洞
 robe(30,base,1100,550);bed(200,fold?4930:3530,2150,fold?450:1850,true)
 if(fold)box(205,4930,2140,445,wood,28)
 path('M1420 2500A900 900 0 0 0 2320 3400M3479 5500A900 900 0 0 1 2579 6400',line,19,'none','44 33')
 path('M2320 2500V3400M2579 5500V6400',wood,48)
 robe(3574,4300,600,1200);robe(3574,5540,600,2800,7)
 bed(0,5870,2090,1810);box(0,7710,420,680,wood,28);oval(668,8050,166,"#cd7146")
 path('M1264 8391L1470 8750H2700L2911 8391',W,75,"#eadac2")
 // 餐桌定位，琴和沙发沿东墙，电视在西墙
 for(const y of [2460,3900])box(5535,y-205,450,410,pale,105,line)
 oval(5760,3180,500,wood);oval(5760,3180,459,'#ddb58a')
 box(7120,2500,650,1550,'#654335',27);box(7105,2600,205,1350,paper,12)
 for(let i=0;i<22;i++)box(7200,2613+60*i,100,24,W)
 box(6970,2998,300,554,"#835c44",35)
 box(6720,4200,1050,2100,"#343b36",119)
 for(let i=0;i<2;i++)box(6770,4330+i*940,734,914,'#555b52',97)
 box(4324,4390,535,1720,'#bbad9280',30);box(4497,4400,128,1700,W,30)
 for(const y of [4610,5890])box(4352,y,462,73,'#6c756c',21)
 // 墙线、窗、阳台，入户门外开
 path("M0 3166V0H2190V-1574H6638V0H6930M7780 0H7870V8443H4294V8391H2911M1264 8391H0V4630",W,133)
 path('M6930 0A850 850 0 0 1 7780 -850',line,19,'none','40 36');path("M7780 0V-850",wood,46)
 path("M0 3166V4630M4294 7271H7870M2190 -820V-202",teal,48);path('M30 3166V4630M4294 7335H7870',teal,15)
 path("M4350 8350H7800",teal,16)
 if(!mini){
  const areas={
   entry:'M6650 0H7870V2380H6650Z',
   kitchen:'M2190 -1574H6638V1500H4360V0H2190Z',
   living:'M4360 1500H6620V2380H7870V7271H4294V3180H4360Z',
   wash:'M0 0H4160V2980H3540V1550H'+x+'V'+bottom+'H0Z',
   guest:'M0 '+base+'H1200V2500H2400V5380H0Z',
   main:'M0 5500H3574V4300H4174V8391H0Z',
   balcony:'M4294 7271H7870V8443H4294Z'
  }
  if(route){
   const trace='M5340 2600L4700 2600Q4490 2600 4490 2890V3440Q4490 3660 4230 3660H3170Q2870 3660 2870 3350V2480Q2870 2130 2650 1930V-320Q2650 -490 2840 -490H5340Q5580 -490 5580 -270V1810Q5580 1980 5400 1980H5110V2380L5340 2600Z'
   path(trace,paper,94);path(trace,"#ac4825",54,'none','100 41')
   for(const a of ['M2450 1050L2650 800L2850 1050','M3650 -660L3890 -490L3650 -320','M5390 720L5580 948L5770 720','M3640 3470L3360 3660L3640 3850'])path(a,'#ac4825',74)
  }
  for(const r of window.homeStatus.rooms.slice(1)){
   const active=room===r.id
   s+='<a href="#'+r.id+'" class="zone'+(active?' chosen':'')+'" aria-label="查看'+r.name+'"><path d="'+areas[r.id]+'"/></a>'
  }
  text(3190,-525,'家政',267);text(5510,534,'厨房',265);text(7260,1110,'玄关',261)
  text(656,597,'双淋浴',244);if(tub)text(610,1552,'缸位',255)
  text((x+2170)/2,420,'更衣',247);text((x+2170)/2,1200,'生活柜',221)
  text(3700,990,'独厕',251);text(3680,2180,'洗漱',246)
  text(1210,4090,'次卧',278);text(1710,6715,'主卧',290)
  text(5730,3170,'餐厅',266);text(5780,5330,'客厅',291);text(6080,7830,'南阳台',270)
  path("M700 -710V-1530L548 -1170M700 -1530L852 -1170",ink,37);text(700,-1770,'北',210)
 }
 return s+'</svg>'
}
