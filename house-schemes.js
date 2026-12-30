// A scheme is a whole home. Local appliance tests and earlier rounds are not schemes.
window.houseSchemes = (() => {
  const options = {
    A: {name:'U 型厨房', detail:'冰箱在门内', status:'现行主图', source:'厨房 06 A', path:'topics/living/kitchen.html'},
    B: {name:'一字型厨房', detail:'玄关旁冰箱与横台', status:'对照试排', source:'厨房 15 B', path:'topics/living/kitchen-15.html'}
  }
  const parse = value => value==='B'||value==='compare' ? value : 'A'
  const route = (scheme,room='all') => 'current.html?scheme='+parse(scheme)+'&view=plan'+(room==='all'?'#all':'&dims=1#'+room)
  // Corners in plan coordinates, mm. Both drawings use the same datum and furniture.
  const layout = {
    north:[3560,-1574,6558,-924], cuts:[438,860,800,750,150],
    counter:[4360,0,5758,850], dishwasher:[4360,0,4960,650],
    slim:[4360,850,4610,1300], buffet:[4360,1300,4760,2300], stools:[5009.5,5508.5], fridge:window.fixedDiningB.fridge,
    stoolWidth:400, stowedY:870, seatedY:1100, seatDepth:500,
    cleaner:[3610,1410,4260,1760], sink:[3610,1760,4160,2960],
    pianoY:window.fixedDiningB.pianoY, sofaY:window.fixedDiningB.sofaY, tvShift:0, ornament:[4404,6732,4644,6972]
  }
  const study='topics/living/kitchen-15.html'
  const cabinet='topics/living/kitchen-11.html?view=north&hob=1#recess'
  const sources={
    all:study+'?v=extend16#align', kitchen:study+'?v=extend16#align', utility:study+'?v=extend16#laundry',
    dining:study+'?v=extend16#daily', entry:'topics/living/foyer-04.html?v=extend16', hall:study+'?v=extend16#livingB',
    living:study+'?v=extend16#livingB', balcony:study+'?v=extend16#livingB', basin:cabinet, wash:cabinet
  }
  // Keep the room, its discussion and the two sides of each comparison together.
  // An absent override means the room uses the shared layout with the selected bath trial.
  const differences = {
    all:{
      title:'从厨房到客厅，哪一段变宽了？',
      A:'U 型围合，食材从门内冰箱直接上纵台。餐桌靠近客厅。',
      B:'沿北墙洗切炒。冰箱放到玄关旁，横台朝餐厅，保留伸缩桌四席。',
      trial:'北排左灶右槽，横台北沿齐拟建墙，冰箱在玄关柜与钢琴之间，朝西开门。餐桌长边朝南北，常用 1200 × 800，向北加长到 1600。四人吃饭收吧凳，两人坐吧台时推入空餐椅。清洁柜试移到洗漱台北端，两卧沿用原位。钢琴、沙发向阳台移 605，电视车不动。',
      next:'同时试走厨房右口与餐桌东侧，检查冰箱开门、东南椅起身和吧台离席。北侧合图 4368 与旧量 4261 相差 107，需先复核两端。',
      rows:[['厨房走道','948','924'],['入口图示宽','868','800 目标'],['直线切配','600','800'],['桌心距入户线','2880','2900'],['桌南沿至沙发 · 纵向','720','1065']],
      note:'两案共用外墙、柱梁和客厅开间。先看厨房，再看餐厅、过道和洗漱台。入口尚未扣门框。'
    },
    kitchen:{
      title:'冰箱放哪边，切配和出餐就怎么变',
      A:'冰箱在门内，切配直段接转角。灶左 619 可并排放两只直径 260 的盘子。',
      B:'冰箱靠玄关，北排整段同高。切配加宽到 800，灶左 438 改为前后放盘。',
      keep:'保留燃气灶、大单槽、通向家政区的开口和两道隔断。横台要兼顾两人短坐与并排吃饭。',
      trial:'北排 2998，左灶右槽，齐平嵌入灶、独立烟机，不设吊柜。横台 1398 × 850，西端放洗碗机，东段下试放微波炉，南侧留腿 200。成品柜北浅南深，露出 1148，仍按 998 分两席，左侧多留 150。',
      next:'横台先试细拉丝不锈钢面配木柜身，保留木台面对照。饭煲、空气炸锅试放横台靠厨房一侧，核对散热和操作位置。要实摆两张凳子并检查右席离开。入口目标 800，框扇、墙厚、灶具开孔、玻璃收扇与洗碗机安装余量均待核。',
      rows:[['灶左出餐','619','438'],['直线切配','600','800'],['台面组织','纵台 1030','横台 1398 × 850'],['厨房走道','948','924'],['入口图示宽','868','800 目标']],
      note:'B 保留直横台，两席各按 499。露出的 1148 包含左侧留肘的 150。台面材质和成品柜型号待选。'
    },
    utility:{
      title:'北排加宽，清洁工具放哪里？',
      A:'洗烘旁保留 800 宽的清洁柜，家务用品集中在北侧。',
      B:'保留两列洗烘。北排腾出 800 给厨房，清洁柜试嵌在洗漱台北端。',
      keep:'洗烘和两台迷你洗衣机集中，保留西窗通风、燃气表检修和通往厨房的路线。',
      trial:'洗烘区两列各 650，东侧暂留 70 分隔。清洁收纳移到洗漱台，需核实原来放在 800 柜内的物品能否全部移入。',
      next:'首列燃气表与管线位置为照片估算，须实测外廓、离墙深度和检修空间。核对 70 分隔及机器开门。柜前先按原墙位 804 核对，移墙尚未确认。',
      rows:[['北侧家政柜总宽','2100','1300'],['清洁柜','北排 800','洗漱侧 350'],['洗烘列','650 + 650','650 + 650']],
      note:'两案均先按原墙位余 804 核对。只有独厕北墙向南移 120 才有 924，移墙尚未确认。'
    },
    dining:{
      title:'四人吃饭和两人坐吧台，怎么切换？',
      A:'圆桌居中靠近客厅。冰箱在厨房内，餐边柜位于门外。',
      B:'餐桌竖排，东西各两席。',
      keep:'餐桌和吧台分时使用。餐桌固定在一处，保留两侧各两席，换到吧台时也不挪桌。',
      trial:'餐桌宽 800，常用长 1200。试向北加一块 400 延伸板，南沿固定。西侧椅背距柱面 340，从侧面进出。',
      next:'两把椅子加中缝宽 950。核对伸缩五金、桌腿和西侧拉椅，靠厨房的桌位待讨论。',
      rows:[['桌心距入户线','2880','2900'],['柜后墙距东墙','3510','3510'],['餐边柜','1500 × 400','北浅南深两只'],['冰箱位置','厨房内','玄关柜南端'],['桌南沿至沙发 · 纵向','720','1065']],
      note:'关门至桌边 1270。四人坐下后，冰箱前余 770，琴前余 720，到南收琴凳约 701。开门时暂停通行，门厚和站位待核。'
    },
    entry:{
      title:'柜长 2075，鞋柜每层放一双',
      A:'玄关柜尾到钢琴留 425。纵台与满深柜相对的一段宽 912。',
      B:'柜尾到琴共 910，插入 850 宽冰箱，两侧各留 30。',
      trial:'从门口依次排 750 门边段、550 随手台、275 通高鞋柜和 500 长挂。取消独立挂袋格。柜尾接冰箱，钢琴和沙发向阳台移 605，餐桌留在原位。',
      next:'通高鞋柜按两侧各 18 计算，净宽 239。带一双最宽的常穿鞋试放，再核铰链和开门净宽。',
      rows:[['玄关柜总长','2075','2075'],['随手台 / 通高鞋柜','550 / 275','550 / 275'],['柜尾至钢琴','425','910 含冰箱'],['厨房对侧','纵台','横台与入口'],['桌心距入户线','2880','2900']],
      note:'两案沿用同一组柜子，满深 400。B 的冰箱比柜面突出 200，钢琴再突出 50。核机身散热、端板和门扇外扩。'
    },
    living:{
      title:'钢琴和沙发向阳台移 605',
      keep:'保留东墙钢琴、双人沙发、移动电视和一列叠放的两只斗柜。电视车、斗柜和摆件保留原位。',
      A:'桌南沿至沙发北端的纵向差为 720，放下南椅后余 220。',
      B:'琴与沙发南移 605。餐桌南端至沙发纵向余 1065。沙发中心比电视车靠南 602。',
      trial:'玄关长挂区后排冰箱，两侧各试留 30。钢琴从入户线向南 2985 起排，琴到沙发留 30。沙发与地毯移到 4565～61065，南端距门线 306，扣帘位 200 后余 106，原圆几暂撤。',
      next:'电视车不动。若整组对齐沙发，斗柜会越过帘线 164。保留客厅书桌试位时，南脚托会压桌 700 × 495。',
      rows:[['桌南沿至沙发 · 纵向','720','1065'],['柜尾到琴 / 琴到沙发','425 / 150','910 / 30'],['沙发至阳台线','671','306'],['客厅开间','3576','3576']],
      note:'B 柜尾到琴的 910 含冰箱。桌沿至琴身 1220，坐人后椅背到琴身 720，东南椅与南收琴凳斜距约 701。'
    },
    balcony:{
      title:'沙发南移后，帘前还余多少？',
      A:'沙发到阳台口 671。电视车北移，斗柜和窗帘之间留空。',
      B:'沙发到阳台口 306，扣 200 帘位后只余 106，原 Ø350 圆几暂撤。',
      trial:'沙发、地毯一同向南移 605。电视车保留原位，斗柜到阳台线 638。按帘位 200 试算，摆件两边各余 99。',
      next:'实摆时检查帘堆、折叠门和清洁动线。阳台进深 1172 和 1326 的量线仍需对齐。',
      rows:[['沙发至门线','671','306'],['圆几直径','350','暂撤'],['斗柜南侧','留空','试放 240 底座']],
      note:'原圆几即使紧贴沙发也放不下。B 暂不另选位置。'
    },
    hall:{
      title:'看西侧两席与过道的距离',
      A:'东口北边是餐边柜，南座靠近电视车。看车角与椅背之间的斜距。',
      B:'冰箱移到玄关旁，西侧两把餐椅借用原机位，椅背离柱面 340。',
      trial:'柱和两卧门洞不动，车头退入墙端 20。过道东口从 L 柱南沿到车头 1123，到墙端 1103。',
      next:'复核车体转向和拉椅后的占位。过道东口与车角斜距要分别看。',
      rows:[['东口北边','餐边柜','西侧餐椅'],['突出柜深','400','0'],['柱至主卧门墙','1103','1103']],
      note:'A 默认车位北移 280，B 用原车位。图示斜距量至当前餐椅外角，不能当作整条过道的净宽。'
    },
    wash:{
      title:'四区保留，变化集中在洗漱台',
      A:'清洁柜留在家政区。洗漱台整段长 1550，双龙头中心距 750。',
      B:'清洁柜嵌在洗漱台北端，长盆段留 1200。更衣、独厕和洗浴两案共用。',
      trial:'保留四区分离、北侧生活柜和单幅 L 形帘。洗漱台北侧让出 350，给从家政移来的清洁柜。',
      next:'浴门优先核墙袋推拉，折扇仅作对照。再核对清洁柜、双人洗漱肩宽与龙头选型。',
      rows:[['洗漱台可用长度','1550','1200'],['清洁收纳位置','北侧家政','洗漱台北端'],['独厕','1030 × 1150','1030 × 1150']],
      note:'次卧门至帘线 680，开帘至车 1530，移车至柜前 1980。次卧东墙外侧到台前 1090，到 L 柱 1240。'
    },
    basin:{
      title:'洗漱台要让多少给清洁柜？',
      A:'连续台面长 1550，台面北段深 630、柱旁深 550。',
      B:'北端暂借 350 做清洁柜，余 1200 做双龙头盆。两个出水点按 600 中心距试排。',
      trial:'试用 350 × 650 嵌柜，面向洗漱区。柜深比现有台面多 20，能否向墙后借深待核。洗漱台可用长 1200，两个出水点各离端部 300。',
      next:'实测清洁工具最大外廓、充电与抽取空间。再试两人同时洗漱，400 柜配 1150 台面仅作备选。',
      rows:[['洗漱台可用长度','1550','1200'],['嵌柜占长','无','350'],['龙头中心距 · 试排','750','600']],
      note:'两案共用 L 柱边线。清洁柜深 650，要比原台面借深 20。需核对隔墙和背侧收口。'
    }
  }
  function diningStudy(opt){
    const scene=['bar','pull','empty'].includes(opt.scene)?opt.scene:'daily'
    return sources.dining.replace('#daily','&scene='+scene+'#daily')
  }
  function studyFor(id,opt){
    const diff=differences[id]
    if(id==='wash'){
      if(opt.bath==='65S')return {...diff,title:'65S 旧图 · 卫浴与洗漱台',note:'原屏风至次卧门 810，底脚处 680。独立屏风和双花洒已取消，旧图仅供回看。'}
      return {...diff,note:window.homeTrials.describe(window.homeTrials.entry(opt))+' 一幅隐私帘沿顶装 L 形轨拉到浴室南墙，另核门框、叠帘和转弯半径。'}
    }
    if(id==='dining'){
      const f=window.fixedDiningB.use(opt.scene)
      const use=f.dining?'餐桌四人，吧凳收好。':f.stowed?'四把餐椅推入 300，两只吧凳收好。':f.label+'，四把空餐椅推入 300。'
      const read=use+(f.stowed?'右凳脚踏':'右席人背')+'到桌北端 '+f.chair+'。'
      return {...diff,B:diff.B+read,trial:read+diff.trial,
        next:diff.next+'开门时，北扇距东北椅最近 '+f.nearNorth.mm+'，南扇距东北椅 '+f.nearSouth.mm+'。'}
    }
    return diff
  }
  function room(base,scheme,opt={}){
    const diff=studyFor(base.id,opt)
    if(!diff) return {...base,scope:'两案共用'}
    const scope=['living','hall','entry','balcony'].includes(base.id)?'关联变化':'两案有别'
    if(scheme!=='B')return {...base,scope}
    const {title,keep=base.keep,trial,next}=diff
    return {...base,scope,title,keep,trial,next,note:diff.note}
  }
  function figures(id,opt){
    const d=differences[id]
    if(!d)return []
    const rows=d.rows.map(row=>row.slice())
    const fixed=window.fixedDiningB
    for(const row of rows)if(row[0]==='桌心距入户线')row[2]=fixed.room.y
    const a={...opt,scheme:'A'}, b={...opt,scheme:'B'}
    if(['wash','basin','hall'].includes(id))rows.push(['东墙至洗漱台前沿',1090,1090],['东墙至 L 柱',1240,1240])
    if(['wash','hall','all'].includes(id)&&opt.bath==='single'){
      const p=window.homeTrials.entry(opt)
      const same=(key,value)=>rows.push([key,value,value])
      same('次卧门线至'+p.to,p.front)
      if(id==='wash'){
        same('浴门洞',p.opening)
        if(!p.pocket)same('折门对照 · 名义余宽',p.clear)
        else same('墙袋长 · 待核',p.doorNorth)
        same(p.parked?'停车后直行':'移车后直行',p.straight)
      }
    }
    if(id==='dining'||id==='entry')rows.push(['桌沿到玄关柜角',...[a,b].map(s=>window.mealFit(s).distance(7470,2075).mm)])
    if(id==='dining'){
      const f=fixed.use(opt.scene), g=fixed.gaps
      rows.push(['餐椅分布','西、南各一','东、西各二'],['北扇扫区至桌沿','不相邻',g.north.mm],['北扇扫区至东北椅','不相邻',f.nearNorth.mm],['南扇扫区至东北椅','不相邻',f.nearSouth.mm],[f.stowed?'脚踏至桌北端':'人背至桌北端','无吧台',f.chair])
    }
    if(id==='balcony'){
      const wa=window.westFit(a),wb=window.westFit(b)
      rows.push(['帘位试留',wa.curtain,wb.curtain],['斗柜到帘位',wa.spare,wb.spare],['沙发到帘位',wa.line-6600,wb.line-61065])
    }
    if(id==='hall'||id==='living'){
      const wa=window.westFit(a),wb=window.westFit(b)
      rows.push(['电视车北移',wa.shift,wb.shift],['过道东口',wa.neck,wb.neck],['车角至近侧餐椅',wa.corner,wb.corner])
    }
    return rows
  }
  function barFit(opt){
    const {stools,stoolWidth,buffet}=layout
    return {...window.fixedDiningB.use(opt.scene),left:stools[0]-stoolWidth/2-buffet[2],between:stools[1]-stools[0]-stoolWidth}
  }
  return {options,parse,route,layout,sources,diningStudy,differences,studyFor,room,figures,barFit}
})()
