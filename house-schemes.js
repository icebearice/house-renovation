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
    pianoY:2380, sofaY:3960, tvShift:0, ornament:[4404,6732,4644,6972]
  }
  const study='topics/living/kitchen-15.html'
  const cabinet='topics/living/kitchen-11.html?view=north&hob=1#recess'
  const sources={
    all:study+'?v=shoe275#align', kitchen:study+'?v=shoe275#align', utility:study+'?v=shoe275#laundry',
    dining:study+'?v=shoe275#daily', entry:'topics/living/foyer-04.html?v=shoe275', hall:study+'?v=shoe275#livingB',
    living:study+'?v=shoe275#livingB', balcony:study+'?v=shoe275#livingB', basin:cabinet, wash:cabinet
  }
  // Keep the room, its discussion and the two sides of each comparison together.
  // An absent override means the room uses the shared layout with the selected bath trial.
  const differences = {
    all:{
      title:'从厨房到客厅，哪一段变宽了？',
      A:'U 型围合，食材从门内冰箱直接上纵台。餐桌靠近客厅。',
      B:'沿北墙洗切炒。冰箱移到门外，横台朝餐厅，保留固定折桌四席。',
      trial:'北排左灶右槽，横台北沿齐拟建墙，冰箱在两只成品柜南端。餐桌向厨房移 400 后固定。四人吃饭收吧凳，两人坐吧台时推入空餐椅。清洁柜试移到洗漱台北端，两卧沿用原位。钢琴和沙发向北收紧，电视车回到原车位。',
      next:'同时试走厨房右口与餐桌东侧，检查冰箱开门、西南椅起身和吧台离席。北侧合图 4368 与旧量 4261 相差 107，需先复核两端。',
      rows:[['厨房走道','948','924'],['入口图示宽','868','800 目标'],['直线切配','600','800'],['桌心距入户线','2880','2200'],['桌南沿至沙发 · 纵向','720','1310']],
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
      title:'四人吃饭和两人坐吧台，怎么切换？',
      A:'圆桌居中靠近客厅。冰箱在厨房内，餐边柜位于门外。',
      B:'餐桌固定，分时使用。',
      keep:'餐桌和吧台分时使用。餐桌固定在一处，保留两侧各两席，换到吧台时也不挪桌。',
      trial:'桌心（6020，2200），比上一版向北 400、向东 20。桌北边距吧台 900，桌沿距玄关柜角约 855。南北各两席。北排居中，南排向西错 120，让出琴凳起身的位置。',
      next:'先试西北席进出和桌下净空。空椅只推入 200，吧凳后退 100 就贴到椅背。冰箱门厚和把手待核。',
      rows:[['桌心距入户线','2880','2200'],['柜后墙距东墙','3510','3510'],['餐边柜','1500 × 400','北浅南深两只'],['冰箱位置','厨房内','餐边柜南端'],['桌南沿至沙发 · 纵向','720','1310']],
      note:'同一桌心若改为东西各两席，东椅离琴身仅 250，冰箱北扇会扫到西南椅。南北排法仍需实摆。'
    },
    entry:{
      title:'柜长 2075，鞋柜每层放一双',
      A:'玄关柜尾到钢琴留 425。纵台与满深柜相对的一段宽 912。',
      B:'玄关柜尾到钢琴留 305。东北餐椅侧面到玄关柜 975。',
      trial:'从门口依次排 750 门边段、550 随手台、275 通高鞋柜和 500 长挂。取消独立挂袋格。柜尾向门口收 275，钢琴、沙发和餐桌留在原位。',
      next:'通高鞋柜按两侧各 18 计算，净宽 239。带一双最宽的常穿鞋试放，再核铰链和开门净宽。',
      rows:[['玄关柜总长','2075','2075'],['随手台 / 通高鞋柜','550 / 275','550 / 275'],['柜尾至钢琴','425','305'],['厨房对侧','纵台','横台与入口'],['桌心距入户线','2880','2200']],
      note:'两案沿用同一组柜子，满深 400。缩柜只增加沿墙间隔，桌沿到琴身的距离不变。'
    },
    living:{
      title:'沙发北移，电视车回到墙内',
      keep:'保留东墙钢琴、双人沙发、移动电视和一列叠放的两只斗柜。南边留出通往阳台的路线。',
      A:'桌南沿至沙发北端的纵向差为 720，放下南椅后余 220。',
      B:'钢琴北移 120，沙发北移 240，电视车回到原位。桌南沿至沙发北端 1310。四人用餐时椅背至沙发 810，空椅推进后为 1110。',
      trial:'玄关柜到钢琴留 305，钢琴到沙发留 30。沙发和电视车中心错开 3。地毯、圆几随沙发北移，沙发南端距阳台线 911。斗柜南侧试放细高摆件。',
      next:'B 琴凳起身试退 150，距桌沿约 228，距就座餐椅仅 45。要在餐桌南侧暂放电脑椅，先把四把餐椅推进去。',
      rows:[['桌南沿至沙发 · 纵向','720','1310'],['柜尾到琴 / 琴到沙发','425 / 150','305 / 30'],['沙发至阳台线','671','911'],['客厅开间','3576','3576']],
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
      B:'东口北边换成冰箱，西南餐椅到南扇扫区在用餐时余 41，收椅后余 145。冰箱比餐边柜多突出 200。',
      trial:'柱和两卧门洞不动。冰箱南端仍与 L 柱南边齐平，车头退入墙端 20。过道东口至车头 1123，至墙端 1103。试走还要留意冰箱开门。',
      next:'核对冰箱含门深度、车体转向、收帘厚度和拉椅后的占位。过道东口与车角斜距要分别看。',
      rows:[['东口北边','餐边柜','嵌入冰箱'],['柜体进深','400','600'],['柱至主卧门墙','1103','1103']],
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
      const read=use+(f.stowed?'右凳脚踏':'右席人背')+'到西北椅 '+f.chair+'。'
      return {...diff,B:diff.B+read,trial:read+diff.trial,
        next:diff.next+'开门时，北扇距西南椅最近 '+f.nearNorth.mm+'，南扇 '+f.nearSouth.mm+'。'}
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
      rows.push(['餐椅分布','西、南各一','南、北各二'],['北扇扫区至桌沿','不相邻',g.north.mm],['北扇扫区至西南椅','不相邻',f.nearNorth.mm],['南扇扫区至西南椅','不相邻',f.nearSouth.mm],[f.stowed?'脚踏至西北椅':'右席人背至空椅','无吧台',f.chair])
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
  function barFit(opt){
    const {stools,stoolWidth,buffet}=layout
    return {...window.fixedDiningB.use(opt.scene),left:stools[0]-stoolWidth/2-buffet[2],between:stools[1]-stools[0]-stoolWidth}
  }
  return {options,parse,route,layout,sources,diningStudy,differences,studyFor,room,figures,barFit}
})()
