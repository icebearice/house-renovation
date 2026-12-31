// A scheme is a whole home. Local appliance tests and earlier rounds are not schemes.
window.liveDiningB=true
window.fixedDiningB=window.diningSizeB()
window.houseSchemes = (() => {
  const options = {
    A: {name:'U 型厨房', detail:'冰箱在门内', status:'现行主图', source:'厨房 06 A', path:'topics/living/kitchen.html'},
    B: {name:'一字型厨房', detail:'600 L 法式机位 · 横台 850', status:'对照试排', source:'600 L 试排', path:'topics/living/toshiba-compare.html?v=pear600'}
  }
  const parse = value => value==='B'||value==='compare' ? value : 'A'
  const route = (scheme,room='all') => 'current.html?scheme='+parse(scheme)+'&view=plan'+(room==='all'?'#all':'&dims=1#'+room)
  // Corners in plan coordinates, mm. Both drawings use the same datum and furniture.
  const layout = {
    entryEnd:2600, rack:[4380,16,4700,396], cups:[4380,406,4510,806],
    north:[3560,-1574,6558,-924], cuts:[388,960,750,750,150],
    counter:[4360,-24,5758,826], dishwasher:[5058,-1574,5658,-924],
    buffet:[4360,826,4760,2226], stools:[5009.5,5508.5], get fridge(){return window.fixedDiningB.fridge},
    stoolWidth:400, stowedY:796, seatedY:981, seatDepth:500,
    cleaner:[3610,1410,4260,1760], sink:[3610,1760,4160,2960],
    pianoY:window.fixedDiningB.pianoY, sofaY:window.fixedDiningB.sofaY, tvShift:0, ornament:[4404,6732,4644,6972]
  }
  const study='topics/living/kitchen-15.html'
  const cabinet='topics/living/kitchen-11.html?view=north&hob=1#recess'
  const sources={
    all:options.B.path+'#inroom', kitchen:options.B.path+'#inroom', utility:study+'?v=extend16#laundry',
    dining:'topics/living/table-five.html?p=4', entry:'topics/living/foyer-04.html?v=k16b', hall:'topics/living/table-five.html?p=4#lounge',
    living:'topics/living/table-five.html?p=4#lounge', balcony:'schemes.pdf?v=k16b#page=11', basin:cabinet, wash:cabinet
  }
  // Keep the room, its discussion and the two sides of each comparison together.
  // An absent override means the room uses the shared layout with the selected bath trial.
  const differences = {
    all:{
      title:'冰箱在餐边柜最南端，朝东开门',
      A:'U 型围合，冰箱在门内，餐桌靠近客厅。',
      B:'西侧依次为万能台、餐边柜、朝东冰箱。餐桌南北向，东西各两席。',
      trial:'厨房走道 900。横台深 850，餐边柜试长 1400，末端为 600 L 法式冰箱，机位宽 900。共余 54 待分配。琴与沙发隔 30。',
      next:'核实桌腿与推椅、冰箱门厚和散热。北排总长 4368 与旧量 4261 差 107，先复尺。',
      rows:[['厨房走道','948','900'],['入口图示宽','868','800 目标'],['直线切配','600','750'],['桌心距入户线','2880','1806'],['桌南沿至沙发 · 纵向','720','1815']],
      note:'常用桌与机位纵向重合 126，加长后重合 526。深 600 时桌前余 510，下抽全拉待核。'
    },
    kitchen:{
      title:'北排做饭，万能台收纳和短坐',
      A:'冰箱在门内，切配直段接转角。灶左 619 可并排放两只直径 260 的盘子。',
      B:'北排左灶右槽，切配 750。洗碗机回到切配下，冰箱在餐边柜南端。',
      keep:'保留燃气灶、大单槽、通向家政区的开口和两道隔断。',
      trial:'北排 2998 × 650，同高先试 860。K10 灶下留收纳。万能台 1398 × 850，柜深 600，腿位暂留 250。西端架宽 320，饭煲在上、炸锅在下，朝北。台下西段预留微波炉，东段试放 160 L 消毒柜。',
      next:'两门试开 90°，取物仍要留站位。入口 800 未扣框。核对门厚、拉手、散热和操作站位。',
      rows:[['灶左出餐','619','388'],['直线切配','600','750'],['台面组织','纵台 1030','横台与入口'],['厨房走道','948','900'],['入口图示宽','868','800 目标']],
      note:'直边净长 998，每人约 499。灶孔两侧各跨柜 30，支承和接管待核。'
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
      title:'横台两席，餐桌东西各两席',
      A:'圆桌居中靠近客厅，餐边柜在门外。',
      B:'餐桌长边南北向，北端不排椅。',keep:'常用 1200 × 800，切换座位不移动餐桌。冰箱放在餐边柜最南端。',
      trial:'桌心试放 (5870, 1806)，四椅相对桌心北偏 30。西椅到柜 210，东椅到玄关 700，收好留 1050。',next:'先入西北席，再坐吧台。西椅背后不能走人。门扇各按 450 零厚试转 90°。西南椅与北扇仅余 29，另核把手、铰链、下抽与站位。',
      rows:[['桌心距入户线','2880','1806'],['柜后墙距东墙','3510','3510'],['餐边柜','1500 × 400','1400 × 400 试排'],['冰箱位置','厨房内','餐边柜南端'],['桌南沿至沙发 · 纵向','720','1815']],
      note:'居中收琴凳，空椅试推入 350。'
    },
    entry:{
      title:'玄关柜延至钢琴旁，门边功能不变',
      A:'柜尾到琴留 425。纵台与满深柜相对的一段宽 912。',
      keep:'保留门边、随手台和通高鞋列。冰箱移至餐边柜南端。',B:'柜长 2600，琴旁增加 525，柜尾至钢琴留 41。',
      trial:'门边段 750、随手台 550 和鞋列 275 保留。长挂区 500，靠琴 525 试做可调层板柜。',next:'核对新增柜门的开启方向及琴身外廓，复核挂衣净深。鞋列净 239，另扣铰链。',
      rows:[['玄关柜总长','2075','2600'],['靠琴新增格','—','525'],['随手台 / 通高鞋柜','550 / 275','550 / 275'],['柜尾至钢琴','425','41'],['挂衣段','500','500'],['桌心距入户线','2880','1806']],
      note:'600 L 机位宽 900，安装总深试排 600，看门扇扫区和餐椅外缘。'
    },
    living:{
      title:'沙发宽 2600，琴与沙发留 30',
      keep:'按外宽 2600 预留，靠背和脚托行程待核。电视墙 2988，电视车、间隔和单列斗柜共 2330，另有摆件。',
      A:'桌南沿至沙发北端纵向差 720，放下南椅后余 220。',
      B:'柜至琴 41，琴到沙发 30，沙发中心 y5521，电视车中心 y5163。',
      trial:'琴身 y2641～4191，琴凳默认居中。沙发 y4221～6821，帘前余 250。',
      next:'实测帘褶和沙发扶手最凸处，核对折叠门手柄。',
      rows:[['桌南沿至沙发 · 纵向','720','1815'],['柜尾到琴 / 琴到沙发','425 / 150','41 / 30'],['至门线 · 含帘盒','671','450'],['客厅开间','3576','3576']],
      note:'移动茶几 700 × 400，高 750。平时居中，需要让位时挪到沙发左前方。两侧不设边几。'
    },
    balcony:{
      title:'窗帘盒预留 200',A:'沙发到阳台口 671。电视车北移，斗柜和窗帘之间留空。',
      B:'沙发到阳台口 450，扣 200 帘位后余 250，不设边几。',
      trial:'斗柜到阳台线 638。按帘位 200 试算，摆件两边各余 99。',
      next:'复尺梁底进深和门框位置，量把手、帘堆与折叠门开合范围。阳台进深 1172 与 1326 待核。',
      rows:[['至门线 · 含帘盒','671','450'],['边几','Ø350','无'],['斗柜南侧','留空','试放 240 底座']],
      note:'梁底 2376，按原顶 2753 推算下挂约 377。窗帘盒按门线向内预留 200，内净宽待核。'
    },
    hall:{
      title:'从冰箱南沿量到电视车',
      A:'东口北边是餐边柜，南座靠近电视车。看车角与椅背之间的斜距。',
      B:'冰箱南沿与 L 柱齐平。关门时，北侧家具与电视车之间留出通道。',
      trial:'柱和两卧门洞不动，车头退入墙端 20。过道东口从 L 柱南沿到车头 1123，到墙端 1103。',
      next:'复核取物时的站位、开门和电视车转向。',
      rows:[['东口北边','餐边柜','冰箱'],['突出深度','400','600'],['柱至主卧门墙','1103','1103']],
      note:'A 默认车位北移 280，量至南座外角。B 用原车位，量至冰箱南沿。'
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
    return sources.dining+'&m='+(window.fixedDiningB.room.extended?(scene==='daily'?3:4):scene==='daily'?1:scene==='empty'?0:2)
  }
  function studyFor(id,opt){
    const diff=differences[id]
    if(opt.south===350){
      const w=window.westFit({...opt,scheme:'B'}), center='电视车中心 y'+w.center+'，比沙发偏北 '+(5521-w.center)+'。'
      const trial='撤摆件，斗柜南移 350，至帘位 '+w.spare+'。'+(w.deskHere?'电视车北退 102 给临时桌留 50。':'电视车同移 350，距斗柜 50。')
      if(id==='all'||id==='living'||id==='balcony')return {...diff,keep:id==='living'?'2600 沙发与钢琴留 30。电视在北，斗柜在南。':diff.keep,B:center+trial,trial:trial+center}
      if(id==='hall')return {...diff,trial:'车头退入墙端 '+(-w.over)+'，L 柱至车头 '+w.neck+'。柱至墙端仍为 1103。',note:'撤摆件试排，冰箱南沿与柱南沿齐平。'}
    }
    if(id==='balcony'||id==='living'){
      const spec={...opt,scheme:'B'},west=window.westFit(spec),couch=window.sofaFit(spec)
      const depth=west.curtain,free=couch.balcony-depth
      if(id==='living')return {...diff,trial:'琴身 y2641～4191，琴凳默认居中。沙发 y4221～6821，按占深 '+depth+' 余 '+free+'。'}
      return {...diff,B:'沙发到阳台口 '+couch.balcony+(depth===200?'，距预留线 ':'，按旧占深 '+depth+' 余 ')+free+'。不设边几。',
        trial:'斗柜距门线 '+west.tail+'，距帘位 '+west.spare+'。摆件离柜 '+(west.ornament[1]-west.bottom)+'，离帘 '+(west.line-west.ornament[3])+'。'}
    }
    if(id==='wash'){
      if(opt.bath==='65S')return {...diff,title:'65S 旧图 · 卫浴与洗漱台',note:'原屏风至次卧门 810，底脚处 680。独立屏风和双花洒已取消，旧图仅供回看。'}
      return {...diff,note:window.homeTrials.describe(window.homeTrials.entry(opt))+' 一幅隐私帘沿顶装 L 形轨拉到浴室南墙，另核门框、叠帘和转弯半径。'}
    }
    if(id==='entry')return {...diff,note:'进门后至万能台东端横向 1712。收椅后至柜面 1050，新增段开门与琴盖需实测。'}
    if(id==='dining'){
      const f=window.fixedDiningB.use(opt.scene),p=window.pianoFit({...opt,scheme:'B'})
      const read=f.label+'。'+f.barText+'。'+f.doorText+'。'
      return {...diff,B:diff.B+read,trial:read+(window.fixedDiningB.room.extended?'北沿不动，向南加长 400，桌心距入户线 2006。':diff.trial),note:'西南椅至北门 '+f.northClear+'，东南椅至琴凳斜距 '+f.benchGap(p.left,p.north)+'。未扣门厚与站位。'}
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
    if(opt.south===350)for(const row of rows)if(row[0]==='斗柜南侧')row[2]='留空'
    const fixed=window.fixedDiningB
    for(const row of rows)if(row[0]==='突出深度')row[2]=fixed.depth;else if(row[0]==='桌心距入户线')row[2]=fixed.room.y;else if(row[0].startsWith('桌南沿至沙发'))row[2]=fixed.sofaY-fixed.room.south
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
    if(id==='dining'||id==='entry')rows.push(['桌沿到玄关柜角',...[a,b].map(s=>window.mealFit(s).distance(7470,s.scheme==='B'?layout.entryEnd:2075).mm)])
    if(id==='dining'){
      const f=fixed.use(opt.scene), g=fixed.gaps
      rows.push(['餐椅分布','西、南各一','东、西各二'],['吧位至桌北端','—',f.chair<0?'重叠 '+(-f.chair):f.chair],['上门至桌沿 · 横向','—',f.doorGap<0?'重叠 '+(-f.doorGap):f.doorGap],['机位与桌纵向重叠','—',f.overlap],['北扇至西南椅','—',f.northClear],['南扇至西南椅','—',f.southClear],['西椅背到柜面','—',f.westBack],['东南椅至琴凳','—',f.benchGap(window.pianoFit(b).left,window.pianoFit(b).north)])
    }
    if(id==='living'||id==='balcony'){
      const wa=window.westFit(a),wb=window.westFit(b)
      rows.push(['沙发到帘位净空',wa.line-6600,wb.line-window.sofaFit(b).bottom],[wa.curtain===200?'窗帘盒预留':'旧占深对照',wa.curtain,wb.curtain])
      if(id==='balcony')rows.push(['斗柜到帘位',wa.spare,wb.spare])
    }
    if(id==='hall'||id==='living'){
      const wa=window.westFit(a),wb=window.westFit(b)
      rows.push(['电视车位移',wa.shift?'北 '+wa.shift:'原位',wb.shift?'南 '+(-wb.shift):'原位'],['过道东口',wa.neck,wb.neck],['车角至南座 · 斜距',wa.corner,'—'])
    }
    return rows
  }
  function barFit(opt){
    return window.fixedDiningB.use(opt.scene)
  }
  return {options,parse,route,layout,sources,diningStudy,differences,studyFor,room,figures,barFit}
})()
