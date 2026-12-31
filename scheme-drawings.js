// Only the whole-home reader opts into these layers. Archived studies keep their coordinates.
window.schemeDrawings = (() => {
  const {layout} = window.houseSchemes
  const {north,cuts,counter,dishwasher,buffet,cleaner,sink} = layout
  const ink='#263f39', green='#106c5c', rust='#9b482a'
  const rect = (box,[x,y,x2,y2],fill,r=0,stroke='none')=>box(x,y,x2-x,y2-y,fill,r,stroke)
  function kitchen({box,oval,path,layer},opt){
    const fridge=layout.fridge
    const {stowed:daily,sy}=window.fixedDiningB.use(opt.scene)
    for(const x of [2190,2840]){
      box(x,-1574,650,650,'#ebc59f',9,'#a97b50')
      oval(x+325,-1250,218,'#fffcf3','#a97b50')
      oval(x+325,-1250,153,'#a0bfb6')
    }
    box(3490,-1574,70,650,ink)
    rect(box,north,'#d4d6cb',0,ink)
    let x=north[0]
    for(const [i,width] of cuts.entries()){
      if(i===0||i===2)box(x,-1574,width,650,i?'#f7d9a3':'#eac392',0,'#ae8761')
      if(i===1){
        box(x,-1504,width,510,ink,22)
        path('M3998 -1479H4858V-1019H3998Z','#d1e5dd',7,'none','20 16')
        oval(4428,-1249,82,'#52635d','#fffcf3',9)
        for(const n of [.19,.81])oval(x+width*n,-1249,131,'#52635d','#fffcf3',13)
      }
      if(i===3){
        box(x,-1489,width,480,'#dff2ee',34,'#537d72')
        path('M6033 -1574v163',ink,24)
      }
      x+=width
    }
    const glass=d=>{path(d,'#c4ebe8',51);path(d,'#006e78',23,'none','59 28')}
    glass('M3525 -924V-120M2190 0H3090M5758 -24H6558')
    path('M3525 -120V0','#765383',16,'none','23 16')
    // Stowed stools sit behind the countertop lip in plan. Dashed outlines show the hidden part.
    const stools=()=>{
      for(const x of layout.stools){
        box(x-200,sy-200,400,400,'#eed6b6',76,'#865732')
        oval(x,sy,162,'#af7049','#734a35',12)
        oval(x,sy,126,'#c58b5e','#e2b58a',8)
      }
    }
    if(daily)stools()
    rect(box,counter,'#ced2cc',8,'#6b827b')
    box(4360,-24,1398,600,'#bacdc6',5,'#6b827b')
    path('M4360 576H5758','#9c633e',12,'none','29 20')
    if(daily)for(const x of layout.stools)path('M'+(x-200)+' 826V626Q'+(x-200)+' 596 '+(x-170)+' 596h340q30 0 30 30v200','#975d3a',12,'none','23 18')
    path('M4760 826H5758',green,27)

    if(!daily){
      stools()
      for(const x of layout.stools){
        layer('<g data-bar-person="'+x+'">')
        const pull=sy-1100
        path('M'+(x-130)+' '+(1110+pull)+'q-61 -80 -30 -226M'+(x+130)+' '+(1110+pull)+'q61 -80 30 -226',green,53)
        box(x-168,978+pull,336,248,green,117)
        oval(x,sy,111,'#ffecd5')
        oval(x,sy,97,ink)
        for(const offset of [-160,160])oval(x+offset,879+pull,31,'#eab78a')
        layer('</g>')
      }
      if(opt.dims!==false&&opt.room==='dining'){
        const y=sy-200
        path('M4760 '+y+'v400h998v-400',green,11,'none','33 21')
      }
    }
    rect(box,layout.rack,'#996642',10)
    box(4408,25,265,362,'#fcf6e3',48,ink)
    box(4465,59,150,56,ink,11)
    rect(box,layout.cups,'#986b47',8)
    for(const y of [473,606,739])oval(4445,y,46,'#fff5d7',ink,6)
    rect(box,buffet,'#bd8357',9)
    rect(box,fridge,'#96aaa4',15,ink)
    path('M'+(fridge[2]-45)+' 2280v900m0 -450h-95',ink,21)
  }
  function basin({box,oval,path}){
    rect(box,sink,'#577f78',18)
    box(3649,1799,472,1122,'#d3e8e3',28)
    rect(box,cleaner,'#efba78',0,'#a25a2d')
    path('M3621 1410v350M4250 1410v350',rust,17)
    for(const y of [2060,2660])oval(4060,y,32,'#9d532b')
  }
  // Aligned details use the union of both footprints, incl. the fridge outside the kitchen.
  function detail(key,tools){
    const {opt,diagonal,view,basinFrame,word,tag,H,V,item,group,zone,meal,piano,west,couch,dims}=tools
    const b=opt.scheme==='B',fridge=layout.fridge,entry=b?layout.entryEnd:2075
    if(b&&['kitchen','entry','dining'].includes(key)){
      item(buffet,'餐边柜','1400 × 400 试排')
      const cy=meal.sy
      for(const x of layout.stools)item([x-200,cy-200,x+200,cy+200],meal.stowed?'吧凳收起 · 外露 220':'吧凳含脚踏 · 试排','400 × 400')
    }
    if(key==='kitchen'){
      view([2190,-1574,7870,4050],[195,538,180,140],147,38)
      H(2190,b?3490:4290,-1574,-1790)
      H(b?3560:4360,6558,-1574,-1980)
      const segments=b?cuts:[619,860,719]
      let x=b?3560:4360
      for(const n of segments){
        if(n===150){
          H(x,x+n,-1574,-1740,'',123)
          if(dims)word(x+n+186,-1740,n,122,rust)
        }else H(x,x+n,-1574,-1740,n,123)
        x+=n
      }
      word(2515,-1249,'双口',126);word(3165,-1249,'洗烘',126)
      word(2800,-550,'家政',153)
      word(2720,2170,'洗漱区',145)
      word(7170,242,'入户 ↓',136)
      word(7660,1370,'玄关柜',130,ink,-90)
      word(7660,b?3510:3210,'钢琴',134,ink,-90)
      zone('utility',[2190,-1574,3490,0]);zone('basin',[3500,1410,4310,2960])
      if(b){
        word(3780,-1249,'出餐',122);word(4428,-1249,'灶');word(5258,-1249,'切配')
        word(6033,-1249,'水槽',132);word(5358,-1033,'下置洗碗机',93)
        tag(5059,190,'横台','1398×850',127)
        word(3930,1580,'清洁柜',122)
        V(-924,-24,6320,6320,'900',141)
        H(5758,6558,102,102,'入口 800',117)
        V(826,2226,4360,4408,1400,114);V(2280,3180,4360,4408,900,114)
        item(dishwasher,'切配下洗碗机 · 宽 × 机深','600 × 575')
        item([4360,-24,5158,576],'万能台 · 微波炉预留格与抽屉 · 外宽','798 × 600')
        item([5158,-24,5758,576],'万能台 · 160 L 消毒柜试排','600 × 600')
        item(layout.rack,'上饭煲下炸锅 · 朝北','320 × 380')
        item(layout.cups,'杯架朝东 · 高 400','130 × 400')
        item([4760,576,5758,826],'两人吧位 · 台下腿深','250')
        item(fridge,'600 L 法式机位','900 × '+meal.depth)
        item(cleaner,'清洁柜试嵌','350 × 650')
        item([3560,-924,6558,-24],'厨房走道',900)
        let start=north[0]
        cuts.forEach((w,i)=>{
          item([start,-1574,start+w,-924],['灶左出餐','K10 灶面','直线切配','单槽外框','槽右留边'][i],w)
          start+=w
        })
        group('北排 · 台面从西到东',['工作面','2998 × 650'],['灶左出餐',388],['K10 面板','960 × 510'],['直角开孔','860 × 460'],['切配直段',750],['大单槽外框','750 × 480'],['槽右余边',150],['工作面暂高','860 / 865 / 870'])
        group('北排下柜 · 从西到东',['抽屉',468],['灶下收纳',800],['拉篮',230],['洗碗机净位',600],['水槽柜',900],['消毒柜改试横台下','160 L'])
        group('横台和入口',['灶前走道',900],['右侧入口目标 · 未扣框',800],['横台平面','1398 × 850'],['横台暂高',900],['柜深',600],['南侧腿位 · 暂定',250],['吧位','两席共 998'],['玻璃收扇及框宽','待选型'])
        group('门外衔接',['600 L 机位 · 沿墙 × 深','900 × '+meal.depth],['餐边柜 · 试排','1400 × 400'],['墙上层板 · 试深 180','900 / 600'],['收口和安装缝共余',54],['柜尾到琴',piano.top-entry],['洗漱侧清洁柜','350 × 650'])
        group('电器位置 · 试放',['西段微波炉格 / 抽屉','外宽 798'],['东段消毒柜','外宽 600'],['朝北 · 饭煲上炸锅下','320 × 380'],['架背 / 北沿留量','20 / 40'],['饭煲合盖顶 · 试算',1654],['抽篮试拉 350 · 过道余',590],['杯架朝东','400 × 130 × 400'],['东侧连续空台','1058 × 850'],['咖啡、磨豆、饮水','餐边柜'],['小厨宝 · 预留','槽柜内'])
      }else{
        word(3900,-1249,'清洁',132);word(4670,-1249,'出餐',132);word(5409,-1249,'灶');word(6233,-1249,'转角',132)
        word(6233,-557,'切配',132);word(6233,51,'单槽',132);word(6233,941,'纵台',142,ink,-90)
        word(4660,232,'高柜',129)
        V(-924,-324,6558,6725);V(-324,426,6558,6725);V(426,1456,6558,6725)
        H(4960,5908,350,350,'走道 948',127);H(5040,5908,1556,1720,'入口 868',116)
      }
      word(4660,b?2730:1031,b&&dims?'600 L':'冰箱',137,ink,-90)
      word(4560,b?1510:2430,b?'餐边柜':'餐边柜',132,ink,-90)

      word(meal.x,meal.y,b?'伸缩桌':meal.folded?'折叠桌':'圆桌',151)

    }
    if(key==='utility'){
      view([1440,-1574,4460,1760],[258,355,215,177],116,40)
      for(const [x,n] of [[2190,650],[2840,650],[3490,b?70:800]])H(x,x+n,-1574,-1742)
      word(2515,-1249,'双口');word(3165,-1249,'洗烘');word(3900,-1249,b?'出餐':'清洁')
      word(2700,-550,'家政');word(3700,710,'独厕');word(b?3890:3920,-550,'厨房 →',110)
      V(-924,0,2190,1970,'拟建 924');V(-924,-120,3210,3210,'原墙 804')
      H(2190,3090,0,159,'墙口 900');word(2600,1050,'卫浴',122)
      zone('wash',[1430,540,3060,1410])
      group('家政 · 西至东',['家政排柜',b?'1300 × 650':'2100 × 650'],['洗衣列','650 × 650'],['洗烘列','650 × 650'],b?['分隔构造 · 待核',70]:['清洁柜宽',800],b&&['清洁柜移到洗漱台','350 × 650'])
      group('柜前通行 · 东西向',['原墙位 · 1454 − 650',804],['拟建墙位 · 1574 − 650',924],['南移量 · 待确认',120],['西窗跨度','待复尺'])
    }
    if(key==='entry'){
      view([4360,-850,7870,4050],[153,255,445,180],124,38)
      H(6850,7700,-830,-985);H(7470,7870,entry,b?620:2220)
      V(0,entry,7870,8200)
      V(0,750,7870,8035);V(750,1300,7870,8035);V(1300,1575,7870,8035);V(1575,2075,7870,8035)
      if(b){
        V(2075,entry,7870,8035)
        word(7660,2337,'层板',106,ink,-90)
        H(5758,7470,700,700,'入户后 1712',108)
        if(dims){diagonal([7640,2620],[7220,2510]);word(6980,2500,'留缝 41',98,rust)}
      }else V(entry,piano.top,7870,8035)
      if(b){item(fridge,'600 L 法式机位 · 朝东','900 × '+meal.depth);word(7660,3200,'钢琴',129,ink,-90)}
      word(7180,340,'入户 ↓',125)
      word(7660,1025,'随手台',108,ink,-90);word(7660,1437,'鞋柜',95,ink,-90);word(7660,1825,b?'挂衣':'长挂',106,ink,-90)
      word(4560,b?1510:2430,b?'餐边柜':'餐边柜',114,ink,-90)
      word(4660,b?2730:1030,b&&dims?'600 L':'冰箱',117,ink,-90)
      if(b){word(5050,243,'横台',144);word(6160,118,'厨房口',111)}
      else{word(6233,941,'纵台',126,ink,-90);H(6558,7470,900,900)}
      tag(meal.x,meal.y,'餐桌',b?meal.length+'×800':meal.folded?'1200×900':'Ø 1200',125)
      const corner=meal.distance(7470,entry)
      if(b){H(meal.seats[2][2],7470,1740,1740,meal.entryBack,112);if(dims)word(5820,2940,meal.doorGap<0?'上门受挡':'上门余 '+meal.doorGap,101,rust)}
      else if(dims){diagonal(corner.from,corner.to);word(7045,2290,corner.mm,120,rust)}
      group('入户至餐桌',['入户门洞暂估',850],['玄关柜长 × 深',entry+' × 400'],['桌心距入户线',meal.y],b&&['桌东沿至柜面',7470-meal.east],b&&['东北椅至玄关柜',meal.entryBack],['桌沿到柜尾斜距',corner.mm],b&&['入户后至台端',1712],['柜尾至琴 · 沿墙',piano.top-entry],b&&['冰箱深度试排',meal.depth])
      group('玄关柜沿墙分段',['门边含镜槽',750],['侧抽镜槽',90],['随手台外宽 / 内净','550 / 514'],['通高鞋柜外宽 / 内净','275 / 239'],['长挂区',500],b&&['靠琴增设可调层板',525])
    }
    if(key==='dining'){
      view([3740,0,7870,4800],[275,275,340,130],140,48)
      H(4360,7870,0,-128,'墙到墙 3510')
      V(piano.top,piano.bottom,7870,8080)
      tag(meal.x,meal.y,b?'伸缩':meal.folded?'折叠':'圆桌',b?meal.length+'×800':meal.folded?'1200×900':'Ø 1200',142)
      word(4560,b?1510:2430,b?'餐边柜':'成品餐边柜',122,ink,-90)
      word(4660,b?2730:1031,b&&dims?'600 L':'冰箱',130,ink,-90)
      word(7670,1420,'玄关柜',122,ink,-90)
      word(7660,b?3490:3250,'钢琴',129,ink,-90)
      word(7005,300,'入户 ↓',125);word(4000,3080,'L 柱',103)
      if(b){
        tag(5050,170,'横台','1398 × 850',139)
        word(6160,146,'厨房口',114)
        item(fridge,'600 L 法式机位 · 朝东','900 × '+meal.depth);item(counter,'横台','1398 × 850')
        const f=meal,g=window.fixedDiningB.gaps
        if(dims){
          word(6370,709,meal.label,110,green)
          word(6590,965,f.chair<0?'重叠 '+(-f.chair):(f.stowed?'凳后 ':'背后 ')+f.chair,111,f.chair<0?rust:green)
          V(826,2226,4360,4408,1400,114)
          V(2280,3180,4360,4408,900,114)
          H(4760,5758,826,680,998,104)
          V(826,meal.north,5758,5840,g.span,104)
          word(7670,2325,'+525',100,ink,-90);word(8050,2620,'缝 41',92,rust)
          H(f.seats[2][2],7470,1430,1430,f.entryBack,116)
          H(4760,f.seats[0][0],meal.north+350,meal.north+350,f.westBack>=400?f.westBack:'',93)
          word(5230,2990,f.doorGap<0?'上门受挡':'上门余 '+f.doorGap,100,rust)
          H(fridge[2],meal.west,2280,2615,f.frontGap,96)
          word(5240,2815,'椅距 '+f.northClear,95,rust)
          const a=[f.seats[3][2],f.seats[3][3]],z=[Math.max(a[0],piano.left),piano.north]
          diagonal(a,z);word((a[0]+z[0])/2,3150,f.benchGap(...z),107,rust)
        }
        group('西侧 · 北至南',['横台进深',850],['北沿超出墙线',24],['餐边柜 · 试排','1400 × 400'],['墙上层板 · 试深 180','900 / 600'],['收口和安装缝共余',54],['机位宽',900],['墙线至柱南端',3180],['吧位净长 / 每席','998 / 499'])
        group(f.label,['桌北沿至横台',g.span],['餐椅推入',f.tuck],['吧凳含脚踏','400 × 400'],[f.stowed?'收凳至桌北沿':'人背至桌北沿',f.chair<0?'重叠 '+(-f.chair):f.chair],['西椅背到柜',f.westBack],['东北椅至玄关柜',f.entryBack])
        group('冰箱 · 朝东，两扇各 450，试开 90°',['600 L 机位宽 × 深 · 试算','900 × '+f.depth],['上门至桌沿 · 横向',f.doorGap<0?'重叠 '+(-f.doorGap):f.doorGap],['机位与桌纵向重叠',f.overlap],['北扇扫区至西南椅',f.northClear],['南扇扫区至西南椅',f.southClear],['机前至桌沿 · 下抽待核',f.frontGap])
      }else{
        word(6230,941,'纵台',124,ink,-90);word(4660,250,'电器柜',115)
        V(1556,meal.north,5380,5380,724,119)
      }
      if(!b){
        word(meal.west-280,meal.y,'西座',109);word(meal.x,meal.south+250,'南座',119)
        if(dims){
          H(4760,meal.west,meal.y,meal.y-385,meal.west-4760,124)
          word(6930,2250,'柜角 '+meal.distance(7470,entry).mm,102,rust)
        }
      }
      word(couch.front+485,b?4540:4490,'沙发',126);if(!b||!west?.clear)word(4570,4480,'电视车',123,ink,-90)
      V(meal.south,couch.top,meal.x,b?5850:6470)
      group(b?meal.dining?'餐桌 · 东西各两人':'餐桌 · 四把空椅':'餐桌 · 西南各一人',['桌面',b?meal.length+' × 800':meal.folded?'1200 × 900':'Ø 1200'],['桌心距入户线',meal.y],['桌心距东墙',7870-meal.x],['桌南沿至沙发 · 纵向',couch.top-meal.south],
        b&&['椅宽 × 占深','450 × 500'],b&&['南北椅间隔',50],b&&['相对常用桌心北偏 · 试排',30],
        !b&&['西座 · 柜面至桌沿',meal.west-4760],!b&&['椅背至柜面 · 不通行',meal.west-5260],[b?'南排椅至沙发 · 纵向':'南座至沙发 · 纵向',couch.top-meal.seats[1][3]])
      group('东侧家具',['钢琴外廓',piano.body],['桌沿至玄关柜角 · 斜距约',meal.distance(7470,entry).mm],['桌沿至琴身北角 · 斜距约',meal.distance(piano.front,piano.top).mm],['桌沿至凳角 · '+piano.name,piano.clearance],b&&['东南椅至琴身 · 最近斜距',meal.pianoBack],b&&['东南椅至琴凳 · 最近斜距',meal.benchGap(piano.left,piano.north)],b&&['琴凳状态',piano.name])
    }
    if(key==='basin'){
      basinFrame()
      H(3610,4260,1410,1250,650)
      V(1410,1760,4260,4540,350);V(1760,2960,4160,4540,1200)
      V(1760,2060,3465);V(2060,2660,3465);V(2660,2960,3465)
      word(3935,1585,'清洁柜',86);word(3860,2360,'双龙头盆',84,ink,-90)
      word(4260,2760,'柱',80)
      item(cleaner,'清洁柜 · 占长 × 深','350 × 650');item(sink,'双龙头盆主体','1200 × 550')
      group('洗漱与清洁',['总长',1550],['北侧清洁柜 · 占长 × 深','350 × 650'],['清洁柜借深 · 待复核',20],['洗漱台主体长 × 深','1200 × 550'],['加深段 · 长 × 总深','820 × 630'],['柱旁段 · 长 × 总深','380 × 550'],['龙头中心距 · 暂定',600],['龙头至各端',300])
    }
  }
  return {kitchen,basin,detail}
})()
