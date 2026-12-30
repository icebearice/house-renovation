// Updated plans share the trial wet area. Archived studies keep the original 65S object.
window.homeTrials=(()=>{
  // 单幅帘从东北角沿东边向南，转到南边后，西端落在浴室南侧实墙上。
  function entry(opt={}){
    const privacy=['open','away'].includes(opt.privacy)?opt.privacy:'closed'
    const opening=[750,800].includes(Number(opt.opening))?Number(opt.opening):910
    const pocket=opening===800, depth=Number(opt.cabinet)===460?460:400
    const cabinet=[1450,0,2130,depth], trolley=[1465,depth+20,2115,depth+20+430]
    const track=[1450,0,2170,1700], radius=150, doorSouth=1660, fold=pocket?0:100, doorNorth=doorSouth-opening
    const threshold=2380, axis=1910
    const stops={closed:track[3],open:trolley[3],away:cabinet[3]}
    const titles={closed:'帘线',open:'推车',away:'柜前'}
    const start=Math.max(doorNorth,privacy==='away'?cabinet[3]:trolley[3])
    const end=doorSouth-fold
    const straight=end-start, center=(start+end)/2
    return {privacy,opening,pocket,depth,cabinet,trolley,track,radius,doorNorth,doorSouth,fold,clear:opening-fold,
      start,end,straight,center,parked:privacy!=='away',closed:privacy==='closed',threshold,axis,stops,
      stop:stops[privacy],to:titles[privacy],front:threshold-stops[privacy]}
  }
  function wet(base,opt){
    const p=entry(opt)
    return {...base,single:true,name:'北缸单淋 · L 形帘',entry:p,
      wet:[0,700,1330,p.doorSouth],tub:[15,0,1315,700],door:[1330,p.doorNorth,1450,p.doorSouth],
      parts:[[1330,0,1450,p.doorNorth],[0,p.doorSouth,1450,1780]],
      room:[[1330,1780,1450,2380],...base.room.slice(1)],
      rack:null,reserve:null,screen:null,feet:null,dock:null,park:null,rail:null,stack:window.northPassage.stack,
      dry:[1450,p.cabinet[3],p.track[2],p.track[3]],front:p.front,dep:p.cabinet[3],
      cab:p.cabinet,cart:p.parked?p.trolley:null,
      ward:[15,1780,1315,2330],top:1780,gap:1200}
  }
  function privacyArt(p){
    const [west,north,east,south]=p.track
    const r=p.radius, bend='A'+r+' '+r+' 0 0 1 '+(east-r)+' '+south
    const route='M'+east+' '+north+'V'+(south-r)+bend+'H'+west
    const wine='#932d58', pale='#fbe0e8'
    let out='<g stroke-linejoin="round" fill="none"><path d="'+route+'" stroke="#fffcf4" stroke-width="31"/>'+
      '<path data-key="privacy-track" d="'+route+'" stroke="'+wine+'" stroke-width="14" stroke-dasharray="36 24"/>'
    if(p.closed){
      // 一条连续的织物轮廓。折纹只表示软帘，弯头半径仍需选型。
      let line='M'+east+' '+north
      const dy=(south-r-north)/32, dx=(east-r-west)/12
      for(let i=0;i<16;i++)line+='q-33 '+dy/2+' 0 '+dy+'t0 '+dy
      line+=bend
      for(let i=0;i<6;i++)line+='q-'+dx/2+' -33 -'+dx+' 0t-'+dx+' 0'
      out+='<g data-key="privacy-drape"><path d="'+line+'" stroke="'+wine+'" stroke-width="37"/><path d="'+line+'" stroke="'+pale+'" stroke-width="13"/></g>'
    }else{
      const [a,b,c,d]=window.northPassage.stack
      out+='<g data-key="privacy-stack"><rect x="'+a+'" y="'+b+'" width="'+(c-a)+'" height="'+(d-b)+'" rx="8" fill="'+wine+'"/><path d="M2150 28l39 21-39 22 39 21-39 22 39 19" stroke="'+pale+'" stroke-width="8"/></g>'
    }
    return out+'</g>'
  }
  function normalize(opt){
    if(opt.bath==='65S')opt.desks=false
    if(opt.rest==='park'&&opt.scheme==='A') opt.rest='use'
  }
  const dims=box=>[box[2]-box[0],box[3]-box[1]].join(' × ')
  const overlap=(a,b)=>{
    const area=[Math.max(a[0],b[0]),Math.max(a[1],b[1]),Math.min(a[2],b[2]),Math.min(a[3],b[3])]
    return area[2]>area[0]&&area[3]>area[1]?area:null
  }
  function workFit(opt){
    if(!opt.desks||opt.bath!=='single')return null
    const step=opt.ward==='step', shift=step?25:0
    const sofa=window.sofaFit(opt), west=window.westFit(opt)
    const revised=opt.scheme==='B',both=revised&&opt.fold
    const desk=revised?[4774,6321,5974,7021]:[5570,6270,6770,6970]
    const park=opt.rest==='park'&&revised
    const chair=revised?(park?[5024,6021,5724,6721]:[5024,5571,5724,6271]):[5820,5520,6520,6220]
    const south=[sofa.front-800,sofa.center,sofa.front,sofa.center+1000]
    const north=[south[0],sofa.center-1000,sofa.front,sofa.center]
    const leg=opt.rest==='leg'
    const conflict=leg&&overlap(south,chair),hitsDesk=leg&&overlap(south,desk)
    const strip=desk[0]-4859
    return {desk,chair,revised,both,leg,park,south,north,conflict,hitsDesk,strip,step,shift,
      pair:[[70,2410,770,3610],[70,3650,770,4850]],
      seats:[[820,2660,1520,3360],[820,3900,1520,4600]],
      side:sofa.front-desk[2],curtain:west.line-desk[3],foot:revised?south[0]-desk[2]:desk[1]-south[3],
      guest:[70,2330-shift,770,3530-shift],seat:[820,2630,1420,3230],
      wardrobe:step?[[15,1780,815,2280],[815,1780,1315,2330]]:null}
  }
  function drawWork(opt,{box,path,oval,layer}){
    const v=workFit(opt)
    if(!v)return
    const green='#156656',oak='#af7951',blue='#315e77'
    const rect=(r,...args)=>box(r[0],r[1],r[2]-r[0],r[3]-r[1],...args)
    const chair=(r,c)=>{
      rect(r,'#e5eff4',50,c,12)
      rect([r[0]+57,r[1]+59,r[2]-57,r[3]-59],'#bed8df',140,c,8)
    }
    const desk=(name,r)=>{
      layer(name)
      rect(r,'#abcebd',24,green,13)
      if(name.startsWith('guest')){
        const y=(r[1]+r[3])/2
        box(134,y-350,52,700,'#244839',16)
        box(186,y-73,55,146,green,15)
        box(571,y-225,116,393,'#e7f2eb',12,green)
        oval(636,y+266,47,'#e7f2eb',green)
      }else{
        const x=(r[0]+r[2])/2
        box(x-350,r[3]-138,700,55,'#244839',18)
        box(x-73,r[3]-195,146,57,green,12)
        box(x-184,r[1]+70,390,113,'#e7f2eb',13,green)
        oval(x-288,r[1]+124,48,'#e7f2eb',green)
      }
      layer()
    }
    if(v.step){
      for(const [x,y,x2,y2] of v.wardrobe){
        const w=x2-x
        rect([x,y,x2,y2],'#bd8357',9,oak,8)
        for(const offset of [0,w/2])box(x+offset+12,y+12,w/2-24,y2-y-24,'#d6a477',5)
      }
    }
    if(v.both){
      v.pair.forEach((r,i)=>{desk('guest'+i,r);chair(v.seats[i],blue)})
      if(opt.room==='guest')path('M1440 2500A920 920 0 0 0 2360 3420','#ad4624',11,'none','20 14')
      return
    }
    desk('guest',v.guest);chair(v.seat,blue)
    path('M1362 2750v360',blue,37)
    if(opt.room==='guest')path('M1440 2500A920 920 0 0 0 2360 3420',green,8,'none','22 19')
    chair(v.chair,blue)
    box(v.chair[0]+80,v.chair[1]+35,540,95,blue,40)
    desk('living',v.desk)
    if(v.park)rect([5024,6321,5724,6721],'#315e7720',20,blue,7)
    if(v.leg){
      rect(v.south,'#94b6a9',20,green,12)
      for(const r of [v.hitsDesk,v.conflict])if(r)rect(r,'#db906a',0,'#9f3e24',15)
    }
    if(!v.revised&&(opt.room==='living'||opt.room==='balcony')){
      path('M4859 5850V7071H5570V5850',green,11,'#35775916','40 30')
    }
  }
  function labels(opt,{word,tag,group,H,item,dims:show}){
    const v=workFit(opt)
    if(!v)return
    const key=opt.room,all=key==='all'
    if(v.both){
      if(all||key==='guest'){
        for(const [i,r] of v.pair.entries()){
          word(420,r[1]+600,show?'桌 '+(i+1):'整桌',all?155:112,'#174d3c',-90)
          item(r,'西墙桌 '+(i+1),'1200 × 700')
          item(v.seats[i],'电脑椅 '+(i+1),'700 × 700')
        }
        group('收床 · 西墙双桌试排',['柜前至床柜',2600],['两桌间隔',40],['北桌距原柜 / 南桌距床柜','80 / 80'],['北椅进入开门扫弧','约 65'])
      }
      return
    }
    if(all||key==='guest'){
      word(420,v.guest[1]+600,all?'整桌':'整桌'+(show?' 1200 × 700':''),all?176:99,'#174d3c',-90)
      if(!all)word(1100,2930,show?'椅 600':'座椅',98)
      group('次卧整桌 · 放床时',['桌面长 × 深','1200 × 700'],['西柜深度 · 试排',v.step?500:550],['桌端至西柜',v.shift],['桌端至床体 · 放床',v.shift],['桌侧至西墙',70],['椅子占位 · 试用','600 × 600'],['椅角至门扫弧 · 约',29])
      if(!all){item(v.guest,'次卧整桌','1200 × 700');item(v.seat,'试坐方椅','600 × 600')}
    }
    if(all||['living','balcony'].includes(key)){
      if(v.revised){
        word(5374,6650,all||!show?'整桌':'1200 × 700',all?140:107)
        word(5374,v.park?6200:5900,v.park?'收椅':'椅',107)
        if(!all){
          H(v.desk[2],v.desk[2]+v.side,6420,6420,v.side,111)
          item(v.desk,'客厅整桌','1200 × 700')
          item(v.chair,v.park?'收椅 · 外露 300':'使用中座椅','700 × 700')
        }
        group('临时桌 · 朝南',['桌面长 × 深','1200 × 700'],['桌到斗柜',50],['桌到帘位',v.curtain],['桌到沙发',v.side],['电脑椅','700 × 700'],v.park&&['推入 / 外露','400 / 300'],v.leg&&[v.hitsDesk?'脚托压桌':'脚托至桌侧',v.hitsDesk?dims(v.hitsDesk):v.foot])
        return
      }
      word(6170,6620,show&&!all?'整桌 1200 × 700':'整桌',all?175:122)
      if(!v.park&&key!=='balcony')word(v.leg?5943:6170,5860,v.leg?'椅':'座椅',all?140:109)
      if(v.conflict&&!all&&key==='living')word(6300,5840,'碰椅',114,'#8c331e')
      if(v.hitsDesk&&!all)word(6420,6350,'压桌',104,'#8c331e')
      if(!all){
        H(4859,5570,6500,6500,v.strip,137)
        item(v.desk,'客厅整桌','1200 × 700')
        if(key==='living')item(v.chair,v.park?(v.spare<0?'暂放电脑椅 · 冲突':'暂放电脑椅'):'使用中座椅','700 × 700')
      }
      group('客厅整桌 · 阳台侧',['桌面长 × 深','1200 × 700'],['桌西侧直行带',v.strip],['距帘位',v.curtain],['距沙发',v.side],['椅子占位','700 × 700'],v.conflict&&['南脚托压椅',dims(v.conflict)],v.hitsDesk&&['南脚托压桌',dims(v.hitsDesk)],v.leg&&!v.hitsDesk&&['南脚托距桌',v.foot],opt.scheme==='B'&&!v.park&&overlap(v.north,v.chair)&&['若开北脚托 · 压椅',dims(overlap(v.north,v.chair))])
    }
  }
  function describe(p){
    const action={closed:'合帘',open:'开帘停车',away:'开帘移车'}[p.privacy]
    const door=p.pocket?'试墙袋门 '+p.opening:'折门对照 '+p.opening+'，折后余 '+p.clear
    return action+'，次卧门至'+p.to+' '+p.front+'。'+door+'，'+(p.parked?'停车':'移车后')+'直行 '+p.straight+'。'
  }
  function controls(opt){
    const get=id=>document.getElementById(id)
    const {room,scheme,desks}=opt
    const single=opt.bath==='single'
    const hasBath=['all','wash','change','shower','guest','hall'].includes(room)
    const hasDesk=['all','guest','living','balcony'].includes(room)
    const living=hasDesk&&room!=='guest'
    const guest=room==='guest'||room==='all'
    get('trials').hidden=!hasBath&&!hasDesk
    get('bathSwitch').hidden=!hasBath
    get('deskSwitch').hidden=!hasDesk
    get('deskCab').hidden=!desks||!guest
    get('deskLeg').hidden=!desks||!living||scheme==='B'&&opt.fold
    const p=entry(opt)
    const showEntry=hasBath&&single
    get('privacySwitch').hidden=!showEntry
    const detail=showEntry&&['wash','shower','change'].includes(room)
    get('openingSwitch').hidden=!detail
    get('cabinetSwitch').hidden=!detail
    get('entryNote').hidden=!showEntry
    get('entryNote').textContent=detail?describe(p):'次卧门至'+p.to+' '+p.front+' · 柜深 '+p.depth+' · '+(p.pocket?'墙袋试排 ':'折门对照 ')+p.opening
    for(const key of ['bath','rest','ward','privacy','opening','cabinet']){
      for(const node of document.querySelectorAll('#trials [data-'+key+']')){
        node.setAttribute('aria-pressed',node.dataset[key]===opt[key])
        if(node.dataset.rest==='park')node.disabled=scheme==='A'
      }
    }
    get('deskToggle').textContent=desks?'收起桌位试排':'试摆两张整桌'
    get('deskToggle').setAttribute('aria-pressed',String(desks))
    const results=[]
    if(desks&&opt.fold&&scheme!=='A')results.push('B 收床后两桌沿西墙试排，总余量 200。北椅侵入门扇扫弧约 65，衣柜受挡。开门取衣前先挪椅桌。')
    if(desks&&guest&&!(opt.fold&&scheme==='B')){
      results.push(opt.ward==='step'?'西柜试浅 50，桌两端各余 25。':'衣柜深 550，放床时整桌两端余量为零。')
    }
    if(desks&&living){
      for(const s of scheme==='compare'?['A','B']:[scheme]){
        const v=workFit({...opt,scheme:s})
        if(v.both)continue
        const notes=v.revised?['临时桌朝南，距斗柜 50，挡部分抽屉','距帘 '+v.curtain+'，距沙发 '+v.side,v.park?'椅子试推入 400，外露 300。扶手和桌架待核':v.leg?(v.hitsDesk?'脚托压桌 '+dims(v.hitsDesk):'脚托至桌侧 '+v.foot+'，活动余量待核'):'椅子拉开时需核对观影视线']:
          v.leg?['脚托压椅 '+dims(v.conflict),'压桌 '+dims(v.hitsDesk)]:['脚托收好','桌西侧直行带 '+v.strip,'距帘 '+v.curtain,'距沙发 '+v.side]
        if(v.side===0)notes.push('沙发与桌侧没有余量')
        results.push(s+'　'+notes.join('，')+'。')
      }
    }
    get('deskResult').textContent=results.join(' ')
    get('deskResult').hidden=!results.length
    get('trialNote').hidden=!hasBath||room==='all'&&single
    get('trialNote').textContent=!single?'65S 旧图仅供对照，双花洒已取消。试摆整桌会切回北缸单淋。':
      !detail?'走廊不整段降顶，湿室和独厕从各自门内降顶。':
      p.pocket?'墙袋长 860，门扇 840。隔断厚 120 能否容纳门扇和轨道待核。':'优先核墙袋推拉门。图上按折扇收拢占 100 比较。'
    const v=['wash','basin','hall'].includes(room)
    const label=get('viewLabel')
    if(scheme!=='compare'){
      const anchor={basin:'basin',hall:'basin'}[room]
      if(anchor&&single){
        label.href='shower-desk.html?scheme='+scheme+'#'+anchor
        label.textContent=room==='basin'?'洗漱台两案 ↗':'台前与柱边 ↗'
      }
      if(single&&room==='toilet'){
        label.href='robe-cart.html?scheme='+scheme+'#ceiling'
        label.textContent='门内吊顶分区 ↗'
      }
      if(single&&['wash','change','shower','all'].includes(room)){
        label.href='robe-cart.html?scheme='+scheme+(room==='shower'?p.pocket?'#slider':'#door':'#track')
        label.textContent=(room==='shower'?'浴门与直行宽度':'L 形帘与浴门')+' ↗'
      }
      if(room==='guest'||desks&&living){
        label.href=room==='guest'?'desks.html#bedroom':'desks.html#living'
        label.textContent=room==='guest'?'整桌与开柜 ↗':'旧案 · 桌位和脚托 ↗'
      }
    }
    get('clearances').hidden=!v||!(opt.dims??room!=='all')
  }
  function robeNotes(id){
    if(!['change','wash','utility'].includes(id))return ''
    return '<details class="sources robeNotes"><summary>车停在柜前，怎么进浴室、取两件长袍？</summary><p><a href="robe-cart.html#track">单幅帘与弯轨</a>　<a href="robe-cart.html#door">浴门与柜深</a>　<a href="robe-cart.html#hang">转向并排挂</a>　<a href="robe-cart.html#front">正立面</a>　<a href="robe-cart.html#side">取袍剖面</a>　<a href="robe-cart.html#route">出车路线</a></p>'+
      '<p><b>门洞 910，按折门对照停车后直行 710。</b> 北端不动，南端扩到尽头。折扇向内收在南侧，先扣 100，名义余 810。面南柜 680 × 400，留 20 再横停原车 650 × 430 × 910，扶手朝东。车挡住开口北侧 100。若保留柜深 460，直行余 650，可对照 400 窄衣架转向并排挂与侧格。宽度还要扣实物外伸、门框和五金。</p>'+
      '<p><b>门型待核，吊顶分区已选。</b> 优先核对<a href="robe-cart.html#slider">墙袋推拉门</a>能否收进墙内。试门洞 800、门扇 840。墙袋长 860，纵向只余 20，隔断总厚 120，轨道、止挡、检修和防水待核。深 400 或 460 的柜前停车，直行分别按 800、750 试算。次卧门外至洗漱、更衣区不整段降顶，降顶从<a href="robe-cart.html#ceiling">湿室和独厕各自门内</a>开始。需结合梁、管线和设备复核。</p>'+
      '<p><b>一根顶装 L 形轨，挂一幅隐私帘。</b> 取消独立屏风和底脚。人先进去再从帘内操作，转角暂按 R150。柜深 400 时，合帘时，次卧门到帘线 680。往东北角收帘，到车 1530，移走车到柜前 1980。西端搭实墙 40，转角、帘布回弹和叠帘厚度还要实测。</p>'+
      '<p><b>两件浴袍各用衣架自然长挂。</b> 挂点试高 1600、垂长 1300，下摆离地 300，比车顶低 610。取里侧一件要越过车，需防蹭上层脏衣篮。试敞开挂格和洁净遮盖。原高 1188 的随手台不能横穿长挂区，浴巾与随手台待重排。</p>'+
      '<p><b>推车保留脏净分层、投衣和转运。</b> 排除洗漱台下停车。柜深、柜背北窗、取袍、出车和转身都待现场验证。</p>'+
      '<p><b>早期对照。</b> 原南侧落地架在旧门位下只剩 450 的直行段，原柜深 460。以下均按旧图核算。</p>'+
      '<p><b>长挂在原柜前会遮住取物区。</b> 随手台高 1188，推车高 910，脏衣篮在上层。挂点高 1550～1600，挂点到下摆按 1300，袍底只离地 250～300。衣架宽 460～500，遮住大半柜面，影响投衣、取物和拿里侧的浴袍，拨开时也容易蹭脏。</p>'+
      '<p><b>朝东开口没有正面站位。</b> 整柜转向东，柜前到闭合的帘只剩 260，柜南端至浴门余 70。原位只改东向开口，帘内仅剩 40。</p>'+
      '<p><b>只挪车还不够。</b> 柜下停车净高 1170，比袍长少 130。备选做法是把整个柜身改成面南的长挂区，上方分两格收浴巾，另找随手台和帘内投衣位置。暂不改图。</p>'+
      '<p><b>另找车位的旧设想。</b> A 可试把原车横停在北排 800 宽的清洁柜下，按 650 × 430 × 910 计。需要让出清洁设备的位置，原墙柜前 804，取车需侧拉。B 的清洁柜只宽 350，比车的短边少 80，目前没有确认的备用车位。</p></details>'
  }
  function adjust(room,opt){
    const old=opt.bath==='65S'
    const id=room.id
    const p=entry(opt)
    const roomNote=describe(p)
    const custom={
      shower:{title:'北窗下放缸，浴门开到南端',keep:'南墙一套恒温花洒，顶喷、手持与儿童花洒切换使用。',trial:'北缸 1300 × 700，南侧单淋 1330 × 960。'+(p.pocket?'开口南端不动，门扇试收进北段墙袋。':p.opening===910?'门洞北端不动，向南加宽 160。':'对照图把原 750 门洞整体南移 160。')+roomNote,next:(p.pocket?'隔断总厚 120，核对门扇、轨道、基层、饰面和防水能否一起放下。':'优先核墙袋推拉。内折门仅作对照，南侧收拢宽暂计 100。')+'另核北窗、窗台与浴缸检修口。'},
      change:{title:'帘子拉上，门前还剩多少？',keep:'取消独立屏风和底脚。顶装一根 L 形轨，挂单幅隐私帘。两件浴袍各用衣架自然长挂，保留脏净分篮推车。',trial:'面南柜试 680 × '+p.depth+'，柜前留 20，再横停车。'+roomNote+'帘往东北角收，南边西端搭进浴室实墙 40。',next:'优先核墙袋推拉门，实测帘堆厚度与转弯半径。柜深 460、两件转向并排挂也可试，先核取袍和出车。'},
      guest:{title:'放下床，还能坐在整桌前吗？',keep:room.keep+' 合帘后门前约 700 即可，原门线到帘轨 680。',trial:'淋浴段缩到 960。隔墙和衣柜同时北移 240，柜前才从 960 增到 1200。原柜深 550 时，1200 整桌两端余量为零。',next:'西侧 800 宽柜格试浅 50，换来桌两端各 25。仍挡左柜。600 椅试算离门扫弧 29，700 椅侵入约 76。柜深、床型、椅子都未确认。'},
      wash:{title:'北缸南单淋，先看浴门与更衣通道',keep:'独厕、洗漱、更衣和洗浴四区。取消独立屏风，改用一幅 L 形帘。一套恒温花洒，三路择一。',trial:'北缸 1300 × 700，南侧单淋 1330 × 960。隔墙与衣柜拟北移 240。'+(opt.scheme==='B'?'洗漱台北端借 350 给清洁柜，台面剩 1200。':'洗漱台保留整段 1550。')+roomNote,next:'优先核墙袋推拉，折门仅作对照。湿室和独厕从各自门内开始降顶。移墙、柜深、轨道及吊顶高度待复核。'}
    }
    if(old&&['shower','change','guest','wash','all'].includes(id)){
      return {...room,title:'65S 旧图 · '+room.name,trial:'旧图以南缸、北侧双淋及原墙位试排，双花洒已取消。次卧柜前按旧图余 960。',keep:'当前采用单幅隐私帘，一套恒温花洒，三路择一。此图仅供回看。',next:'旧图含独立屏风及支脚。切回北缸单淋可查看现行的 L 形帘与浴门试排。'}
    }
    return {...room,...custom[id]}
  }
  return {wet,entry,describe,privacyArt,normalize,workFit,drawWork,labels,controls,adjust,robeNotes}
})()
