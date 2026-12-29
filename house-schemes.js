// A scheme is a whole home. Local appliance tests and earlier rounds are not schemes.
window.houseSchemes = (() => {
  const options = {
    A: {name:'U 型厨房', detail:'冰箱在门内', status:'现行主图', source:'厨房 06 A', path:'topics/living/kitchen.html'},
    B: {name:'一字型厨房', detail:'门外冰箱与横台', status:'对照试排', source:'厨房 15 B', path:'topics/living/kitchen-15.html'}
  }
  const parse = value => value==='B'||value==='compare' ? value : 'A'
  const route = (scheme,room='all') => 'current.html?scheme='+parse(scheme)+'&view=plan'+(room==='all'?'#all':'&dims=1#'+room)
  // Corners in plan coordinates, mm. Both drawings use the same datum and furniture.
  const layout = {
    north:[3560,-1574,6558,-924], cuts:[438,860,800,750,150],
    counter:[4360,0,5758,850], dishwasher:[4360,0,4960,650],
    slim:[4360,850,4610,1300], buffet:[4360,1300,4760,2300], stools:[5009.5,5508.5], fridge:[4360,2330,4960,3180],
    stoolWidth:400, stowedY:870, seatedY:1100, seatDepth:500,
    cleaner:[3610,1410,4260,1760], sink:[3610,1760,4160,2960],
    daily:[5960,1700], table:[5960,1980],
    pianoY:2380, sofaY:3960, tvShift:0, ornament:[4404,6732,4644,6972]
  }
  const study='topics/living/kitchen-15.html'
  const cabinet='topics/living/kitchen-11.html?view=north&hob=1#recess'
  const sources={
    all:study+'?v=pair500#align', kitchen:study+'?v=pair500#align', utility:study+'?v=pair500#laundry',
    dining:study+'?v=pair500#daily', entry:study+'?v=pair500#daily', hall:study+'?v=pair500#livingB',
    living:study+'?v=pair500#livingB', balcony:study+'?v=pair500#livingB', basin:cabinet, wash:cabinet
  }
  // Keep the room, its discussion and the two sides of each comparison together.
  // An absent override means the room uses the shared layout with the selected bath trial.
  const differences = {
    all:{
      title:'从厨房到客厅，哪一段变宽了？',
      A:'U 型围合，食材从门内冰箱直接上纵台。餐桌靠近客厅。',
      B:'沿北墙洗切炒。冰箱移到门外，横台朝餐厅，折叠桌两侧各坐两人。',
      trial:'北排左灶右槽，横台北沿齐拟建墙，冰箱在两只成品柜南端。四人用餐时吧凳收好，两人用吧台时餐桌向南挪 280。清洁柜试移到洗漱台北端，两卧沿用原位。钢琴和沙发向北收紧，电视车回到原车位。',
      next:'同时试走厨房右口与餐桌东侧，检查冰箱开门、西座起身和吧台离席。北侧合图 4368 与旧量 4261 相差 107，需先复核两端。',
      rows:[['厨房走道','948','924'],['入口图示宽','868','800 目标'],['直线切配','600','800'],['桌心距入户线','2880','1700'],['桌南沿至沙发 · 纵向','720','1660']],
      note:'两案共用外墙、柱梁和客厅开间。先看厨房，再看餐厅、过道和洗漱台。入口尚未扣门框。'
    },
    kitchen:{
      title:'冰箱放哪边，切配和出餐就怎么变',
      A:'冰箱在门内，切配直段接转角。灶左 619 可并排放两只直径 260 的盘子。',
      B:'冰箱在门外，北排整段同高。切配加宽到 800，灶左 438 改为前后放盘。',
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
      next:'核对 70 分隔的构造、玻璃收扇和机器开门。柜前先按原墙位 804 核对，移墙尚未确认。',
      rows:[['北侧家政柜总宽','2100','1300'],['清洁柜','北排 800','洗漱侧 350'],['洗烘列','650 + 650','650 + 650']],
      note:'两案均先按原墙位余 804 核对。只有独厕北墙向南移 120 才有 924，移墙尚未确认。'
    },
    dining:{
      title:'四个人吃饭，冰箱还能开吗？',
      A:'圆桌居中靠近客厅。冰箱在厨房内，餐边柜位于门外。',
      B:'折叠桌东西各两席，吧凳收好。西南席到冰箱北扇扫区约 155，开门取物需实摆。',
      keep:'保留可折叠圆桌，日常试摆四把餐椅。成品柜收纳咖啡、饮水和酒具，横台兼顾短坐和两人吃饭。',
      trial:'四人常驻先试收桌，桌心距入户线 1700、距东墙 1910。北段薄柜 450 × 250，南段深柜 1000 × 400，试放咖啡机和饮水设备，至冰箱留缝 30。',
      next:'冰箱两扇各按 425 试开。门尖到桌沿的空隙仅说明两者是否相碰，还要试人站哪里、抽屉能否拉出、吧凳怎么退。',
      rows:[['桌心距入户线','2880','1700'],['柜后墙距东墙','3510','3510'],['餐边柜','1500 × 400','北浅南深两只'],['冰箱位置','厨房内','餐边柜南端'],['桌南沿至沙发 · 纵向','720','1660']],
      note:'B 采用折叠桌，四席时吧凳推入。椅背留量未计拉椅和人体，需用实物复核。'
    },
    entry:{
      title:'进门先经过纵台，还是看见横台？',
      A:'入户右侧为纵台，和玄关满深柜相对的一段宽 912。',
      B:'厨房口对齐入户线，玄关柜不动。钢琴与玄关柜之间只试留 30。',
      trial:'沿用玄关的 2350 分段，满深 400。对侧原纵台移除，厨房横台在右前方，四人用餐时东侧椅背距玄关柜 560。',
      next:'在满深柜前试换鞋和转身，连同圆桌收展、镜子侧抽和厨房玻璃门一起复核。',
      rows:[['玄关柜总长','2350','2350'],['满深柜深','400','400'],['厨房对侧','纵台','横台与入口'],['桌心距入户线','2880','1700']],
      note:'门边尺寸与柜内分段暂共用。只在 A 有纵台与满深玄关柜并行的 912 走道。'
    },
    living:{
      title:'沙发北移，电视车回到墙内',
      keep:'保留东墙钢琴、双人沙发、移动电视和一列叠放的两只斗柜。南边留出通往阳台的路线。',
      A:'桌南沿至沙发北端的纵向差为 720，放下南椅后余 220。',
      B:'钢琴北移 120，沙发北移 240，电视车回到原位。四人收桌后，桌南沿到沙发的纵向差为 1660。',
      trial:'玄关柜到钢琴、钢琴到沙发各留 30。沙发和电视车中心错开 3。地毯、圆几随沙发北移，沙发南端距阳台线 911。斗柜南侧试放细高摆件。',
      next:'复核拉椅、琴凳起身和电视车转弯。沙发脚托、南侧圆几、帘位与阳台门件仍要实摆。',
      rows:[['桌南沿至沙发 · 纵向','720','1660'],['玄关到琴、琴到沙发','各 150','各 30'],['沙发至阳台线','671','911'],['客厅开间','3576','3576']],
      note:'纵向差按两件家具在南北方向上的投影量取，未扣拉椅和过人所需的位置。'
    },
    balcony:{
      title:'帘子收好，圆几和摆件还剩多少空隙？',
      A:'沙发到阳台口 671。电视车北移，斗柜和窗帘之间留空。',
      B:'沙发到阳台口 911。斗柜南侧试放细高摆件，底座按 240 占位。',
      trial:'沙发、地毯和圆几一同向北移 240。电视车退回原车位，斗柜到阳台线 638。按帘位 200 试算，摆件两边各余 99，圆几到帘位 301。',
      next:'摆件样式与高度待选。实摆时检查帘堆、折叠门和清洁动线。阳台进深 1172 和 1326 的量线仍需对齐。',
      rows:[['沙发至门线','671','911'],['圆几直径','350','350'],['斗柜南侧','留空','试放 240 底座']],
      note:'阳台外轮廓相同，变化在室内一侧。帘位按图示试留，实测后再调整。'
    },
    hall:{
      title:'同一处转角，车头旁边的家具换了',
      A:'东口北边是餐边柜，南座靠近电视车。看车角与椅背之间的斜距。',
      B:'东口北边换成冰箱，餐桌西南席靠近冰箱。冰箱比餐边柜多突出 200。',
      trial:'柱和两卧门洞不动。冰箱南端仍与 L 柱南边齐平，车头退入墙端 20。过道东口至车头 1123，至墙端 1103。试走还要留意冰箱开门。',
      next:'核对冰箱含门深度、车体转向、收帘厚度和拉椅后的占位。过道东口与车角斜距要分别看。',
      rows:[['东口北边','餐边柜','嵌入冰箱'],['柜体进深','400','600'],['柱至主卧门墙','1103','1103']],
      note:'A 默认车位北移 280，B 用原车位。图示斜距以靠近转角的餐椅占深 500 试算，不能当作整条过道的净宽。'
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
  function studyFor(id,opt){
    const diff=differences[id]
    if(id==='wash'){
      if(opt.bath==='65S')return {...diff,title:'65S 旧图 · 卫浴与洗漱台',note:'原屏风至次卧门 810，底脚处 680。独立屏风和双花洒已取消，旧图仅供回看。'}
      return {...diff,note:window.homeTrials.describe(window.homeTrials.entry(opt))+' 一幅隐私帘沿顶装 L 形轨拉到浴室南墙，另核门框、叠帘和转弯半径。'}
    }
    if(!diff||opt.scene!=='bar')return diff
    const change={
      all:{B:'沿北墙洗切炒，冰箱移到门外。吧台坐两人，餐桌回到原试排位置。'},
      entry:{trial:'玄关柜和门洞不动。吧台使用时桌椅比四人位向南移 280，桌心距入户线 1980。'},
      dining:{
        title:'吧台坐两人，右边怎么离席？',
        B:'桌心南移 280，餐桌只留西、南两席。吧台右席外角距桌沿约 '+barFit(opt).right+'，收桌后仍要从侧面离席。',
        trial:'两张吧凳按 998 均分，左侧另留 150。餐桌回到距入户线 1980 的位置。每人按占深 500 试算，折下两翼仍保留北侧圆弧。',
        note:'右席到桌沿的斜距不能当过道。左凳直退时离深柜侧边约 50，要试脚踏。冰箱门尖按北扇开 90° 估算。'
      },
      living:{B:'桌南沿至沙发北端纵向差 1380，放下南椅后余 880。沙发和地毯比 A 北移 240。',trial:'玄关柜到琴、琴到沙发各留 30。餐桌西侧与南侧各一座，桌南沿至沙发比 A 多 660。'},
      hall:{B:'东口北边换成冰箱，南座挪到靠近北侧的位置。冰箱比餐边柜多突出 200。'}
    }[id]
    return {...diff,...change}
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
    const bar=opt.scene==='bar'
    for(const row of rows){
      if(row[0]==='桌心距入户线')row[2]=bar?1980:1700
      if(row[0]==='桌南沿至沙发 · 纵向')row[2]=layout.sofaY-(bar?layout.table:layout.daily)[1]-600
    }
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
    if(id==='dining'||id==='entry')rows.push(['桌沿到玄关柜角',...[a,b].map(s=>window.mealFit(s).distance(7470,2350).mm)])
    if(id==='dining'){
      if(bar)rows.push(['右席外角至桌沿','无吧台',barFit(opt).right],['北扇门尖至桌沿','不相邻',doorGap(opt)])
      else rows.push(['餐椅分布','西、南各一','东西各二'],['冰箱扫区至西南席','不相邻',dailyGaps().fridge],['收凳至桌沿','无吧台',dailyGaps().stowed])
    }
    if(id==='balcony'){
      const wa=window.westFit(a),wb=window.westFit(b)
      rows.push(['帘位试留',wa.curtain,wb.curtain],['斗柜到帘位',wa.spare,wb.spare],['圆几到帘位',wa.line-7010,wb.line-6770])
    }
    if(id==='hall'||id==='living'){
      const wa=window.westFit(a),wb=window.westFit(b)
      rows.push(['电视车北移',wa.shift,wb.shift],['过道东口',wa.neck,wb.neck],['车角至近侧餐椅 · 斜距约',wa.corner,wb.corner])
    }
    return rows
  }
  function dailyGaps(){
    const meal=window.mealFit({scheme:'B'}), sw=meal.seats[1], se=meal.seats[3]
    return {fridge:layout.fridge[1]-sw[3],west:sw[0]-layout.buffet[2],east:7470-se[2],
      stowed:meal.distance(layout.stools[1]+layout.stoolWidth/2,layout.stowedY+layout.stoolWidth/2).mm,
      piano:Math.round(Math.hypot(7220-se[2],layout.pianoY-se[3]))}
  }
  function barFit(opt){
    const meal=window.mealFit({...opt,scheme:'B',scene:'bar'})
    const {stools,stoolWidth,buffet,counter,seatDepth}=layout
    return {right:meal.distance(counter[2],counter[3]+seatDepth).mm,
      left:stools[0]-stoolWidth/2-buffet[2],between:stools[1]-stools[0]-stoolWidth}
  }
  const doorGap = opt => window.mealFit({...opt,scheme:'B'}).distance(layout.fridge[2]+425,layout.fridge[1]).mm
  return {options,parse,route,layout,sources,differences,studyFor,room,figures,doorGap,dailyGaps,barFit}
})()
