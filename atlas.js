// All crops, controls, and measuring lines use current-plan's north-up mm coordinates.
window.planAtlas = (() => {
  const source = Object.fromEntries(window.homeStatus.rooms.map(room => [room.id, room]))
  const rooms = []
  function add(id, name, props = {}) {
    rooms.push({...source[id], id, name, ...props})
  }
  add('all','全屋')
  add('entry','玄关')
  add('kitchen','厨房',{links:[...source.kitchen.links,['单看家政','#utility']]})
  add('utility','家政',{
    title:'洗烘、清洁柜和北侧洄游',
    keep:'洗烘设备、两台迷你洗衣机和清洁工具集中排柜。保留西侧通风窗、燃气表检修空间和通往厨房的路线。',
    trial:'图上从西向东分成三列。前两列各宽 650，清洁柜宽 800，共深 650。家政柜不动。厨房侧开口 800，暂不装翻板，保留隔断。',
    next:'复测西窗、表位与帘堆厚度。先按原墙位的 804 试开机器门，向南移墙 120 尚未确认。',
    note:'细虚线标原墙朝家政的一面。原图净深 1454，扣掉柜深 650，剩 804。图上实墙南移 120 后才有 924。',
    links:[['厨房','#kitchen'],['卫浴','#wash'],['灶左出餐与翻板','topics/living/kitchen.html?v=sofa2p6#check'],['通顶电器柜','topics/living/kitchen.html?v=sofa2p6#tower'],['梁位与通道图册','beam-guide.pdf?v=wall120'],['厨房尺寸表','topics/living/kitchen.html?v=sofa2p6#list']]
  })
  add('hall','过道',{
    title:'两卧门前与 L 柱转角',
    keep:'从客餐厅通往两间卧室和北侧家政区。主卧门设在入口衣柜北面，次卧从北侧进入。',
    trial:'主卧和次卧各按 900 门洞试排。L 柱南面到主卧门墙北边留 1103。次卧门前的宽度随卫浴试排变化。',
    next:'复核 L 柱两肢、门框、踢脚、梁位与收帘后的实际突出尺寸。',
    links:[['次卧','#guest'],['主卧','#main'],['整桌转弯','round64.html?v=1#desk']]
  })
  add('dining','餐厅',{
    title:'折叠与展开，两人入座后怎么走',
    keep:'成品餐边柜 1500 × 400，留给咖啡机、台式饮水机、咖啡豆和酒。西座靠柜，南座不动。两侧各折下 150，保留南北两段圆弧。',
    trial:'另一人坐南侧。桌心距东墙 1910、距入户线 2880。钢琴贴东墙。展开时柜前 600，桌到琴身 660。原位折叠后分别为 750 和 810，西椅随桌沿向东挪 150。',
    next:'西座从侧面进出，用餐时先关柜门。实摆检查餐椅坐深、踏板和琴腿，确认凳子能否向南收进 150。',
    links:[['折叠桌与 400 深柜试摆','topics/living/fold.html?v=fd2'],['两种餐桌状态 · 图册','topics/living/fold.pdf?v=fd2'],['历史 · 原餐柜与电视墙图册','topics/living/piano.pdf?v=sf65'],['历史 · 1000 圆桌与长桌','topics/living/tables.html?v=pf24'],['客厅','#living'],['餐边柜与冰箱','topics/living/kitchen-10.html?v=sofa2p6#try'],['门内尺寸表','topics/living/kitchen.html?v=sofa2p6#list'],['历史 · 南台与北椅','topics/living/kitchen-09.html?v=k09&s=team&move=1#compare'],['N · 餐柜与桌距','topics/living/kitchen-n.html?s=team#try'],['餐桌试摆','topics/living/index.html?v=sf65#meal'],['钢琴和沙发南移','topics/living/east.html?v=rack65']]
  })
  add('living','客厅',{links:[['旧案 · 沙发 2400 与阳台 · 第 3 页','topics/living/piano.pdf?v=sf65#page=3'],['餐厅与钢琴','#dining'],...source.living.links]})
  add('balcony','南阳台')
  add('main','主卧')
  add('guest','次卧')
  add('wash','卫浴总览',{short:'卫浴',wet:true})
  const washAreas = [
    ['basin','洗漱','双龙头盆与镜面','两人共用一个长盆，保持镜面开放。','核对实际盆沿、双龙头位置及从次卧门口看向镜面的视线。'],
    ['toilet','独厕','独立马桶间','单独使用，洗手在外侧公共台盆。','以马桶安装后的突出量复核前方距离，确认门套、排污与通风。'],
    ['change','更衣','生活柜与更衣区','取用浴巾、净衣和随身物品。推车留在生活柜附近。','核对挂衣、推车转向、弯轨和帘堆，避免占用公共通道。'],
    ['shower','洗浴','双淋浴与泡缸','北侧双淋浴，南侧预留泡缸。','缸位是平面预留，内腔、进出缸和门扇开启需按实物再核。']
  ]
  const washTrials={
    basin:'洗漱台长 1550，北段 1170 深 630，柱旁 380 深 550。两个出水点试留 750 中心距。',
    toilet:'独厕 1030 × 1150，马桶前试留 450，门洞 800。独厕北墙仍需核对原墙位与拟建墙位。',
    change:'北柜 680 × 460，推车向东出。更衣区到屏风内侧 720 × 1072，留 720 × 372 给独立挂衣架。屏风至次卧门 810，底脚处约 680。',
    shower:'北侧双淋浴预留 1330 × 1200，南侧缸位按 1300 × 700 试排。东侧设帘，门口留出进出位置。'
  }
  for (const [id,name,title,keep,next] of washAreas) {
    add(id,name,{title,keep,next,wet:true,trial:washTrials[id],
      links:[['卫浴总览','#wash'],['现状 · 卫浴与客餐厅图册','topics/living/piano.pdf?v=sf65'],['旧图 · 南缸和落地挂架','robe65.html?v=ab02']]})
  }
  for(const room of rooms){
    const view={all:'home',entry:'entry',utility:'north',kitchen:'north',hall:'hall',dining:'entry',living:'hall',wash:'north'}[room.id]
    if(view && room.id!=='kitchen')room.links=[['旧厨房 16 · 冰箱与北排','topics/living/kitchen-16.html#'+(room.id==='utility'?'north':'bar')],['旧厨房 15 · U 型与一字型','topics/living/kitchen-15.html?view='+(room.id==='all'?'home':room.id==='utility'?'kitchen':'public')],['厨房 13 · 水槽 750 与切配 700','topics/living/kitchen-13.html?v=prep700&view='+(room.id==='all'?'home':'detail')],['厨房 12 · 餐桌北移对照','topics/living/kitchen-12.html?view='+(room.id==='living'||room.id==='hall'?'living':view)],['洗漱台嵌柜与厨房联看','topics/living/kitchen-11.html?view=north&hob=1&v=cl3#recess'],['厨房 11 B′ · 北侧一字灶','topics/living/kitchen-11.html?hob=1&view='+(view==='hall'?'entry':view)],...(room.links||[])]
  }
  const byId = Object.fromEntries(rooms.map(room=>[room.id,room]))
  const dimsOn = opt => opt.dims ?? opt.room !== 'all'
  const w = r => r[2]-r[0], h = r => r[3]-r[1]
  const mx = r => (r[0]+r[2])/2, my = r => (r[1]+r[3])/2
  const size = r => w(r)+' × '+h(r)
  const length = r => Math.max(w(r),h(r))
  const bounds = (...rs) => [Math.min(...rs.map(r=>r[0])),Math.min(...rs.map(r=>r[1])),Math.max(...rs.map(r=>r[2])),Math.max(...rs.map(r=>r[3]))]
  const pad = (r,n) => [r[0]-n,r[1]-n,r[2]+n,r[3]+n]
  const coords = r => [r[0],r[1],w(r),h(r)].join(' ')
  const rect = r => 'M'+r[0]+' '+r[1]+'H'+r[2]+'V'+r[3]+'H'+r[0]+'Z'
  function wetGeometry(g, opt) {
    if (g.alt) return g.alt
    return {
      wet:[0,0,g.wet,opt.tub?1200:g.bottom], tub:opt.tub?[0,1200,g.wet,1900]:null,
      dry:[g.x,0,2170,850], cab:[g.x,850,2170,1550],
      ward:[30,g.base,1130,g.base+g.wardrobe],
      wc:[3260,120,4160,1320],bowl:[3485,120,3935,820],sink:[3610,1460,4160,2960],
      door:[g.wet,50,g.x,800],wcDoor:[3090,520,3260,1320]
    }
  }
  function build(opt, big = false) {
    const key = opt.room, dims = dimsOn(opt)
    const b = opt.scheme==='B', paired = !!opt.paired
    const alternate = ((b || paired) && ['kitchen','utility','entry','dining'].includes(key)) || (b && key==='basin')
    const northEnd = b?'冰箱南沿':'餐边柜南端'
    const chairName = b?'西南椅':'南座'
    const k=window.coldLine(opt.cold || 'inside')
    const dw=window.diningWall(opt,k)
    const bar=window.drinkStation(k,opt.bar,dw,opt), piano=window.pianoFit(opt), couch=window.sofaFit(opt)
    const west=window.westFit(opt)
    const spans=window.diningSpans(bar,piano,opt),meal=window.mealFit(opt)
    const g = window.currentGeometry(opt)
    const d = wetGeometry(g,opt)
    const {wet,tub,cab,dry,wc,bowl,sink,ward} = d
    const work=window.homeTrials.workFit(opt)
    const tea=window.teaFit(opt)
    const guestWest = d.west ?? 1420, guestEast = d.east ?? 2320
    const bedY = opt.fold ? 4930 : 3530
    const m = window.mainEntry, u = window.positionValet(opt.valetSite,opt.valetOpen)
    const gap = bedY-ward[3]+(work?.step?50:0), front = d.front ?? (g.alt ? null : g.pass)
    const shower = tub ? bounds(wet,tub) : wet
    const changing = bounds(dry,cab,...(d.cart?[d.cart]:[]),...(d.feet||[]))
    const cartInCabinet = d.dock || (d.cart && d.cart[0]<cab[2] && d.cart[2]>cab[0] && d.cart[1]<cab[3] && d.cart[3]>cab[1])
    const tallWC = h(wc)>w(wc)
    const {returnX,curtainX,stack}=window.northPassage
    // Some historical layouts draw the wet-area return in parts, not walls.
    const eastEnds=[...(d.walls||[]),...(d.parts||[])].filter(r=>r[1]===0&&r[0]>returnX)
    const rightX=eastEnds.length?Math.min(...eastEnds.map(r=>r[0])):3090
    const mouth=rightX-returnX
    const showCurtain=d.source===65
    const isStack=showCurtain&&opt.alt!=='65A'
    const passageName=rightX===3090?'独厕':'湿区'
    const groups = []
    const group = (title, ...items) => groups.push({title,items:items.filter(Boolean)})
    function wallGroup(){
      if(dw.enabled)group('餐边柜后墙 · 同一截面',['图示墙厚',dw.thickness],['后墙至入户左墙 · 未扣柜',dw.across],['后墙至玄关柜面',7470-dw.x],['L 柱外侧至东墙',3510],[dw.step?'门槽外至柱北端':'北墙至柱北端',dw.span],['薄墙多出的 80',dw.bath?'给卫浴':dw.step?'给餐厅':'未改薄'],['柱厚 · 保留',200])
    }
    function furnitureSpans(){
      const {entry,keys,tableEntry}=spans
      group('餐厅 · 家具前沿间距',entry&&[bar.label+'到玄关柜',entry.mm],
        keys&&[bar.label+'到钢琴前沿',keys.mm],
        ['桌边至玄关柜角 · 斜距约',tableEntry])
      if(!dims||!['all','dining'].includes(key))return
      const full=key==='all',z=full?207:126,t=full?18:11
      function measure(span,label){
        if(!span)return
        const {from,to,y,mm}=span
        lines+='<g stroke="'+pine+'" stroke-width="'+t+'"><path d="M'+from+' '+y+'H'+to+'" stroke-dasharray="'+(3*t)+' '+t+'"/>'+
          '<path d="M'+from+' '+(y-3*t)+'v'+(6*t)+'M'+to+' '+(y-3*t)+'v'+(6*t)+'"/></g>'
        word((from+to)/2,y,(full?'':label+' ')+mm,z,pine)
      }
      measure(entry,'到玄关柜')
      measure(keys,'到钢琴')
    }
    function tableMeasures(full){
      if(!dims)return
      const {west,east,y}=meal
      if(!bar.short)H(bar.edge,west,y,full?3270:3260,bar.gap,full?181:134)
      H(east,piano.front,y,y,full?piano.toBody:'琴身 '+piano.toBody,full?192:107)
      const {from:[ax,ay],to:[bx,by],mm}=piano.diagonal
      if(mm>0){
        lines+='<path d="M'+ax+' '+ay+'L'+bx+' '+by+'" fill="none" stroke="#973c1c" stroke-width="12"/>'
        for(const [x,v] of [[ax,ay],[bx,by]])lines+='<circle cx="'+x+'" cy="'+v+'" r="16" fill="#973c1c"/>'
      }
      const label=mm<0?'叠 '+(-mm):mm
      if(full)word(6710,3300,label,166,red)
      else{
        const x=(ax+bx)/2,ty=mm<250?3710:Math.max(3290,(ay+by)/2+120)
        lines+='<path d="M'+x+' '+(ay+by)/2+'V'+ty+'" stroke="#973c1c" stroke-width="8"/>'
        word(x,ty,mm<0?'重叠 '+(-mm):'凳角 '+mm,109,red)
      }
    }
    function westGroup(){
      if(west.ornament)group('斗柜南侧 · 细高摆件试放',['底座占位',240],['斗柜至摆件',west.ornament[1]-west.bottom],['摆件至帘位',west.line-west.ornament[3]])
      group('电视左侧 · 一列两层',['单只 · 宽 × 深 × 高',west.unit],['电视侧 · 叠放高度',west.h*2],['组合 · 宽 × 深 × 最高',west.size],['电视车至斗柜',west.gap],['柜端至阳台门线',west.tail],[west.curtain===200?'窗帘盒 · 预留':'旧占深对照',west.curtain],[west.spare<0?'与帘位重叠':'柜端至帘线',Math.abs(west.spare)],[west.over>0?'车超出墙端':'车退在墙内',Math.abs(west.over)],[northEnd+'至车北端',west.neck],['车角到'+chairName+' · 最近',west.corner])
    }
    function sofaCurtain(full=false){
      if(!b||!dims)return
      const x=7735,center=7290,gap=west.line-couch.bottom
      lines+='<g data-key="sofa-curtain"><path d="M6840 '+west.line+'H7870M'+x+' '+couch.bottom+'V7271M7675 '+couch.bottom+'h120M7675 '+west.line+'h120M7675 7271h120" stroke="#9e5832" stroke-width="'+(full?14:10)+'" fill="none"/></g>'
      if(gap<155){
        lines+='<path d="M7670 '+(west.line-gap/2)+'l-214 -222h-265" stroke="#9e5832" stroke-width="10" fill="none"/>'
        word(7270,west.line-255,'净空 '+gap,full?152:125,red)
      }else word(center,couch.bottom+gap/2,'净空 '+gap,full?145:122,red)
      word(center,west.line+west.curtain/2,(west.curtain===200?'帘盒 ':'旧帘位 ')+west.curtain,Math.min(full?145:117,west.curtain*.78),red)
    }
    function cabinetLabels(){
      if(!work&&!b){
        word(6210,5730,'地毯',123,ink)
        if(dims)word(6210,5880,'1600 × 2400',93,ink)
      }
      if(!b)word(7055,couch.sideY+35,dims?'Ø350':'边几',100,ink)
      sofaCurtain()
      if(west.clear&&dims&&!work)word(5980,7171,'柜距帘 '+west.spare,106,red)
      if(west.ornament&&!work)word(5080,6810,dims?'摆件 240':'摆件',104,ink)
      group('沙发旁试摆',['地毯 · 东西 × 南北','1600 × 2400'],['沙发压毯',7170-couch.front],['毯边至停车位',5570-4859],b?['原 Ø350 圆几','暂撤']:['圆边几 · 直径',350],!b&&['几面到沙发南端',60],!b&&['几面到帘线',west.line-couch.sideY-175])

      word(4525,west.top+280,'两只',120,ink,-90)
      if(!b||!work)word(5170,west.top+280,dims?'高 1100':'叠放斗柜',112,ink)
      V(west.top,west.bottom,4324,4090,560,129)
      if(dims&&!(work&&b)){
        H(west.left,west.right,west.top+550,west.top+550,400,100)
        const mid=(west.bottom+7271)/2
        lines+='<path d="M4724 '+west.bottom+'H4845V7271H4724M4845 '+mid+'L5130 7110H5340" fill="none" stroke="#9e5832" stroke-width="8"/>'
        word(5350,7110,'至门 '+west.tail,108,red)
        if(!b)word(6240,7171,(west.curtain===200?'帘盒 ':'旧帘位 ')+west.curtain,108,red)
      }
    }
    function passageGroup(){
      group('卫浴 → 家政 · 南北通道',
        showCurtain&&['帘线至独厕侧边',rightX-curtainX],
        ['西侧墙端至'+passageName+'侧边',mouth],
        isStack&&['帘堆突出处 · 试余',rightX-stack[2]])
    }
    const paper='#fffcf4', ink='#1b3e34', red='#973c1c', pine='#156351'
    let frame, clip, em, links='', lines='', words='', notes=''
    function view(area, margins, font, edge=55) {
      clip=pad(area,edge)
      const [l,t,r,b]=margins
      frame=[area[0]-l,area[1]-t,area[2]+r,area[3]+b]
      em=font
    }
    // Keep both ends of the passage in the crop, including the return of the L column.
    function basinFrame(){
      view([1950,1410,4360,3310],[130,245,310,150],86,120)
      word(2180,2780,'次卧',114)
      word(2180,2940,'东墙',98)
      word(4050,3080,'L 柱',103)
      H(3610,4160,3180,3340,550,88)
    }
    function basinPassage(){
      if(!dw.enabled||!['all','wash','basin','hall'].includes(key))return
      const wall=m.west, front=b?window.houseSchemes.layout.sink[0]:sink[0], pier=dw.parts.at(-1)[0]
      const full=key==='all',detail=key==='basin'
      const title='次卧东墙外侧至'
      group('洗漱台前与南侧柱边',[title+'洗漱台前沿',front-wall],[title+' L 柱',pier-wall])
      if(!dims)return
      const z=full?194:detail?100:130, pen=full?16:detail?8:11, tick=pen*4
      function mark(stop,y,label,color){
        const width=stop-wall
        lines+='<g data-passage="'+width+'" stroke="'+color+'" stroke-width="'+pen+'" fill="'+color+'">'+
          '<line x1="'+wall+'" y1="'+y+'" x2="'+stop+'" y2="'+y+'"/>'+
          '<path d="M'+wall+' '+(y-tick)+'v'+(tick*2)+'M'+stop+' '+(y-tick)+'v'+(tick*2)+'"/>'+
          [wall,stop].map((x,i)=>'<path transform="translate('+x+' '+y+') scale('+(i?-1:1)+' 1)" d="M0 0l'+(tick*1.7)+' '+(-tick*.58)+'v'+(tick*1.16)+'Z" stroke="none"/>').join('')+'</g>'
        word((wall+stop)/2,y,(full?'':label+' ')+width,z,color)
      }
      mark(front,full&&opt.beams?2850:2720,'台前',red)
      mark(pier,opt.beams?3250:3080,'柱边',pine)
      if(opt.beams)lines+='<path d="M'+pier+' 3180V3250" stroke="'+pine+'" stroke-width="'+pen+'"/>'
      if(!full){
        item([wall,2500,front,2959],title+'洗漱台前沿',front-wall)
        item([wall,2980,pier,3290],title+' L 柱',pier-wall)
      }
    }
    // 门洞、折扇后的余宽与可直行段共用实际端点。门外推车只限制第三条。
    function wetOpening(){
      const p=d.entry
      if(!p||!['wash','change','shower'].includes(key))return
      const wash=key==='wash', detail=key==='change'
      group('浴门与通行 · 未扣门框',['浴门洞',p.opening],!p.pocket&&['南端内折扇暂占',p.fold],
        !p.pocket&&['扣折扇后 · 名义余宽',p.clear],[p.parked?'柜前停车 · 直行':'移走推车 · 直行',p.straight],
        ['走道中心距北墙',p.center])
      if(p.pocket)group('墙袋推拉 · 条件试排',['北段墙袋长',p.doorNorth],['单片门扇',840],['纵向余量',p.doorNorth-840],['隔断总厚待核',120])
      if(!dims)return
      const pen=wash?10:6, tick=pen*3
      function mark(kind,x,y,end,name,color){
        const n=end-y
        lines+='<g stroke="'+color+'" stroke-width="'+pen+'" fill="none">'+
          '<line data-bath-'+kind+'="'+n+'" x1="'+x+'" x2="'+x+'" y1="'+y+'" y2="'+end+'"/>'+
          '<path d="M'+(x-tick)+' '+y+'h'+(tick*2)+'M'+(x-tick)+' '+end+'h'+(tick*2)+'"/></g>'
        word(x,(y+end)/2,name+' '+n,wash?104:detail?71:79,color,-90)
      }
      const x=wash?[1125,1385,1625]:detail?[1110,1290,1600]:[1550,1715,1880]
      mark('opening',x[0],p.doorNorth,p.doorSouth,'洞口',red)
      if(!p.pocket)mark('clear',x[1],p.doorNorth,p.end,'折后',pine)
      mark('straight',x[2],p.start,p.end,'直行',red)
      if(!wash){
        const start=d.door[2], stop=x[0]
        lines+='<path d="M'+stop+' '+p.doorSouth+'H'+start+'M'+stop+' '+p.doorNorth+'H'+(detail?start:x[1])+
          'M'+start+' '+p.end+'H'+x[2]+'M'+x[2]+' '+p.start+'H'+(detail?start:x[1])+'" fill="none" stroke="#795648" stroke-width="4" stroke-dasharray="17 12"/>'
      }
    }
    function guestApproach(){
      const p=d.entry
      if(!dw.enabled||(!p&&!d.screen)||!['all','wash','guest','hall','change'].includes(key)||key==='change'&&!p)return
      const full=key==='all', small=key==='guest'
      const door=p?p.threshold:2380
      if(p)group('次卧门正前方 · 沿门洞中线',['合帘 · 门线至帘线',door-p.stops.closed],
        ['开帘 · 门线至推车',door-p.stops.open],['开帘移车 · 门线至柜前',door-p.stops.away])
      else group('次卧门正前方',['屏风南沿至次卧门线',door-d.screen[3]],['支脚南端至次卧门线',door-d.feet.at(-1)[3]])
      if(!dims)return
      const pen=full?16:key==='change'?6:9, tick=full?55:pen*3.5
      function depth(x,y,description,color){
        const depth=door-y, z=full?164:key==='change'?80:small?101:115
        lines+='<g stroke="'+color+'" stroke-width="'+pen+'" fill="none">'+
          '<line data-door-clearance="'+depth+'" x1="'+x+'" x2="'+x+'" y1="'+y+'" y2="'+door+'"/>'+
          '<path d="M'+(x-tick)+' '+y+'h'+(tick*2)+'M'+(x-tick)+' '+door+'h'+(tick*2)+'"/></g>'
        word(x,p?2040:(y+door)/2,(full?'':description+' ')+depth,z,color,-90)
        if(!full)item([x-80,p?1700:y,x+80,door],description+'至次卧门线',depth)
      }
      if(p)depth(p.axis,p.stop,p.to,red)
      else{
        const foot=d.feet.at(-1)
        depth(1800,d.screen[3],'屏风',red)
        depth(mx(foot),foot[3],'支脚',pine)
      }
      lines+='<path d="M'+guestWest+' '+door+'H'+guestEast+'" stroke="#795648" stroke-width="'+pen+'" stroke-dasharray="26 21"/>'
    }
    function word(x,y,t,z=em,color=ink,angle=0,halo=paper) {
      words+='<text transform="translate('+x+' '+y+') rotate('+angle+')" fill="'+color+'" stroke="'+halo+'" stroke-width="'+z*.23+'" stroke-linejoin="round" paint-order="stroke" font-size="'+z+'" font-weight="650" text-anchor="middle" dy=".34em">'+t+'</text>'
    }
    function tag(x,y,t,sub,z=em,a=0){
      const show=dims && sub!=null
      const dy=show ? z*.62 : 0
      word(x+(a? -dy:0),y-(a?0:dy),t,z,ink,a)
      if(show)word(x+(a?dy:0),y+(a?0:dy),sub,z*.91,red,a)
    }
    function block(r,name,value=size(r),rotate=false) {
      const a=rotate?-90:0
      const long=rotate?h(r):w(r), short=rotate?w(r):h(r)
      const fs=Math.min(em,long/(name.length+.32),short/(dims?2.5:1.35))
      const sub=dims && value && long>fs*(String(value).length*.53) ? value : null
      tag(mx(r),my(r),name,sub,fs,a)
    }
    // A dimension chain shares its exact endpoints with the plan geometry.
    function ruler(v,c,a,b,offset,label,fs=em*.95) {
      if(!dims)return
      const z=Math.min(fs,Math.abs(b-a)/(String(label??b-a).length*.61+.85))
      const axis=v?'translate('+offset+' 0) rotate(90)':'translate(0 '+offset+')'
      const end=(v?offset-c:c-offset)
      const tick=em*.21
      lines+='<path d="M'+a+' '+end+'V0H'+b+'V'+end+'M'+a+' '+(-tick)+'v'+(tick*2)+'M'+b+' '+(-tick)+'v'+(tick*2)+'" transform="'+axis+'" fill="none" stroke="#795648" stroke-width="'+em*.058+'"/>'
      const mid=(a+b)/2
      word(v?offset:mid,v?mid:offset,label??b-a,z,red,v?-90:0)
    }
    const H=(a,b,at,y=at,t,f)=>ruler(false,at,a,b,y,t,f)
    const V=(a,b,at,x=at,t,f)=>ruler(true,at,a,b,x,t,f)
    function zone(id,r) {
      links+='<a href="#'+id+'" class="zone" aria-label="查看'+byId[id].name+'"><path d="'+(typeof r==='string'?r:rect(r))+'"/></a>'
    }
    function caption(id,x,y,z=em) { word(x,y,byId[id].short||byId[id].name,z) }
    function bathZones() {
      zone('shower',wet)
      if(tub) zone('shower',tub)
      zone('change',dry)
      zone('change',cab)
      zone('toilet',wc)
      zone('basin',sink)
      if(d.ledge)zone('basin',d.ledge)
    }
    if(key==='all'){
      view([-126,-1754,8005,8930],[480,535,530,520],278,60)
      zone('entry',[6558,0,7870,b?houseSchemes.layout.entryEnd:2075])
      zone('utility',[2190,-1574,b?3560:4360,0])
      zone('kitchen',b?'M3560 -1574H6558V'+houseSchemes.layout.counter[3]+'H4360V0H3560Z':[4360,-1574,6558,k.door])
      zone('hall','M2520 2380H3610V2980H4360V4283H2520Z')
      zone('dining','M4360 '+(b?houseSchemes.layout.counter[3]:k.door)+'H6558V'+(b?houseSchemes.layout.entryEnd:2075)+'H7870V4125H4360Z')
      zone('living',[4294,4125,7870,7271])
      zone('guest','M0 '+g.base+'H'+g.bay+'V2500H2400V5380H0Z')
      zone('main','M0 5500H2520V4403H4174V8391H0Z')
      zone('balcony',[4294,7271,7870,8443])
      zone('wash','M0 0H'+dw.west+'V2580H4160V2980H3610V2380H'+g.x+'V'+(g.base-120)+'H0Z')
      bathZones()
      zone('utility',[returnX,0,rightX,550])
      H(returnX,rightX,0,0,mouth,222)
      if(showCurtain)H(curtainX,rightX,372,386,rightX-curtainX,205)
      passageGroup()
      caption('utility',b?2820:3170,-525,b?243:278)
      caption('kitchen',b?5030:5440,b?-545:400)
      caption('entry',7050,910)
      caption('hall',3090,3650,222);caption('living',5730,b?4900:5220,300);tag(meal.x,meal.y+80,'餐厅',b?meal.length+'×800':meal.folded?'折叠':'Ø 1200',b?152:200)
      caption('guest',1120,4210,300);caption('main',1460,6730,300)
      caption('balcony',6082,7810,275)
      caption('toilet',mx(wc),my(wc),215);caption('basin',mx(sink),b?2360:my(sink),203)
      if(b)word(3925,1570,'清洁柜',144)
      caption('shower',mx(wet),d.single?940:my(wet),226);caption('change',mx(dry),d.entry?1205:my(dry),209)
      word(piano.front+395,b?3150:3260,'钢琴',178);tag(couch.front+500,couch.center,'沙发',couch.width,211)
      word(4518,west.center,'电视车',180,ink,-90)
      tag(work&&b?4520:work?5090:5330,west.top+360,work&&b?'斗柜':'斗柜 ×2',560,work?130:185);westGroup()
      word(3874,6380,'衣柜',203);word(2070,8620,'飘窗',199)
      if(b){
        word(3752,-1220,'出餐',145);word(4428,-1249,'灶',175);word(5260,-1249,'切配',170);word(6030,-1249,'水槽',166)
        tag(5060,244,'横台','1398×850',167)
        word(4560,1500,'餐边柜',157,ink,-90);word(4660,2730,dims?'600 L':'冰箱',174,ink,-90)
      }else word(4678,-1274,'出餐',155)
      if(!b){word(4650,k.fridge+425,'冰箱',174);word(6230,127,'水槽',167);word(6233,426+k.bench/2,'万能台',145,ink,k.bench>=600?-90:0)}
      if(bar.short)word(bar.back+225,2130,'咖啡',145)
      word(mx(ward),my(ward),'衣柜',192)
      word(702,-1220,'北 ↑',255)
      H(2190,6558,-1754,-2030);H(6850,7700,-170,-555)
      V(0,7271,8005,8270);V(7271,8443,8005,8270);sofaCurtain(true)
      V(2500,5380,-126,-375);V(5500,8391,-126,-375)
      H(0,4174,8930,9160);H(4294,7870,8600,9160)
      if(!work)H(4859,couch.front,b?4510:5660,b?4510:5660,couch.clear,231)
      if(!b)tableMeasures(true)
      else if(dims){
        word(6140,-537,'900',196,red)
        word(6140,161,'口 800',176,red)
        V(meal.south,couch.top,meal.x,5750,undefined,158)
      }
      if(dw.enabled)H(wc[0],wc[2],1080,1080,w(wc),194)
      if(dims){
        if(!b){word(5440,820,'948',222,red);word(7040,1300,'912',222,red)}
        word(1180,4620,'2400',230,red);word(1440,7150,'床宽 1800',230,red)
      }
      if(!b)furnitureSpans()
      group('全屋主要量线',['北侧厨房与家政','4368'],['入户门洞 · 暂估','850'],['客餐厅开间','3576'],['客餐厅纵深','7271'],['主卧东西向','4174'],['次卧主体','2400 × 2880'])
      wallGroup()
      if(b){
        group('北排和横台',['北排','2998 × 650'],['台高暂按',860],['K10 灶面 / 切配','960 / 750'],['洗碗机','切配下'],['灶前走道',900],['右侧入口目标 · 未扣框',800],['横台','1398 × 850'],['空台 · 电器架以东','1058 × 850'],['台下西段 / 东段','798 / 600'],['吧位总长 / 腿深','998 / 250'],['清洁柜移至洗漱台','350 × 650'])
        group('餐厅与客厅',['600 L 法式机位 · 朝东','900 × '+meal.depth],['上门至桌沿 · 横向',meal.doorGap<0?'重叠 '+(-meal.doorGap):meal.doorGap],['餐边柜',bar.size],['餐桌 · 北沿固定',meal.length+' × 800'],['桌心距入户线',meal.y],['玄关柜长度',houseSchemes.layout.entryEnd],['柜至琴',piano.top-houseSchemes.layout.entryEnd],['琴至沙发',couch.top-piano.bottom],['电视车 / 沙发中心',west.center+' / '+couch.center],['沙发外宽',couch.width],['东北椅至玄关柜',meal.entryBack],['西南椅至冰箱北门',meal.northClear],['沙发至帘位 · 净空',couch.balcony-west.curtain],['窗帘盒预留',west.curtain],['至门线 · 含帘盒',couch.balcony],['东南椅至琴凳',meal.benchGap(piano.left,piano.north)],['电视车至沙发',couch.clear])
        group('卧室和卫浴',['主卧入口柜前',1054],['次卧柜前',gap],['独厕宽度',w(wc)],['双龙头盆可用长度',1200])
      }else group('通行',['冰箱位置',k.outside?'门外试排':'门内优先'],['万能台',k.bench+' × 650'],['餐厅 · '+bar.label,bar.size],meal.folded?['折叠桌面','1200 × 900']:['圆桌直径',1200],['西座 · 柜前留深',bar.gap],['钢琴位置','贴东墙'],['桌边至琴身',piano.toBody],['桌边至琴凳 · '+piano.name,piano.clearance],['沙发 · 宽 × 深',couch.size],['沙发南端至阳台线',couch.balcony],['电视车到沙发',couch.clear],['独厕宽度',w(wc)],['厨房两排柜间','948'],['厨房至家政开口','800'],['玄关满深段','912'],['主卧入口柜前','1054'],['次卧柜前',gap])
      notes=b?window.houseSchemes.differences.all.note+(!piano.lane&&opt.route?'当前组合尚未验证东侧转弯，洄游线画到厨房口为止。':''):(dims?'绿线量家具前沿。餐桌西侧留给一人坐，第二人坐南侧。':'点图中区域查看细节。')+(!piano.lane&&opt.route?'当前琴凳占道，洄游线画到厨房口为止。':'')+'北侧 4368 与早期量线 4261 的端点待复核。'
    }
    if(alternate){
      const diagonal=(a,b)=>{if(dims)lines+='<path d="M'+a.join(' ')+'L'+b.join(' ')+'" fill="none" stroke="#973c1c" stroke-width="9"/>'}
      window.schemeDrawings.detail(key,{opt,diagonal,view,basinFrame,word,tag,H,V,item,group,zone,meal,piano,west,couch,dims})
      notes=window.houseSchemes.studyFor(key,opt).note
      if(key==='utility'){
        passageGroup()
        if(isStack)H(stack[2],rightX,(stack[1]+stack[3])/2,426,'帘堆 '+(rightX-stack[2]),106)
        if(showCurtain)H(curtainX,rightX,372,688,'帘线 '+(rightX-curtainX),103)
      }
    }
    if(!alternate && key==='kitchen'){
      view([4360,-1574,6558,k.outside?k.sideTop:k.door],[460,465,510,395],116,40)
      H(4360,6558,-1574,-1925)
      H(4360,4979,-1574,-1740); H(4979,5839,-1574,-1740); H(5839,6558,-1574,-1740)
      V(-1574,-924,6558,6770)
      V(-924,-324,6558,6770);V(-324,426,6558,6770,'槽长 750',105);V(426,k.end,6558,6770)
      V(-1574,k.end,6558,6930)
      V(-924,-124,4360,4160);V(-124,606,4360,4160);V(k.fridge,k.fridge+850,4360,4160)
      H(4360,5040,k.outside?k.sideTop:k.door,Math.max(k.door,k.sideTop-124)+225);H(5040,5908,k.door,Math.max(k.door,k.sideTop-124)+225);H(5908,6558,k.end,Math.max(k.door,k.sideTop-124)+225)
      tag(5409,-1274,'灶面','860 × 460')
      tag(4664,-1274,'出餐','灶左',99);word(6249,-1274,'转角',100)
      if(dims)lines+='<path d="M5908 -1574V-924" fill="none" stroke="#ac421e" stroke-width="19" stroke-dasharray="38 15"/>'
      block([5908,-924,6558,-324],'切配','600');word(6233,-403,'台下洗碗机',82)
      block([5983,-324,6463,426],'大单槽','750 × 480',true)
      block([5908,426,6558,k.end],'万能台',k.bench+' × 650',k.bench>650)
      block([4360,-124,4960,606],'电器高柜','730')
      block([4360,k.fridge,4960,k.fridge+850],k.outside?'冰箱在外':'冰箱','850 × 600',true)
      if(k.west>=200)block([4360,606,4960,k.end],'短台',String(k.west))
      tag(4660,-524,'家政口','800',108)
      H(4960,5908,480)
      word(5434,270,'操作通道',110)
      word(5440,k.outside?k.door+265:k.end-147,'餐厅入口',112)
      zone('utility',[4360,-924,4960,-124])
      group('厨房边界与走道',['图上宽 × 至台端','2198 × '+(k.end+1574)],['北墙至入户线','1574'],['入户线至台端',k.end],['至门槽外沿',k.door],['两排柜间','948'],['移门口预留','868'],['台外至玄关柜','912'])
      group('高低台试排 · 完成面高度',['东侧洗切、长台与东北角','860'],['灶台与灶左出餐','800'],['暂定高差','60'],['灶面至交界 · 水平','69'])
      group('厨房空间分配',['入户线以北 · 深 1574','约 3.46 ㎡'],['入户线以南 · 至门槽外沿','约 '+(2198*k.door/1e6).toFixed(2)+' ㎡'],['厨房至门槽外沿','约 '+(2198*(1574+k.door)/1e6).toFixed(2)+' ㎡'],['万能台朝玄关的一边',k.bench],['朝餐厅的台端','650'])
      group('北面 · 烹饪',['北台','2198 × 650'],['灶下柜宽','900'],['灶具面板','860 × 460'],['灶中心距西边','1049'],['灶面左侧 / 右侧','619 / 719'])
      group('东面 · 洗切备餐',['台面深度','650'],['切配段','600'],['同高转角与切配直段','1250'],['槽柜试排','850 × 650'],['水槽成品长 · 含边框','750'],['水槽前后宽 · 含边框','480'],['万能台',k.bench+' × 650'],['厨房侧暂留','75'],['玄关侧暂留','95'],['槽外框 / 柜体过墙端','426 / 526'])
      group('西面 · 出餐与家政',['灶左出餐 · 计入北台','619 × 650'],['电器高柜','730 × 600'],['冰箱试摆','850 × 600'],['移门收纳预留','680 × 100'],['家政开口','800'],['冰箱位置',k.outside?'移门外':'移门内'],k.outside&&['高柜南侧过渡段',k.west],k.outside&&['门槽外沿至冰箱 · 暂留',k.reserve],['门槽外沿至圆桌北沿',k.back])
      group('电器柜 · 暂定高度分区',['通顶柜宽 × 深','730 × 600'],['设备列宽','600'],['下层消毒柜','100 – 750'],['中层微烤一体机','800 – 1300'],['柜顶净高','待复尺'])
      group('开门试排 · 各伸出 600',['高柜下层消毒柜位','600 × 600'],['切配台下洗碗机净宽','600'],['万能台下可分柜',k.storage],['两门投影南北错开','265'],['高柜拉出后局部余','348'])
      notes=k.outside?'试排冰箱在门外。家政口仍留 800，切配台下洗碗机不动。门槽 100，至冰箱另试留 54。先复核冰箱转轴、移门联动和上折窗收口。':'家政排柜和墙不动。厨房北台与洗烘柜前沿对齐，高柜、冰箱、门槽北移 124。万能台止于冰箱南端，门槽在外侧再占 100。家政口 800 待核隔断净宽，仍保留两处隔断。灶面暂左移 50，右侧至高低交界余 69。冰箱位宽 850，要留 900 走道，含门把与背隙总深最多 648。洗碗机在切配台下，转角须核净开口与拉手，开门占炒菜位。原图净深 1454。量到原隔墙背面才是 1574，墙厚暂按 120。'
    }
    if(!alternate && key==='utility'){
      view([showCurtain?1330:1840,-1574,4570,d.entry?1750:showCurtain?1510:450],[310,400,300,260],103,48)
      H(returnX,rightX,0,-176,'墙口 '+mouth,115)
      if(isStack)H(stack[2],rightX,(stack[1]+stack[3])/2,79,'帘堆 '+(rightX-stack[2]),109)
      if(showCurtain){
        H(curtainX,rightX,372,372,'帘线 '+(rightX-curtainX),111)
        word(2638,830,'北行 ↑',124)
        word(1810,234,'生活柜',111)
        word(3710,1010,'独厕',132)
        word(1790,d.entry?1210:895,'更衣',109)
        if(d.entry&&d.cart)word(1790,my(d.cart),'推车',102)
        zone('wash',[1330,0,2170,1500])
        zone('toilet',wc)
      }
      passageGroup()
      H(2190,4290,-1574,-1870)
      H(2190,2840,-1574,-1710);H(2840,3490,-1574,-1710);H(3490,4290,-1574,-1710)
      V(-1574,-924,2190,1960)
      V(-924,-120,3420,3420,'原墙 804',108);V(-924,0,3970,3970,'拟建 924',108)
      V(-924,-124,4570,4700)
      tag(2515,-1249,'洗衣列','650',103);tag(3165,-1249,'烘干列','650',103)
      tag(3890,-1249,'清洁柜','800',105)
      word(2730,-515,'柜前通道',115);word(4490,-475,'厨房口',89,ink,-90)
      if(!showCurtain)word(2640,226,'通往过道 ↓',108)
      zone('kitchen',[4200,-924,4570,-124])
      group('家政排柜 · 西至东',['排柜合计','2100 × 650'],['洗衣机列','650 × 650'],['烘干机列','650 × 650'],['清洁收纳列','800 × 650'])
      group('洗烘柜前 · 两种墙位',['原图南北净深','1454'],['原墙保留 · 1454 − 650','804'],['拟建墙南移 · 待确认','120'],['拟建墙位 · 1574 − 650','924'],['西窗跨度','待复尺'])
      group('厨房侧调整 · 家政区不动',['通往厨房的开口','800'],['旧案开口','974'],['高柜北移','124'],['灶台加深','50'])
      notes='柜列数值是预留位。两台迷你机、扫地机、表位与西窗另核，不能据此确定设备型号。'
    }
    if(key==='utility'){
      // Distances share the west inside corner. The marks use range midpoints.
      const origin=2190, wall=-1574
      if(dims){
        frame[1]=-2780
        lines+='<g data-meter="estimate" fill="none" stroke="'+red+'"><path d="M2190 -2580V-1574" stroke-width="9"/><circle cx="2190" cy="-1574" r="20" fill="'+red+'"/>'
        word(1660,-2510,'北墙西内角',116,ink)
        word(1660,-2310,'从 0 起量',115,ink)
        word(1660,-2100,'照片估算',112,red)
        for(const [offset,y,name] of [[475,-2550,'右侧管线 约 450–500'],[325,-2320,'燃气表中心 约 300–350'],[200,-2090,'表壳左缘 约 200']]){
          const x=origin+offset
          lines+='<path d="M'+origin+' '+y+'h'+offset+'" stroke-width="12"/><path d="M'+x+' '+y+'V'+wall+'M'+x+' '+y+'H2800" stroke-width="7" stroke-dasharray="20 14"/><circle cx="'+x+'" cy="'+y+'" r="20" fill="'+red+'"/><circle cx="'+x+'" cy="'+wall+'" r="18" fill="'+red+'"/>'
          word(3520,y,name,127,red)
        }
        lines+='</g>'
      }else{
        lines+='<circle cx="2515" cy="-1574" r="28" fill="'+red+'"/>'
        word(2515,-1750,'燃气表 · 估位',112,red)
      }
      group('燃气表 · 从北墙西内角向东估算',['表壳左缘','约 200'],['表中心','约 300～350'],['右侧管线','约 450～500'],['表位离地 · 旧记录','约 1300'])
      notes='表位在西侧首列 650 范围内。虚线按照片估值示意，范围取中点落图。先实测表壳、阀门和管道外廓及离墙深度，再定柜体。'+notes
    }
    if(!alternate && key==='entry'){
      view([6380,-880,7870,2710],[350,250,470,320],110,55)
      H(6850,7700,-75,-350);H(6558,7470,1230)
      H(7470,7870,2075,2270)
      V(0,k.end,6380,6200)
      V(0,750,7870,8050);V(750,1300,7870,8050);V(1300,1575,7870,8050);V(1575,2075,7870,8050);V(2075,piano.top,7870,8050)
      V(0,2075,7870,8230)
      tag(7040,670,'玄关','柜深 400',116);word(7220,-700,'入户 ↓')
      word(7670,315,'挂伞',89,ink,-90);word(7670,1025,'随手台',102,ink,-90)
      word(7670,1437,'鞋柜',90,ink,-90);word(7670,1825,'长挂',102,ink,-90)
      word(6472,k.end/2,'厨房台边',98,ink,-90)
      wallGroup()
      furnitureSpans()
      group('入户与过道',['门洞暂估','850'],['门边暂估','170'],['东墙至厨房台边','1312'],['玄关柜满深','400'],['相对段通道','912'],['入户至台端',k.end],['满深柜与台面并行',k.end-390],['门洞直对柜前','620'])
      group('沿墙分段 · A 试排',['玄关柜总长','2075'],['门边含镜槽','750'],['镜槽宽','90'],['随手台外宽 / 内净','550 / 514'],['通高鞋柜外宽 / 内净','275 / 239'],['长挂区','500'],['柜尾至钢琴',piano.top-2075],['暂定台高','1050'])
      notes='门内 390 起到满深。通高鞋柜试按每层一双，净宽 239 还要核铰链与鞋底最宽处。钢琴保留原位。'
    }
    if(!alternate && key==='dining'){
      view([dw.enabled?3740:4360,0,7870,4800],[275,275,340,130],140,48)
      H(dw.x,7870,0,-128,dw.enabled?'墙到墙 '+dw.across:'3510')
      H(6558,7470,870,870,'入口 912',122)
      word(7005,300,'入户 ↓',121)
      word(4670,k.fridge+425,'冰箱',119)
      if(!k.outside)word(4650,260,'电器柜',109)
      word(6220,426+k.bench/2,'万能台',109,ink,-90)
      word(couch.front+500,4510,'沙发',128)
      word(4560,4540,'电视车',112,ink,-90)
      const corner=meal.distance(7470,2075)
      if(dims){
        const [x,y]=corner.from
        lines+='<path d="M'+x+' '+y+'L7470 2075" stroke="#973c1c" stroke-width="9" fill="none"/>'
        word(6870,2270,'柜角 '+corner.mm,108,red)
        lines+='<path d="M6880 2340V2544" stroke="#973c1c" stroke-width="8"/>'
      }
      if(dw.enabled){
        word(4010,3080,'L 柱',101,ink)
        if(dims)word(3960,2140,'墙厚 '+dw.thickness,107,red,-90)
        wallGroup()
      }
      if(!bar.clear)V(bar.top,bar.bottom,bar.back,dw.enabled?3570:4160);V(2500,4050,7870,8080)
      tableMeasures(false)
      H(piano.front,piano.rear,2500,2350,piano.depth,105)
      if(!piano.parked)word(piano.left+214,3290,'琴凳',103,ink,-90)
      V(k.door,meal.north,meal.x,5320,k.back,116)
      tag(meal.x,meal.y+48,meal.folded?'折叠':'圆桌',meal.folded?'1200×900':'Ø 1200',meal.folded?129:151)
      word(meal.west-290,3600,'西座',119)
      word(meal.x,4130,'南座',119)
      if(piano.lane)word(5780,4480,dims?'试走 600':'往客厅 ↓',125,pine)
      else word(6550,4100,'通道受限',112,red)
      if(bar.short)word(bar.back+225,2130,'咖啡柜',103,ink)
      else if(!bar.clear)word(bar.back+bar.depth/2,bar.top+bar.length/2,'成品餐边柜',118,ink,-90)
      if(k.outside&&dims)word(4650,k.fridge+609,'850 × 600',88,red)
      word(piano.front+420,3250,'立式钢琴',132,ink,-90)
      word(7670,1420,'玄关柜',116,ink,-90)
      word(5815,k.door+190,'厨房口',115)
      furnitureSpans()
      group(meal.folded?'两人已坐 · 折叠':'两人已坐 · 展开',meal.folded?['折叠桌面','1200 × 900']:['圆桌直径',1200],['座位 · 宽 × 占深','450 × 500'],['西座 · 柜面至桌沿',bar.gap],['西座椅背至柜面 · 不通行',meal.seats[0][0]-bar.edge],['南座右侧至琴身 · 横向',piano.front-meal.seats[1][2]],['南座至沙发角 · 斜距约',Math.round(Math.hypot(couch.front-meal.seats[1][2],couch.top-meal.seats[1][3]))],['桌心距入户线',meal.y],['桌心距东墙',7870-meal.x],['桌北沿至门槽外沿',k.back],[bar.label+' · 成品',bar.size])
      group('东侧通行 · 入户到客厅',['桌沿至琴身',piano.toBody],['桌沿至凳角 · '+piano.name,piano.clearance],['600 宽通行带',piano.lane?'可通过':'受限'],['琴身 · 沿墙长 × 深',piano.body],['钢琴位置','贴东墙'],['琴凳 · 宽 × 深',piano.stool],['琴凳中心南移',piano.state==='south'?'400':'0'],['入户线到琴北端',piano.top],['琴北端至玄关柜',piano.top-2075],['琴南端至沙发',4200-piano.bottom])
      notes=(piano.lane?'浅绿带按 600 宽试走，柜门关闭，两把餐椅均已坐人。':'琴凳占道，当前无法通过 600 宽的试走带。')+(dims?'绿虚线量家具前沿，红斜线量桌沿到柜角和凳角。':'')+'西座从侧面进出。'
    }
    if(key==='living'){
      if(b||paired){
        view([4294,895,7870,7271],[615,375,410,220],150,65)
        H(4294,7870,895,723)
        const rear=meal.south
        if(b)V(meal.south,couch.top,meal.x,6100)
        else V(rear,couch.top,meal.x,6430,couch.top-rear)
        word(meal.x,meal.y,b?'伸缩桌':meal.folded?'折叠桌':'圆桌',162)
        if(!b)word(meal.x,meal.south+238,'南座',123)
        word(7650,b?3150:3210,'钢琴',144,ink,-90)
        word(4560,b?1510:2430,'餐边柜',125,ink,-90)
        if(b){word(4660,2730,dims?'600 L':'冰箱',141,ink,-90);item(window.fixedDiningB.fridge,'600 L 法式机位','900 × '+meal.depth)}
        group('餐椅与客厅',['桌南沿到沙发 · 纵向',couch.top-meal.south],[b?'南排椅边至沙发 · 纵向':'南座到沙发 · 纵向',couch.top-meal.seats[1][3]],['桌心距入户线',meal.y])
      }else{
        view([4294,3940,7870,7271],[615,375,410,220],150,65)
        H(4294,7870,3940,3740)
      }
      V(4283,7271,4294,3825);V(couch.top,couch.bottom,couch.back,8115);if(!b)V(couch.bottom,7271,couch.back,8115)
      if(!work)H(4859,couch.front,b?4670:5500)
      tag(5800,b?4420:5050,'客厅',work||b?null:'通道',147)
      tag(couch.front+500,couch.center,'沙发',couch.size,160,-90)
      word(4550,west.center,'电视车',151,ink,-90)
      cabinetLabels()
      V(west.start,west.end,4324,4090,1720,128)
      if(dims){
        lines+='<path d="M4294 4283H4970" stroke="#994a28" stroke-width="10" stroke-dasharray="28 18"/>'
        word(5370,4275,west.over>0?'探出 '+west.over:'退入 '+(-west.over),115,red)
      }
      if(b&&dims&&!work){
        lines+='<path d="M4859 '+west.center+'H5680L6010 '+couch.center+'H'+couch.front+'" fill="none" stroke="#9e5832" stroke-width="9" stroke-dasharray="24 24"/>'
        word(5540,west.clear?5160:4940,'沙发偏南 '+couch.offset,112,red)
      }
      westGroup()
      if(!work&&(!b||tea[1]<6000))word(6180,6880,'南阳台 ↓',134)
      furnitureSpans()
      group('观看与通行',['图上开间','3576'],['电视墙长度','2988'],['电视车图示','1720 × 535'],['车至沙发前沿',couch.clear],[!couch.offset?'电视与沙发中心差':couch.offset<0?'电视车中心偏南':'电视车中心偏北',Math.abs(couch.offset)],['沙发背距',String(couch.gap)],['斗柜面至沙发',couch.front-west.right])
      group('东墙 · 北至南',['玄关',b?houseSchemes.layout.entryEnd:2075],['玄关至钢琴',piano.top-(b?houseSchemes.layout.entryEnd:2075)],['钢琴',piano.body],['钢琴位置','贴东墙'],['琴至沙发',couch.top-piano.bottom],['沙发 · 沿墙宽 × 收起深',couch.size],['沙发至帘位 · 净空',couch.balcony-west.curtain],['窗帘盒预留',west.curtain],['至门线 · 含帘盒',couch.balcony])
      notes=(west.clear?'撤摆件，电视车南移 '+(-west.shift)+'，斗柜南移 350。':west.shift?'车位北移 '+west.shift+'，车头超出墙端 '+west.over+'。':'原车位，柜端至帘位 '+west.spare+'。')+(b?piano.name+'，沙发到帘位净空 '+(couch.balcony-west.curtain)+'，再加帘盒 '+west.curtain+'。':'斗柜只放一列。地毯与圆边几按试摆尺寸，电动脚托和地毯边缘需复核。')+'沙发南端到阳台线 '+couch.balcony+'，去阳台从沙发前走。电视车停好后，中心比沙发'+(couch.offset<0?'偏南 ':'偏北 ')+Math.abs(couch.offset)+'。车至沙发量外沿，实际观影距离取眼睛到屏幕。'+(work?'桌椅占位另量。脚托按外廓试算，机械行程和后仰待核。':'主图移开桌椅量距，电动靠背和脚托展开另核。')
    }
    if(key==='balcony'){
      view([4294,5740,7870,8443],[395,215,425,385],156,85)
      cabinetLabels();westGroup()
      H(4294,7870,8443,8670);V(7271,8443,7870,8110)
      if(!b)V(couch.bottom,7271,couch.back,8110)
      word(couch.front+500,6140,'沙发',134)
      if(!work&&(!b||tea[1]<6000))word(5970,6660,'去阳台 ↓',142)
      group('东墙 · 沙发南端',['沙发 · 沿墙宽 × 收起深',couch.size],['至门线 · 含帘盒',couch.balcony],[west.curtain===200?'南端至窗帘盒预留线':'旧占深 '+west.curtain+' · 余',couch.balcony-west.curtain],['沙发背距',String(couch.gap)])
      word(6080,7820,'开放阳台',188);word(6080,7450,'客厅门线',130)
      group('平面与高度',['合图宽 × 深','3576 × 1172'],['现场记录宽度','3570'],['另一进深记录','1326'],['栏杆长度记录','3416'],['阳台口梁底 · 现状地面起','2376'],['客厅原顶','2753'],['同基准推算下挂','约 377'],['梁底南北进深','待量'])
      notes='西侧斗柜距门线 '+west.tail+'，'+(west.spare>=0?'扣帘位余 '+west.spare:'帘位差 '+(-west.spare))+'。东侧沙发到帘位 '+(couch.balcony-west.curtain)+'，加帘盒 '+west.curtain+' 到门线共 '+couch.balcony+'。门件、帘堆超出预留线的部分另扣。1172 与 1326 的端点待复测。'
    }
    if(key==='hall'){
      view([1370,d.entry?0:b||paired?1050:dw.enabled?1300:2130,b||paired?7030:6150,4800],[310,310,180,225],124,40)
      H(guestWest,guestEast,2380,dw.enabled?2530:2060)
      H(m.hinge,m.hinge+m.span,m.north,4770)
      V(3180,m.north,4060)
      V(3180,west.start,4570,4610,west.neck,136)
      const sy=meal.seats[1][3],sx=b?Math.max(4859,meal.seats[1][0]):meal.seats[1][0]
      if(dims&&!b){
        lines+='<path d="M4859 '+west.start+'L'+sx+' '+sy+'" fill="none" stroke="#9b4627" stroke-width="11"/>'
        for(const [x,y] of [[4859,west.start],[sx,sy]])lines+='<circle cx="'+x+'" cy="'+y+'" r="17" fill="#9b4627"/>'
        word(b?5240:5253,(west.start+sy)/2,'约 '+west.corner,125,red)
        word(5580,4640,'试走 700',120,pine)
      }
      if(b){if(dims)word(5580,4640,'试走 700',120,pine);word(4560,1580,'餐边柜',111,ink,-90)}
      else if(!b){
        word(meal.x,meal.south+138,'南座',116)
        word(meal.west-280,meal.y+20,'西座',110)
      }
      word(meal.x,meal.y-100,b?'伸缩桌':meal.folded?'折叠桌':'圆桌',138)
      if(dims)word(5160,west.clear?4500:west.start+224,west.over>0?'探出 '+west.over:'退入 '+(-west.over),103,red)
      word(4580,west.start+(west.clear?103:180),'电视车',112)
      group('过道东口',[northEnd+'至车北端',west.neck],[west.over>0?'电视车超出墙端':'电视车退在墙内',Math.abs(west.over)],b?['机位宽 × 安装总深','900 × '+meal.depth]:['车北角至'+chairName+' · 最近',west.corner],['浅绿转弯试走带',700])
      if(!dw.enabled)H(2520,3760,opt.beams?3270:3050)
      else word(3860,2560,'洗漱台',119,ink,-90)
      word(3085,3530,'过道',152);word(4010,3080,'L 柱',108)
      word(1850,2800,'次卧',119);word(3040,4200,'主卧',115)
      if(b)word(4650,2730,dims?'600 L':'冰箱',117,ink,-90)
      else if(!bar.clear)word(4500,bar.short?2365:2680,bar.label,104,ink,-90)
      zone('guest',[1370,2500,2400,4200]);zone('main',[2520,4150,4174,4600])
      group('门口与柱边',['两卧门洞','各 900'],['柱南面至主卧门墙',m.north-3180],!dw.enabled&&['次卧东墙至柱西端','1240'],['主卧入口柜前',m.east-m.west],front!=null&&['次卧门前试排',front])
      group('L 柱与入口',['柱肢图示','600 × 200'],['主卧门洞西侧',m.hinge-m.west],['门洞东侧至柜面',m.east-m.hinge-m.span])
      notes=b?'冰箱南沿与 L 柱南沿齐平，至墙端 1103，至电视车北端 '+west.neck+'。试走带宽 700，按冰箱门关闭绘制。':'柱南面到卧室墙 1103。过道东口从'+northEnd+'量到电视车北端为 '+west.neck+'，转弯处车角到'+chairName+'约 '+west.corner+'。浅绿带按当前椅位、单人试走宽 700 检查，拉椅、搬物另核。'
    }
    if(key==='guest'){
      view([0,d.entry?0:dw.enabled?1210:Math.min(ward[1],2380)-60,2400,5380],[300,370,370,355],115,65)
      H(ward[0],ward[2],ward[1],d.entry?-165:dw.enabled?1040:ward[1]-260)
      H(guestWest,guestEast,2500,dw.enabled?2550:2150)
      if(d.entry){
        word(665,350,'浴缸',130)
        word(665,1100,'单淋',130)
        word(1790,200,'生活柜',108)
        if(d.cart)word(1790,my(d.cart),'推车',108)
        word(1660,1250,d.entry.closed?'合帘':'开帘',106,ink,-90)
      }
      V(2500,5380,2400,2625)
      const westFace=work?.step?2280:ward[3]
      V(ward[1],westFace,0,-145);V(westFace,bedY,0,-145)
      H(0,2400,5380,5610)
      if(work?.step){
        tag(415,2030,'西柜','800 × 500',102)
        tag(1065,2055,'东柜','深 550',96)
      }else tag(mx(ward),my(ward),'北侧衣柜',size(ward))
      word(guestWest+410,2740,'内开',104)
      if(!work)tag(880,opt.beams&&!opt.fold&&ward[3]<2830?bedY-265:(ward[3]+bedY)/2,'柜前',gap,111)
      tag(1240,opt.fold?5155:4320,opt.fold?'收床':'侧翻床',opt.fold?'2150 × 450':'2150 × 1850',143)
      if(!opt.fold)word(1160,4770,'床垫'+(dims?'  2000 × 1500':''),113)
      group('房间与门',['主体宽 × 深','2400 × 2880'],['门洞',guestEast-guestWest],['门尖至床体 · 按 900',bedY-3400],d.entry&&['计入外伸 · 按 920 扫弧',bedY-3420],['柜前至床体',gap])
      group('北柜与南床',['衣柜宽 × 深',work?.step?'800 × 500 ＋ 500 × 550':size(ward)],d.panels&&['柜门分扇',work?.step?'400 + 400 + 250 + 250':d.panels.join(' + ')],['床垫','2000 × 1500'],['展开外廓','2150 × 1850'],['收起外廓','2150 × 450'],['床体西侧 / 东侧','200 / 50'])
      notes='图上按'+(opt.fold?'床收起':'床放下')+'计算柜前距离，未扣柜门和五金。门尖距离按房门打开 90° 计算。'+(d.entry?'次卧门线保留原位，内退另见专题。':'')
    }
    if(key==='main'){
      view([0,4283,4174,8930],[470,450,495,340],173,85)
      H(0,4174,8930,9150);V(5500,8391,0,-235)
      H(m.hinge,m.hinge+m.span,4283,4020)
      V(4427,5567,4174,4450);V(5567,8367,4174,4450)
      H(2090,m.east,5730)
      H(2520,3574,5300)
      tag(1160,6720,'主卧床','2090 × 1810',195)
      word(3880,4960,'入口柜',151,ink,-90);word(3880,6890,'东墙柜',165,ink,-90)
      word(200,8045,'梳妆',144,ink,-90)
      tag(2070,8640,'飘窗','1647',164)
      word(u.midX,u.midY,'衣架',139)
      if(dims)H(u.right,u.leaf,u.midY)
      group('主体与床',['东西向 × 南北向','4174 × 2891'],['主床外廓','2090 × 1810'],['床垫','2000 × 1800'],['北床侧 / 南床侧','370 / 711'],['床尾至柜面','1484'],['梳妆台','680 × 420'],['飘窗内侧跨度','1647'])
      group('门内两段衣柜',['门洞','900'],['入口柜前','1054'],['入口柜','1140 × 600'],['东墙柜','2800 × 600'],['整段衣柜长','3940'],['南北收口','各 24'])
      group('移动挂衣车',['底座','450 × 350'],['高度','1550'],['含衣物外廓','520 × 380'],['当前衣架至'+(opt.valetOpen?'门扇':'柜面'),u.remaining])
      notes='挂衣车和入口门可在主卧专项图中切换，平面同步。墙内总长按 3988 试排，需复尺收口。'
    }
    if(key==='wash'){
      view([0,0,dw.west,dw.enabled?3260:2980],[405,375,485,dw.enabled?235:390],158,dw.enabled?205:55)
      if(dw.enabled)word(4040,3080,'L 柱',117)
      H(0,dw.west,0,-211);V(0,2980,dw.west,dw.west+332)
      H(returnX,rightX,0,0,mouth,151)
      if(showCurtain)H(curtainX,rightX,372,372,rightX-curtainX,143)
      zone('utility',[returnX,0,rightX,480])
      passageGroup()
      H(guestWest,guestEast,2380,3150)
      block(wet,d.single?'单淋':'淋浴');if(tub)block(tub,'缸位',size(tub),h(tub)>w(tub))
      block(cab,'生活柜',null,h(cab)>w(cab))
      if(d.entry){
        if(d.cart)word(1790,my(d.cart),'推车',119)
        word(d.entry.closed?1930:2050,1205,'更衣',116,ink,-90)
      }else block(d.rack?[1450,460,2170,1160]:dry,'更衣',null)
      block(wc,'独厕',size(wc),tallWC)
      if(b){
        block(window.houseSchemes.layout.sink,'洗漱台','1200',true)
        block(window.houseSchemes.layout.cleaner,'清洁柜','350')
      }else block(sink,'洗漱台',dw.bath?'630 / 550':size(sink),h(sink)>w(sink))
      if(front!=null&&!dw.enabled)tag(2680,1810,'门前',front,148)
      word(guestWest+435,2650,'次卧门',130)
      zone('guest',[guestWest,2380,guestEast,2980])
      bathZones()
      wallGroup()
      group('四区图示 · 东西 × 南北',['洗漱台主体',b?'550 × 1200':size(sink)],b&&['嵌清洁柜','650 × 350'],dw.bath&&['后沿加深段 · 长 × 深',b?'820 × 80':'1170 × 80'],['独厕',size(wc)],['更衣范围',size(dry)],['生活柜',size(cab)],['淋浴范围',size(wet)],tub&&['缸位',size(tub)])
      group('开口与动线',!d.single&&['洗浴门洞',length(d.door)],['独厕门洞',length(d.wcDoor)],['次卧门洞',guestEast-guestWest],front!=null&&['次卧门前试排',front])
      notes=d.entry?window.homeTrials.describe(d.entry)+' 直行段尚未扣门框、五金。量线随帘和车位变化。':b?window.houseSchemes.studyFor('wash',opt).note:dw.bath?'东侧隔墙改 120，餐厅侧齐柱。独厕四面 120，净宽 1030、深 1150，洗漱台橙色后沿多 80，L 柱处仍深 550。':'点图中各区看局部。尺寸随选择的试排变化。'
    }
    if(key==='toilet'){
      view(wc,[260,220,300,220],64,dw.enabled?122:105)
      H(wc[0],wc[2],wc[1],wc[1]-145);V(wc[1],wc[3],wc[2],wc[2]+201)
      const ahead=tallWC?wc[3]-bowl[3]:wc[2]-bowl[2]
      const side1=tallWC?bowl[0]-wc[0]:bowl[1]-wc[1]
      const side2=tallWC?wc[2]-bowl[2]:wc[3]-bowl[3]
      if(tallWC){
        H(wc[0],bowl[0],my(bowl));H(bowl[2],wc[2],my(bowl))
        V(bowl[3],wc[3],mx(wc));V(d.wcDoor[1],d.wcDoor[3],wc[0],wc[0]-175)
      }else{
        V(wc[1],bowl[1],mx(bowl));V(bowl[3],wc[3],mx(bowl))
        H(bowl[2],wc[2],my(wc))
      }
      tag(mx(bowl),my(bowl),'马桶','450 × 700',64,tallWC?-90:0)
      group('独厕',['室内宽 × 深',size(wc)],['马桶宽 × 安装深','450 × 700'],['马桶正前方',ahead],['图左 / 图右余量',side1+' / '+side2],['门洞宽',length(d.wcDoor)])
      notes=dw.bath?'保留原排污和马桶中心。四面隔墙按 120，图左 275、图右 305，前方试留 450。门洞随南墙北移 50，起身和关门需实测。墙面饰层及包管另核。':'正前方从马桶最前端量到对面墙。两侧按马桶最大外宽算。'
    }
    if(!alternate && key==='basin'){
      const tall=h(sink)>w(sink)
      const area=tall?[sink[0]-485,sink[1],sink[2],sink[3]]:[sink[0],sink[1],sink[2],sink[3]+335]
      if(dw.enabled)basinFrame()
      else view(area,[255,245,260,255],76,65)
      if(dw.enabled){
        wallGroup()
        if(dims)word(dw.west+dw.thickness/2,2070,'隔墙 '+dw.thickness,61,ink,-90)
        word(4260,2760,'柱',80)
      }
      if(!dw.enabled)H(sink[0],sink[2],sink[3],area[3]+145)
      V(sink[1],sink[3],sink[2],sink[2]+(dw.enabled?405:157))
      if(dw.bath){
        H(3610,4240,1410,1250,'加深后 630',68)
        V(1410,2580,4360,4430,1170,64)
        V(2580,2960,4360,4430,380,64)
        if(dims)word(4200,2080,'＋80',56,ink,-90)
      }
      if(tall){
        const tap=sink[1]+(dw.bath?425:375)
        const tapX=sink[0]-(dw.enabled?145:210)
        V(tap,tap+750,tapX);V(sink[1],tap,tapX);V(tap+750,sink[3],tapX)
      }else H(sink[0]+375,sink[0]+1125,sink[3]+140)
      word(mx(sink),my(sink),'双龙头盆',85,ink,tall?-90:0)
      group('台面与使用位',dw.bath&&['加深段 · 长 × 总深','1170 × 630'],dw.bath&&['柱旁段 · 长 × 总深','380 × 550'],['盆台主体长 × 深',length(sink)+' × '+Math.min(w(sink),h(sink))],['两龙头中心距','750'],['中心至各端',dw.bath?'北 425 / 南 375':'375'],d.source>=64&&['图示镜面长度','1300'])
      notes=dw.bath?'橙色为新增的 80 后沿，靠柱的 380 保持原深。前沿和两龙头不动，整面镜子保持平直。':'图上两个出水点均分台长，实际中心距需结合盆型和龙头安装孔复核。'
    }
    if(key==='change'&&!d.entry){
      const top=changing[1], bottom=changing[3], l=changing[0], r=changing[2]
      const f=Math.max(68,Math.round(Math.max(w(changing),h(changing)*.7)/14))
      view(changing,[f*3.5,f*3.7,f*3.5,f*3.7],f,44)
      H(cab[0],cab[2],cab[1],top-f*2)
      H(dry[0],dry[2],dry[3],bottom+f*2)
      V(dry[1],dry[3],r,r+f*2)
      V(cab[1],cab[3],l,l-f*2)
      block(cab,cartInCabinet?'柜下停车':'生活柜',size(cab),h(cab)>w(cab))
      if(d.rack){
        block([1450,460,2170,1160],'更衣区',null)
        block(d.rack,'底座试放',size(d.rack))
        V(1160,1532,l,l-f*2)
        group('落地挂架 · 软装再选',['预留范围',size(d.reserve)],['试放底座',size(d.rack)],['另试底座','450 × 300'],['屏风两脚内距',d.feet[1][0]-d.feet[0][2]],['居中每边余量','6 或 31'])
      }else block(dry,'更衣区',size(dry))
      if(d.cart&&!cartInCabinet)block(d.cart,'推车',null)
      group('更衣与收纳',['更衣范围 · 东西 × 南北',size(dry)],['柜体 · 东西 × 南北',size(cab)],d.cart&&['推车平面',size(d.cart)],d.cart&&['推车高度','910'],['洗浴门洞',length(d.door)],front!=null&&['次卧门前试排',front])
      if(d.rack)group('独立屏风与东帘',['屏风厚度试排',h(d.screen)],['柜面至屏风内侧',h(d.dry)],['浴门南端至屏风外缘',d.screen[3]-d.door[3]],['屏风支脚至次卧门',2380-d.feet[0][3]])
      else if(d.source===65)group('南侧遮挡',['形式',d.name],d.id==='B'&&['支脚处暂余','约 730'])
      notes='柜体和车位按选中版本标注。更衣范围含挂衣或帘堆等试排，不能全部算作站立净空。'
    }
    if(key==='change'&&d.entry){
      const p=d.entry
      view([1010,0,2430,2480],[150,240,120,175],79,48)
      H(cab[0],cab[2],0,-125)
      V(cab[1],cab[3],cab[0],1270)
      V(0,p.track[3],p.track[2],2340,'南北 1700',80)
      block(cab,'生活柜',size(cab))
      if(d.cart)block(d.cart,'推车',size(d.cart))
      else word(1740,635,'车已移走',80)
      word(1785,1200,'更衣区',83,ink,-90)
      if(dims){
        lines+='<path d="M1450 1660H1500V1700H1450M1500 1680L1590 1770" stroke="'+red+'" stroke-width="5" fill="none"/>'
        word(1655,1830,'搭墙 40',74,red)
      }
      word(2070,2010,p.closed?'帘合上':'帘收起',73,ink,-90)
      word(1910,2520,'次卧门',88)
      group('更衣与收纳',['面南生活柜',size(cab)],['原车 · 扶手朝东',size(p.trolley)+' × 910'],['柜前到车身',p.trolley[1]-p.cabinet[3]],['袍底比车顶低',610])
      group('单幅隐私帘 · 顶装 L 轨',['轨线南北跨度',h(p.track)],['轨线东西跨度',w(p.track)],['转弯半径 · 试值',p.radius],['轨道中心线约',Math.round(h(p.track)+w(p.track)+(Math.PI/2-2)*p.radius)],['西端搭墙',p.track[3]-p.doorSouth],['收帘方向','东北柜旁'])
      notes=window.homeTrials.describe(p)+' 帘线按轨道中心示意。实测叠帘、弯头和五金后再定柜深。'
    }
    if(key==='shower'){
      const [l,t,r,b]=shower
      const f=Math.max(79,Math.round(Math.max(w(shower),h(shower)*.75)/15))
      view(shower,[f*3.5,f*3.3,d.single?905:f*3.5,f*3.3],f,d.single?125:56)
      H(l,r,t,t-f*1.95);V(t,b,l,l-f*2)
      V(wet[1],wet[3],r,d.single?2070:r+f*2)
      if(tub&&(tub[1]>=wet[3]||tub[3]<=wet[1]))V(tub[1],tub[3],r,r+f*2)
      block(wet,d.single?'单淋浴':'双淋浴',size(wet));if(tub)block(tub,'缸位',size(tub),h(tub)>w(tub))
      group('洗浴 · 东西 × 南北',['图示淋浴区',size(wet)],tub&&['预留缸位',size(tub)],['洗浴门洞',length(d.door)])
      if(d.single){
        group('南墙一套花洒',['出水','三路择一'])
        notes='北窗下预留浴缸，南墙装一套恒温花洒。顶喷、手持与儿童花洒三路切换使用。'+window.homeTrials.describe(d.entry)+(d.entry.pocket?'收至北端，需核实墙袋与轨道做法。':'折扇向南收起暂按 100，框扇和把手需另核。')
      }else notes=d.rack?'南侧预留 1300 × 700 泡缸，北侧双淋浴。浴门按 800 门洞试排，门型及全开净宽未定。':tub?'缸位按外廓预留，实际内腔、水位和安装缝待定。':'本试排没有浴缸，图上按湿区轮廓量。'
    }
    basinPassage()
    wetOpening()
    guestApproach()
    // Each marked item is also reachable by keyboard. Dimensions use the room's
    // coordinates so bed, cart and wet-area variants don't reuse stale figures.
    function item(box,name,value=size(box)) {
      if(!dims)return
      const message=name+'　'+value+' mm'
      links+='<g class="part" tabindex="0" role="button" aria-pressed="false" aria-label="'+message+'"><title>'+message+'</title><path d="'+rect(box)+'"/></g>'
    }
    if(!b && key==='kitchen'){
      item([4360,-1574,6558,-924],'北台','2198 × 650')
      item([4360,-1574,4979,-924],'灶左出餐 · 北台内','619 × 650')
      item([4959,-1574,5859,-924],'灶柜宽 900 · 灶面','860 × 460')
      item([5908,-924,6558,-324],'切配台 · 下设洗碗机','600 × 650')
      item([5908,-324,6558,426],'单槽成品 · 含边框','750 × 480')
      item([5908,426,6558,k.end],'万能台',k.bench+' × 650')
      item([4360,-124,4960,606],'电器高柜','730 × 600')
      item([4360,k.fridge,4960,k.fridge+850],'冰箱试摆','850 × 600')
      item([4960,-924,5908,k.end],'操作通道净宽','948')
      item([4360,k.end,5040,k.door],'移门收纳')
    }
    if(key==='utility'){
      item([2190,-1574,2840,-924],'洗衣列')
      item([2840,-1574,3490,-924],'烘干列')
      if(!b)item([3490,-1574,4290,-924],'清洁柜')
      item([2190,-924,4140,-305],'洗烘柜前','原墙 804，拟建墙 924')
      item([returnX,-305,rightX,0],'墙端开口',mouth)
      if(isStack)item([stack[2],0,rightX,200],'帘堆处试余',rightX-stack[2])
      if(showCurtain)item([curtainX,200,rightX,520],'帘线至独厕',rightX-curtainX)
    }
    if(key==='entry'){
      item([6850,-850,7700,0],'入户门洞暂估','850')
      item([7470,0,7870,750],'门边段长 750 · 镜槽','90')
      item([7470,750,7870,1300],'随手台外宽 550 · 净宽','514')
      item([7470,1300,7870,1575],'通高鞋柜外宽 275 · 柜内净宽','239')
      item([7470,1575,7870,2075],'长挂区','500 × 400')
      if(b)item([7470,2075,7870,houseSchemes.layout.entryEnd],'靠琴可调层板试排','525 × 400')
      if(!b)item([6558,390,7470,k.end],'通道宽 912 · 相对段长',k.end-390)
    }
    if(key==='hall'){
      item([4324,west.start,4859,4800],'电视车北端至'+northEnd,west.neck)
      if(b)item(meal.fridge,'冰箱南沿至电视车北端',west.neck)
      else item(meal.seats[1],chairName+'至电视车北角',west.corner)
    }
    if(key==='dining'){
      if(dw.enabled)item([dw.west,1556,dw.x,2580],'餐边柜后墙厚',dw.thickness)
      if(!b&&!bar.clear)item([bar.back,bar.top,bar.edge,bar.bottom],bar.label+' · 不通顶',bar.size)
      item([meal.west,meal.north,meal.east,meal.south],b?'伸缩桌面':meal.folded?'折叠桌面':'圆桌直径',b?meal.length+' × 800':meal.folded?'1200 × 900':1200)
      if(b)meal.seats.forEach((r,i)=>item(r,['西北','西南','东北','东南'][i]+(meal.dining?'席 · 就座':'空椅 · 推入 '+meal.tuck),'450 × 500'))
      else{
        item(meal.seats[0],'西座 · 专用进深',bar.gap)
        item(meal.seats[1],'南座 · 已入座','450 × 500')
      }
      item([piano.front,piano.top,piano.rear,piano.bottom],'东墙钢琴',piano.body)
      item([piano.left,piano.north,Math.min(piano.front,piano.left+piano.bench),piano.north+piano.span],piano.name+' · 琴凳整件',piano.stool)
    }
    if(['living','balcony'].includes(key)){
      item([5570,couch.top,6870,couch.top+2400],'地毯试铺','1600 × 2400')
      if(tea){
        item(tea,'移动茶几 · 高 750','700 × 400')
        group('移动茶几 · '+(tea[1]>6000?'左前方':'正前方居中'),['宽 × 深 × 高','700 × 400 × 750'],['至沙发前沿',couch.front-tea[2]],['距帘位',west.line-tea[3]])
        if(key==='living'||tea[1]>6000)word(tea[0]+340,tea[1]+200,'茶几',93)
      }
      if(west.ornament)item(west.ornament,'细高摆件 · 底座试放','240 × 240')
      item([west.left,west.top,west.right,west.top+west.w],'电视侧 · 两只叠放','560 × 400 × 1100')
    }
    if(key==='living'){
      item([couch.front,couch.top,couch.back,couch.bottom],'沙发',couch.size)
      item([4324,west.start,4859,west.end],'电视车','1720 × 535')
      item([4859,west.start,couch.front,west.end],'车至沙发前沿',String(couch.clear))
      zone('balcony',[5150,work?6970:6680,Math.min(couch.front,6960),7271])
    }
    if(key==='guest'){
      if(work?.step)work.wardrobe.forEach((r,i)=>item(r,i?'东柜':'西柜'))
      else item(ward,'北侧衣柜')
      item([200,bedY,2350,5380],opt.fold?'床柜收起':'侧翻床外廓')
      item([guestWest,2500,guestEast,3400],'门洞 900 · 门尖余量',bedY-3400)
      if(!work)item([0,ward[3],1380,bedY],'柜前至床体',gap)
    }
    if(key==='main'){
      item([0,5870,2090,7680],'主卧床外廓')
      item([0,7696,420,8376],'梳妆台','680 × 420')
      item([1264,8391,2911,8930],'飘窗内侧跨度','1647')
      item([3574,4427,4174,5567],'入口柜','1140 × 600')
      item([3574,5567,4174,8367],'东墙柜','2800 × 600')
      item([u.x,u.y,u.right,u.bottom],'挂衣车含衣物','520 × 380')
      item([2520,4283,3574,5500],'门洞 900 · 柜前净宽','1054')
    }
    if(!b&&['balcony','living'].includes(key))item([7155,couch.sideY-175,7505,couch.sideY+175],'圆边几试摆','Ø350')
    if(key==='hall')item([3760,2980,4360,3180],'L 柱南肢')
    if(key==='shower'){
      item(wet,'淋浴区')
      if(tub)item(tub,'浴缸预留')
    }
    if(key==='change'){
      item(cab,cartInCabinet?'生活柜 · 柜下停车':'生活柜')
      item(dry,'更衣范围')
      if(d.rack)item(d.rack,'独立落地挂架 · 底座试放')
      if(d.cart&&!cartInCabinet)item(d.cart,'推车')
    }
    if(key==='toilet')item(bowl,'马桶外廓','450 × 700')
    if(!b && key==='basin'){item(sink,'双龙头盆主体',dw.bath?'1550 × 550':'1500 × 550');if(d.ledge)item(d.ledge,'台面后沿增加','1170 × 80')}
    if(key==='balcony'){
      item([4294,7271,7870,8443],'阳台墙间试排')
      item([couch.front,couch.bottom,couch.back,7271],'沙发南端至阳台线',String(couch.balcony))
      zone('living',[4294,5980,7870,couch.bottom])
    }
    // Panels above a rug or circulation area must remain selectable.
    if(work)window.homeTrials.labels(opt,{word,tag,group,H,item,dims})
    const suffix=(big?'Large':'Plan')+(paired?opt.scheme:'')+(opt.drawingId||'')
    const clipId='trim'+suffix
    const base=window.drawCurrentPlan({...opt,route:key==='all'&&opt.route,atlas:true,tileId:'pattern'+suffix})
    const geom=base.slice(base.indexOf('>')+1,base.lastIndexOf('</svg>')).replace(/<title>[^<]*<\/title>/g,'')
    const beam=opt.beams?window.planBeams.layer(key,clip,em,dims,opt):null
    const svg='<svg viewBox="'+coords(frame)+'" xmlns="http://www.w3.org/2000/svg" role="group" aria-label="'+(opt.scheme?'方案 '+opt.scheme+' · ':'')+byId[key].name+'平面'+(beam?'，显示横梁':'')+(dims?'，标注单位毫米':'，隐藏尺寸')+'">'+
      '<defs><clipPath id="'+clipId+'"><path d="'+rect(clip)+'"/></clipPath></defs>'+
      '<g clip-path="url(#'+clipId+')">'+geom+(beam?.lines||'')+links+'</g>'+
      '<g class="rulers" pointer-events="none">'+lines+'</g><g pointer-events="none">'+words+'</g>'+(beam?.labels||'')+'</svg>'
    return {svg,groups,notes,gap,beam}
  }
  const id=x=>document.getElementById(x)
  for(const [host,tip] of [['map','feature'],['pair','pairFeature'],['zoom','bigFeature']]){
    function describe(target){
      const part=target.closest('.part')
      if(!part)return
      const active=part.getAttribute('aria-pressed')==='true'
      id(host).querySelectorAll('.part').forEach(p=>p.setAttribute('aria-pressed',!active && part===p))
      id(tip).hidden=active
      id(tip).textContent=active?'':part.getAttribute('aria-label')
    }
    id(host).addEventListener('click',e=>describe(e.target))
    id(host).addEventListener('keydown',e=>{
      if((e.key===' '||e.key==='Enter') && e.target.closest('.part')){
        e.preventDefault()
        describe(e.target)
      }
    })
  }
  const display=opt=>{
    const data=build(opt), room=byId[opt.room], all=opt.room==='all', on=dimsOn(opt)
    const showCases=all||room.wet||opt.room==='guest'||opt.room==='hall'
    id('plan').dataset.area=room.id
    id('areaName').textContent=room.name
    id('overview').hidden=all
    id('dimensions').checked=on
    id('bigDimensions').checked=on
    id('beams').checked=id('bigBeams').checked=!!opt.beams
    id('beamInfo').hidden=id('bigBeamInfo').hidden=!opt.beams
    id('beamInfo').innerHTML=data.beam?window.planBeams.summary(data.beam.list,room.id):''
    id('bigBeamInfo').textContent=data.beam?(data.beam.list.length?
      '梁底 mm　'+data.beam.list.map(b=>b.label+' '+(b.height||'待量')).join('　·　')+'。虚线仅示走向。':'本区暂无已标注的梁线。'):''
    id('alignLink').hidden=room.id!=='kitchen'
    id('towerLink').hidden=room.id!=='kitchen'
    id('passageLink').href=opt.room==='utility'?'#wash':'#utility'
    id('passageLink').textContent=opt.room==='utility'?'回看卫浴过道 ↗':'卫浴到家政 · 看净宽 ↗'
    id('wallDepth').hidden=!(on&&opt.alt==='65S'&&['utility','toilet'].includes(room.id))
    id('map').innerHTML=opt.scheme==='compare'?'':data.svg
    id('feature').hidden=id('bigFeature').hidden=true
    id('plan').querySelector('.mm').hidden=!on
    id('mapHint').textContent=all?'点任一区域看局部':room.id==='wash'?'点四区分别查看':room.id==='hall'?'点卧室看室内':on?'点图中物件查尺寸':'勾选后查看分项尺寸'
    id('map').classList.toggle('local',!all)
    id('plan').querySelector('.options').hidden=!(all||room.id==='guest')
    id('plan').querySelector('[data-mode="route"]').hidden=!all
    id('plan').querySelector('[data-mode="fold"]').parentElement.hidden=!(all||opt.room==='guest')
    const routeLink=id('viewLabel')
    if (!showCases) {
      const [name,href]=room.links.find(([,url])=>!url.startsWith('#'))||['主卧门位','master-entry.png?v=k6flat']
      routeLink.href=href
      routeLink.textContent=({entry:'玄关专题',utility:'洗烘柜前两种墙位',kitchen:'厨房 A · 平面与动线',main:'主卧门位',balcony:'阳台视线',dining:'餐厅专题',living:'客厅试摆'}[room.id]||name)+' ↗'
      if(room.id==='utility')routeLink.href='topics/living/kitchen-15.html?v=wall120#laundry'
      if(room.id==='dining')routeLink.href='topics/living/fold.html'
      if(room.id==='kitchen')routeLink.href='topics/living/kitchen.html'
      if(room.id==='entry')routeLink.href='topics/living/foyer.html?v=f3'
      if(room.id==='living'){routeLink.href='topics/living/index.html?v=sf65#wall';routeLink.textContent='电视墙立面 ↗'}
    }
    id('eastCompare').hidden=!['all','entry','living','dining'].includes(room.id)
    const ledger=id('measurements')
    ledger.hidden=!on
    ledger.innerHTML=on?'<div class="ledgerTitle"><h2>'+room.name+'尺寸</h2><span>单位 mm</span></div>'+
      data.groups.map(({title,items})=>'<h3>'+title+'</h3><dl>'+items.map(([k,v])=>'<div><dt>'+k+'</dt><dd>'+v+'</dd></div>').join('')+'</dl>').join(''):''
    if(!showCases || ['hall','change','wash'].includes(opt.room))id('readout').textContent=data.notes
    else if(!all) {
      const localNote = (room.wet && !['wash','change'].includes(room.id)) || room.id==='guest'
      if(localNote)id('readout').textContent=data.notes
      if(opt.alt!==window.homeStatus.preview && !id('readout').textContent.includes('历史对照'))id('readout').append(' 本图为历史对照。')
    }
    for(const node of document.querySelectorAll('#valetSketch text,#entryPlan text')){
      if(/[0-9]/.test(node.textContent))node.style.display=on?'':'none'
    }
    if(room.id==='guest'){
      id('caseName').textContent=id('caseName').textContent.split(' · ')[0]+' · 柜前 '+data.gap
    }
    if(on&&['all','utility','wash'].includes(room.id)&&opt.alt==='65S'){
      const tip='向东转到洗烘柜前，按原墙位先看 804。独厕北墙向南移 120 才有 924，移墙未定。'
      if(room.id==='utility')id('readout').textContent='收帘后，帘堆到独厕侧边暂估 892，实际厚度待核。'+tip
      else id('readout').append(' '+tip)
    }
    if(opt.scheme==='B' && window.houseSchemes.sources[room.id]){
      id('alignLink').hidden=id('towerLink').hidden=true
      routeLink.href=window.houseSchemes.sources[room.id]
      routeLink.textContent=(['wash','basin'].includes(room.id)?'清洁柜与台盆试排':['all','kitchen'].includes(room.id)?'600 L · 机位':room.id==='utility'?'厨房 15 · 原墙复核':'旧案 · 琴与餐桌')+' ↗'
      if(['all','wash','living','hall'].includes(room.id))id('readout').textContent=data.notes+(on&&['all','wash'].includes(room.id)?' 洗烘柜前原墙位余 804，拟建墙位 924。移墙未定。':'')
    }
    if(!on){
      id('caseName').textContent=opt.bath==='single'?'北缸单淋 · 试排':(opt.alt?.startsWith('65')?'65S · 旧图':'平面试排')
      id('readout').hidden=true
    }else id('readout').hidden=false
  }
  return {rooms,display,build,svg:(opt,big)=>build(opt,big).svg}
})()
