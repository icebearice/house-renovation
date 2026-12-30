// Only the whole-home reader opts into these layers. Archived studies keep their coordinates.
window.schemeDrawings = (() => {
  const {layout} = window.houseSchemes
  const {north,cuts,counter,dishwasher,slim,buffet,fridge,cleaner,sink} = layout
  const ink='#263f39', green='#106c5c', rust='#9b482a'
  const rect = (box,[x,y,x2,y2],fill,r=0,stroke='none')=>box(x,y,x2-x,y2-y,fill,r,stroke)
  function kitchen({box,oval,path,layer},opt){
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
        box(x,-1479,width,460,ink,22)
        for(const n of [.25,.75])oval(x+width*n,-1249,131,'#52635d','#fffcf3',13)
      }
      if(i===3){
        box(x,-1489,width,480,'#dff2ee',34,'#537d72')
        path('M6033 -1574v163',ink,24)
      }
      x+=width
    }
    const glass=d=>{path(d,'#c4ebe8',51);path(d,'#006e78',23,'none','59 28')}
    glass('M3525 -924V-120M2190 0H3090M5758 0H6558')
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
    rect(box,dishwasher,'#91b5ab',6,ink)
    box(4960,0,50,650,'#88583e')
    box(5010,0,748,650,'#c6cfc9',0,'#748579')
    path('M4360 650H5758','#9c633e',12,'none','29 20')
    if(daily)for(const x of layout.stools)path('M'+(x-200)+' 850V700Q'+(x-200)+' 670 '+(x-170)+' 670h340q30 0 30 30v150','#975d3a',12,'none','23 18')
    path('M4610 850H5758',green,27)
    rect(box,slim,'#e3b483',8)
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
        const y=sy-250
        path('M4760 '+y+'v500h998v-500M5259 '+y+'v500',green,11,'none','33 21')
      }
    }
    rect(box,buffet,'#bd8357',9)
    rect(box,fridge,'#96aaa4',15,ink)
    path('M7320 2105v850m0 -425h95',ink,21)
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
    const b=opt.scheme==='B'
    if(b&&['kitchen','entry','dining'].includes(key)){
      item(slim,'北段成品柜','450 × 250')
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
        word(6033,-1249,'水槽',132);word(4650,200,'洗碗机',120)
        tag(5385,300,'横台','1398×850',127)
        word(3930,1580,'清洁柜',122)
        V(-924,0,6320,6320,'924',141)
        H(5758,6558,102,102,'入口 800',117)
        H(4610,5758,850,744,'露出 1148',112)
        item(dishwasher,'洗碗机预留','600 × 650')
        item([5010,0,5758,650],'横台东段下 · 试放微波炉','748 × 650')
        item([4610,650,5758,850],'露出 1148 · 双人分席 × 腿位','998 × 200')
        item(fridge,'嵌入式冰箱试位','850 × 600')
        item(cleaner,'清洁柜试嵌','350 × 650')
        item([3560,-924,6558,0],'厨房走道',924)
        let start=north[0]
        cuts.forEach((w,i)=>{
          item([start,-1574,start+w,-924],['灶左出餐','齐平灶面','直线切配','单槽外框','槽右留边'][i],w)
          start+=w
        })
        group('北排 · 从西到东',['工作面','2998 × 650'],['灶左出餐',438],['灶面外廓','860 × 460'],['切配直段',800],['大单槽外框','750 × 480'],['槽右余边',150],['工作面暂高',840])
        group('横台和入口',['灶前走道',924],['右侧入口目标 · 未扣框',800],['横台平面','1398 × 850'],['横台暂高',900],['洗碗机预留','600 × 650'],['南侧腿位',200],['无遮挡直边',1148],['双人分席','998 · 每席 499'],['预留肘位',150],['玻璃收扇及框宽','待选型'])
        group('门外衔接',['北段成品柜 · 长 × 深','450 × 250'],['南段成品柜 · 长 × 深','1000 × 400'],['玄关柜到冰箱',30],['冰箱到琴',30],['冰箱 · 宽 × 深','850 × 600'],['洗漱侧清洁柜','350 × 650'])
        group('电器位置 · 试放',['微波炉','横台东段下'],['饭煲、空气炸锅','横台靠厨房侧'],['咖啡机、饮水设备','南段深柜'])
      }else{
        word(3900,-1249,'清洁',132);word(4670,-1249,'出餐',132);word(5409,-1249,'灶');word(6233,-1249,'转角',132)
        word(6233,-557,'切配',132);word(6233,51,'单槽',132);word(6233,941,'纵台',142,ink,-90)
        word(4660,232,'高柜',129)
        V(-924,-324,6558,6725);V(-324,426,6558,6725);V(426,1456,6558,6725)
        H(4960,5908,350,350,'走道 948',127);H(5040,5908,1556,1720,'入口 868',116)
      }
      word(b?7585:4660,b?2530:1031,'冰箱',137,ink,-90)
      word(4560,b?1776:2430,b?'深柜':'餐边柜',132,ink,-90)
      if(b)word(4485,1075,'薄柜',114,ink,-90)
      word(meal.x,meal.y,meal.folded?'折叠桌':'圆桌',151)
      if(b)item(buffet,'南段成品柜','1000 × 400')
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
      H(6850,7700,-830,-985);H(7470,7870,2075,b?1975:2220)
      V(0,2075,7870,8200)
      V(0,750,7870,8035);V(750,1300,7870,8035);V(1300,1575,7870,8035);V(1575,2075,7870,8035);V(2075,piano.top,7870,8035)
      if(b){V(2105,2955,7870,8200);item(fridge,'玄关旁冰箱 · 朝西','850 × 600');word(7660,3500,'钢琴',129,ink,-90)}
      word(7180,340,'入户 ↓',125)
      word(7660,1025,'随手台',108,ink,-90);word(7660,1437,'鞋柜',95,ink,-90);word(7660,1825,'长挂',106,ink,-90)
      word(4560,b?1776:2430,b?'深柜':'餐边柜',114,ink,-90)
      word(b?7585:4660,b?2530:1030,'冰箱',117,ink,-90)
      if(b){word(5050,243,'横台',144);word(6160,118,'厨房口',111)}
      else{word(6233,941,'纵台',126,ink,-90);H(6558,7470,900,900)}
      tag(meal.x,meal.y,'餐桌',b?meal.length+'×800':meal.folded?'1200×900':'Ø 1200',125)
      const corner=meal.distance(7470,2075)
      if(b){
        if(dims){diagonal(corner.from,corner.to);word(6555,2095,corner.mm,109,rust)}
      }
      if(b)H(meal.seats[2][2],7270,2730,2730,7270-meal.seats[2][2],121)
      else if(dims){diagonal(corner.from,corner.to);word(7045,2290,corner.mm,120,rust)}
      group('入户至餐桌',['入户门洞暂估',850],['玄关柜长 × 深','2075 × 400'],['桌心距入户线',meal.y],b&&['东北椅至玄关柜',Math.round(Math.hypot(7470-meal.seats[2][2],meal.seats[2][1]-2075))],['桌沿至玄关柜角 · 斜距约',corner.mm],[b?'柜尾至琴 · 含冰箱':'柜尾至琴 · 沿墙',piano.top-2075],b&&['冰箱至两侧各留',30],b&&['冰箱正面至桌沿',1270],b&&['冰箱至东北椅背',meal.fridgeBack])
      group('玄关柜沿墙分段',['门边含镜槽',750],['侧抽镜槽',90],['随手台外宽 / 内净','550 / 514'],['通高鞋柜外宽 / 内净','275 / 239'],['长挂区',500])
    }
    if(key==='dining'){
      view([3740,0,7870,4800],[275,275,340,130],140,48)
      H(4360,7870,0,-128,'墙到墙 3510')
      V(piano.top,piano.bottom,7870,8080)
      tag(meal.x,meal.y,b?'伸缩':meal.folded?'折叠':'圆桌',b?meal.length+'×800':meal.folded?'1200×900':'Ø 1200',142)
      word(4560,b?1776:2430,b?'深柜':'成品餐边柜',122,ink,-90)
      word(b?7585:4660,b?2530:1031,'冰箱',130,ink,-90)
      word(7670,1420,'玄关柜',122,ink,-90)
      word(7660,b?3630:3250,'钢琴',129,ink,-90)
      word(7005,300,'入户 ↓',125);word(4000,3080,'L 柱',103)
      if(b){
        tag(5050,307,'横台','1398 × 850',139)
        word(6160,146,'厨房口',114)
        word(4485,1075,'薄柜',110,ink,-90)
        H(4610,5758,850,744,'露出 1148',105)
        group('横台与成品柜 · 同背线',['北段 · 长 × 深','450 × 250'],['南段 · 长 × 深','1000 × 400'],['无遮挡直边',1148],['两人分席','998 · 每席 499'],['左侧另留',150])
        item(fridge,'嵌入冰箱','850 × 600');item(counter,'横台','1398 × 850')
        const f=window.houseSchemes.barFit(opt),g=window.fixedDiningB.gaps
        if(dims){
          word(5700,(meal.end+meal.north)/2,meal.table,116,green)
          word(6300,756,meal.label,115,green)
          word(6590,2195,meal.nearNorth.mm,108,rust)
          word((6845+meal.seats[2][2])/2,2852,meal.nearSouth.mm,101,rust)
          H(meal.seats[2][2],7270,2635,2635,meal.fridgeBack,109)
          H(meal.seats[3][2],7220,3330,3330,meal.pianoBack,112)
          H(4360,meal.seats[0][0],2700,2700,meal.westBack,95)
          if(piano.lane&&!opt.paired)word(6970,900,'试走 600',105,green)
        }
        group('桌位放样 · 两处错开用',['吧台南沿到桌北端',g.span],['桌沿到玄关柜角 · 约',g.toEntry],['台沿到'+(f.stowed?'凳脚':'人背'),f.barDepth],['两者之间余量',f.chair],['餐椅外露',f.exposed])
        group('用餐 · '+f.label,['餐桌 / 吧台人数',f.dining?'4 / 0':f.stowed?'0 / 0':'0 / 2'],['餐椅推入桌下 · 试算',f.tuck],
          ['吧凳含脚踏','400 × 400'],['两凳脚踏间距',f.between],['左凳至厚柜侧边',f.left],['每席坐人占深',layout.seatDepth],
          f.stowed&&['推入后外露',220],[f.stowed?'收凳至桌北端':'人背至桌北端',f.chair],!f.stowed&&['凳脚至桌北端',f.foot],['空椅推 300 · 人凳退 100 后余',window.fixedDiningB.use('pull').chair])
        group('冰箱扫区 · 两扇各 425',['机身外廓','850 × 600'],['玄关柜与冰箱之间',30],
          ['北扇至桌沿 · 全程最近',g.north.mm],['北扇至桌沿 · 开 90°',g.fully.mm],['北扇至东北椅 · 最近',f.nearNorth.mm],
          ['南扇至桌沿 · 最近',g.south.mm],['南扇至东北椅 · 最近',f.nearSouth.mm],['南扇至东南椅 · 最近',f.southEast.mm],['椅背至关门冰箱',f.fridgeBack],['椅背至琴身',f.pianoBack],['关门后冰箱正面至桌沿',g.fridge])
      }else{
        word(6230,941,'纵台',124,ink,-90);word(4660,250,'电器柜',115)
        V(1556,meal.north,5380,5380,724,119)
      }
      if(!b){
        word(meal.west-280,meal.y,'西座',109);word(meal.x,meal.south+250,'南座',119)
        if(dims){
          H(4760,meal.west,meal.y,meal.y-385,meal.west-4760,124)
          word(6930,2250,'柜角 '+meal.distance(7470,2075).mm,102,rust)
        }
      }
      word(couch.front+485,b?4680:4490,'沙发',126);word(4570,4480,'电视车',123,ink,-90)
      V(meal.south,couch.top,meal.x,b?5850:6470)
      group(b?meal.dining?'餐桌 · 东西各两人':'餐桌 · 四把空椅':'餐桌 · 西南各一人',['桌面',b?meal.length+' × 800':meal.folded?'1200 × 900':'Ø 1200'],['桌心距入户线',meal.y],['桌心距东墙',7870-meal.x],['桌南沿至沙发 · 纵向',couch.top-meal.south],
        b&&['西椅背距柱面',meal.westBack],b&&['椅宽 × 占深','450 × 500'],b&&['南北椅间隔',50],
        !b&&['西座 · 柜面至桌沿',meal.west-4760],!b&&['椅背至柜面 · 不通行',meal.west-5260],['南座至沙发 · 纵向',couch.top-meal.seats[1][3]])
      group('东侧家具',['钢琴外廓',piano.body],['桌沿至玄关柜角 · 斜距约',meal.distance(7470,2075).mm],['桌沿至琴身北角 · 斜距约',meal.distance(piano.front,piano.top).mm],['桌沿至凳角 · '+piano.name,piano.clearance],b&&['东南椅至琴凳 · 最近',meal.benchGap(piano.left,piano.north)],b&&['东侧 600 宽试走',piano.lane?'南移收凳 · 余量小':'受限或待核'])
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
