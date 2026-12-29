// Updated plans share the trial wet area. Archived studies keep the original 65S object.
window.homeTrials=(()=>{
  function wet(base){
    return {...base,single:true,name:'北缸南单淋 · 试排',
      wet:[0,700,1330,1660],tub:[15,0,1315,700],door:[1330,750,1450,1500],
      parts:[[1330,0,1450,750],[1330,1500,1450,1660],[0,1660,1450,1780]],
      room:[[1330,1780,1450,2380],...base.room.slice(1)],
      rack:null,reserve:null,
      ward:[15,1780,1315,2330],top:1780,gap:1200}
  }
  function normalize(opt){
    if(opt.bath==='65S')opt.desks=false
    if(opt.rest==='park'&&(opt.scene==='bar'||opt.scheme==='A')) opt.rest='use'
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
    const desk=[5570,6270,6770,6970]
    const park=opt.rest==='park'&&opt.scheme==='B'&&opt.scene!=='bar'
    const chair=park?[5670,2950,6370,3650]:[5820,5520,6520,6220]
    const south=[sofa.front-800,sofa.center,sofa.front,sofa.center+1000]
    const north=[south[0],sofa.center-1000,sofa.front,sofa.center]
    const leg=opt.rest==='leg'||opt.rest==='park'
    const conflict=leg&&overlap(south,chair),hitsDesk=leg&&overlap(south,desk)
    const strip=desk[0]-4859
    return {desk,chair,leg,park,south,north,conflict,hitsDesk,strip,step,shift,
      side:sofa.front-desk[2],curtain:west.line-desk[3],foot:desk[1]-south[3],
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
      if(name==='guest'){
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
    desk('guest',v.guest);chair(v.seat,blue)
    path('M1362 2750v360',blue,37)
    if(opt.room==='guest')path('M1440 2500A920 920 0 0 0 2360 3420',green,8,'none','22 19')
    desk('living',v.desk);chair(v.chair,blue)
    box(v.chair[0]+80,v.chair[1]+35,540,95,blue,40)
    if(v.leg){
      rect(v.south,'#94b6a9',20,green,12)
      if(opt.rest==='park')rect(v.north,'#94b6a9',20,green,12)
      for(const r of [v.hitsDesk,v.conflict])if(r)rect(r,'#db906a',0,'#9f3e24',15)
    }
    if(opt.room==='living'||opt.room==='balcony'){
      path('M4859 5850V7071H5570V5850',green,11,'#35775916','40 30')
    }
  }
  function labels(opt,{word,tag,group,H,item,dims:show}){
    const v=workFit(opt)
    if(!v)return
    const key=opt.room,all=key==='all'
    if(all||key==='guest'){
      word(420,v.guest[1]+600,all?'整桌':'整桌'+(show?' 1200 × 700':''),all?176:99,'#174d3c',-90)
      if(!all)word(1100,2930,show?'椅 600':'座椅',98)
      group('次卧整桌 · 放床时',['桌面长 × 深','1200 × 700'],['西柜深度 · 试排',v.step?500:550],['桌端至西柜',v.shift],['桌端至床体 · 放床',v.shift],['桌侧至西墙',70],['椅子占位 · 试用','600 × 600'],['椅角至门扫弧 · 约',29])
      if(!all){item(v.guest,'次卧整桌','1200 × 700');item(v.seat,'试坐方椅','600 × 600')}
    }
    if(all||['living','balcony'].includes(key)){
      word(6170,6620,show&&!all?'整桌 1200 × 700':'整桌',all?175:122)
      if(!v.park&&key!=='balcony')word(v.leg?5943:6170,5860,v.leg?'椅':'座椅',all?140:109)
      if(v.conflict&&!all&&key==='living')word(6300,5840,'碰椅',114,'#8c331e')
      if(v.hitsDesk&&!all)word(6420,6350,'压桌',104,'#8c331e')
      if(v.park)group('四人桌南侧 · 暂存椅',['暂存椅至餐桌',v.chair[1]-window.houseSchemes.layout.daily[1]-600],['暂存椅至地毯',v.north[1]-200-v.chair[3]],['暂存椅至北脚托',v.north[1]-v.chair[3]],['吧台档与南餐椅重叠','450 × 130'])
      if(!all){
        H(4859,5570,6500,6500,v.strip,137)
        item(v.desk,'客厅整桌','1200 × 700')
        if(key==='living')item(v.chair,v.park?'暂存椅':'使用中座椅','700 × 700')
      }
      group('客厅整桌 · 阳台侧',['桌面长 × 深','1200 × 700'],['桌西侧直行带',v.strip],['距帘位',v.curtain],['距沙发',v.side],['椅子占位','700 × 700'],v.conflict&&['南脚托压椅',dims(v.conflict)],v.hitsDesk&&['南脚托压桌',dims(v.hitsDesk)],v.leg&&!v.hitsDesk&&['南脚托距桌',v.foot])
    }
    if(v.park&&(all||['living','dining','hall'].includes(key))){
      word(6020,3300,'暂存椅',all?130:120)
      if(key==='dining'||key==='hall')item(v.chair,'暂存椅','700 × 700')
    }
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
    get('deskLeg').hidden=!desks||!living
    for(const key of ['bath','rest','ward']){
      for(const node of document.querySelectorAll('#trials [data-'+key+']')){
        node.setAttribute('aria-pressed',node.dataset[key]===opt[key])
        if(node.dataset.rest==='park')node.disabled=scheme==='A'||opt.scene==='bar'
      }
    }
    get('deskToggle').textContent=desks?'收起桌位试排':'试摆两张整桌'
    get('deskToggle').setAttribute('aria-pressed',String(desks))
    const results=[]
    if(desks&&guest){
      results.push(opt.ward==='step'?'西柜试浅 50，桌两端各余 25。':'衣柜深 550，放床时整桌两端余量为零。')
    }
    if(desks&&living){
      for(const s of scheme==='compare'?['A','B']:[scheme]){
        const v=workFit({...opt,scheme:s})
        const notes=v.leg?[v.conflict?'脚托压椅 '+dims(v.conflict):'椅暂存餐桌南侧',v.hitsDesk?'压桌 '+dims(v.hitsDesk):'脚托距桌 '+v.foot]:
          ['脚托收好','桌西侧直行带 '+v.strip,'距帘 '+v.curtain,'距沙发 '+v.side]
        if(v.side===0)notes.push('沙发与桌侧没有余量')
        results.push(s+'　'+notes.join('，')+'。')
      }
      if(opt.scene==='bar'&&scheme!=='A')results.push('吧台模式的南餐椅占用了暂存位。')
    }
    get('deskResult').textContent=results.join(' ')
    get('deskResult').hidden=!results.length
    get('trialNote').hidden=!hasBath||room==='all'&&single
    get('trialNote').textContent=single?'北缸南单淋，隔墙与衣柜一起北移 240 试排。':'65S 旧图仅供对照，双花洒已取消。试摆整桌会切回北缸单淋。'
    const v=['wash','basin','hall'].includes(room)
    const label=get('viewLabel')
    if(scheme!=='compare'){
      const anchor={wash:'overview',basin:'basin',hall:'basin',change:'robe',toilet:'overview',shower:'wash',all:'wash'}[room]
      if(anchor&&single){
        label.href='shower-desk.html?scheme='+scheme+'#'+anchor
        label.textContent=({wash:'卫浴四区总图',basin:'洗漱台两案',hall:'台前与柱边',change:'挂袍与开门'}[room]||'浴室换位')+' ↗'
      }
      if(room==='change'&&single){
        label.href='robe-cart.html?scheme='+scheme+'#overview'
        label.textContent='生活柜与浴袍六图 ↗'
      }
      if(room==='guest'||desks&&living){
        label.href=room==='guest'?'desks.html#bedroom':'desks.html#living'
        label.textContent=room==='guest'?'整桌与开柜 ↗':'桌位和脚托 ↗'
      }
    }
    get('clearances').hidden=!v||!(opt.dims??room!=='all')
  }
  function robeNotes(id){
    if(!['change','wash','utility'].includes(id))return ''
    return '<details class="sources robeNotes"><summary>薄柜前停推车，还能取两件长袍吗？</summary><p><a href="robe-cart.html#places">三个停车位</a>　<a href="robe-cart.html#door">四种柜深</a>　<a href="robe-cart.html#front">正立面</a>　<a href="robe-cart.html#side">取袍剖面</a>　<a href="robe-cart.html#route">出车路线</a></p>'+
      '<p><b>优先试薄柜，车停在柜前。</b> 面南柜外宽 680，试深 300。柜前留 20，横停原车 650 × 430 × 910，扶手朝东。车南沿与浴门北沿齐平，到收起的折扇余 650。柜深改成 330 时余 620，沿用 460 则只余 490。按直径 600 试走，前两种单边各余 25 和 10，未扣门框、外伸和转身。</p>'+
      '<p><b>挂两件，怎么取里侧那件？</b> 两件浴袍各用衣架自然长挂，不折叠。挂点高 1600、垂长 1300，袍底离地 300，比车顶低 610。拿里侧一件要越过车，得防止蹭到上层脏衣篮。可试干净罩布、敞开挂格。原高 1188 的随手台不能横穿长挂区，浴巾和随手台要另排。</p>'+
      '<p><b>推车继续脏净分层、投衣和转运。</b> 不停在洗漱台下。若紧贴屏风东端，最窄约 470，门前局部约 330。优先在柜前试，柜深、取袍和出车都要实测。</p>'+
      '<p><b>图中保留原柜，以下为早期对照。</b> 面南柜体 680 × 460。原南侧落地架与收好的内折门相隔约 110，但直进浴室只剩 450。屏风不往南挪。</p>'+
      '<p><b>长挂在原柜前会遮住取物区。</b> 随手台高 1188，推车高 910，脏衣篮在上层。挂点高 1550～1600，挂点到下摆按 1300，袍底只离地 250～300。衣架宽 460～500，遮住大半柜面，影响投衣、取物和拿里侧的浴袍，拨开时也容易蹭脏。</p>'+
      '<p><b>朝东开口没有正面站位。</b> 整柜转向东，柜前到闭合的帘只剩 260，柜南端至浴门余 70。原位只改东向开口，帘内仅剩 40。</p>'+
      '<p><b>只挪车还不够。</b> 柜下停车净高 1170，比袍长少 130。备选做法是把整个柜身改成面南的长挂区，上方分两格收浴巾，另找随手台和帘内投衣位置。暂不改图。</p>'+
      '<p><b>另找车位的旧设想。</b> A 可试把原车横停在北排 800 宽的清洁柜下，按 650 × 430 × 910 计。需要让出清洁设备的位置，原墙柜前 804，取车需侧拉。B 的清洁柜只宽 350，比车的短边少 80，目前没有确认的备用车位。</p></details>'
  }
  function adjust(room,opt){
    const old=opt.bath==='65S'
    const id=room.id
    const custom={
      shower:{title:'北窗下放缸，南墙装一套花洒',keep:'顶喷、手持与儿童花洒共用一套恒温系统，三个出水口切换使用。',trial:'北缸 1300 × 700，南侧单淋 1330 × 960。门洞 750，折扇按占 100 试算，名义余 650。',next:'核对北窗、检修口、门框和折扇，确认现场窗台与浴缸高度。'},
      change:{title:'生活柜做薄，车能停在前面吗？',keep:'两件浴袍各用衣架自然长挂。推车保留脏净分层、投衣和转运，排除洗漱台下停车。屏风不南移。',trial:'图中保留原柜与柜下停车。优先试面南柜深 300，车横停柜前。柜深 300、330、460 时，车南沿到折扇分别余 650、620、490。',next:'拿里侧一件要越过推车。需试上层脏衣篮遮盖、敞开挂格和取物动作，重新安排浴巾与随手台。薄柜与停车位都未定。'},
      guest:{title:'放下床，还能坐在整桌前吗？',trial:'淋浴段缩到 960。隔墙和衣柜同时北移 240，柜前才从 960 增到 1200。原柜深 550 时，1200 整桌两端余量为零。',next:'西侧 800 宽柜格试浅 50，换来桌两端各 25。仍挡左柜。600 椅试算离门扫弧 29，700 椅侵入约 76。柜深、床型、椅子都未确认。'},
      wash:{title:'北缸南单淋，先看门口和洗漱台',keep:'保留独厕、洗漱、更衣和洗浴四区。一套恒温花洒，顶喷、手持、儿童三路择一。',trial:'北缸 1300 × 700，南侧单淋 1330 × 960。隔墙与衣柜一起北移 240。'+(opt.scheme==='B'?'洗漱台北端借 350 给清洁柜，台面剩 1200。':'洗漱台保留整段 1550。'),next:'浴门名义余 650。原挂架不直接碰门，但过人直段只余 450，先核开门和转身。挂架位置待选。'}
    }
    if(old&&['shower','change','guest','wash','all'].includes(id)){
      return {...room,title:'65S 旧图 · '+room.name,trial:'旧图以南缸、北侧双淋及原墙位试排，双花洒已取消。次卧柜前按旧图余 960。',keep:'当前需求为一套恒温花洒，三路择一。此图仅供回看。'}
    }
    return {...room,...custom[id]}
  }
  return {wet,normalize,workFit,drawWork,labels,controls,adjust,robeNotes}
})()
