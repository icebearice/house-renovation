// Search real destinations independently from the chronological archive.
(() => {
  const get = id => document.getElementById(id)
  const rows = [...get('rows').children]
  const tabs = [...document.querySelectorAll('.filters button')]
  const input = get('q')
  const guide = get('guide')
  const defaultGuide = guide.innerHTML
  const storageKey = 'house.savedRounds.v1'
  const kitchen = 'topics/living/kitchen.html?v=sofa2p6'
  const east = 'topics/living/east.html?v=rack65'
  const destinations = [
    ['旧厨房 16 · 北排与台高','topics/living/kitchen-16.html?v=pear600#height','波曼登 K10 方太 X20 洗碗机 下沉灶 消毒柜 200L 860 865 870 125 130'],
    ['旧厨房 16 · 万能台与开门','topics/living/kitchen-16.html?v=pear600#bar','冰箱 餐边柜南端 1704 900 650 450 200 74 餐桌 吧台'],
    ['旧厨房 16 · 四页图册','topics/living/kitchen-16.pdf','厨房 PDF 台高 横台 开门'],
    ['电视车北移 · 过道转弯','current.html?v=sf65&view=plan&dims=1#hall','过道 东口 车位 280 843 777 700 斗柜 电视车'],
    ['叠放斗柜 · 窗帘与停车位','topics/living/index.html?v=sf65#decor','斗柜 阳台 圆边几 帘布 918 718 550'],

    ['电视左边 · 一列两层斗柜','current.html?v=sf65&view=plan&dims=1#living','客厅 窗帘 地毯 圆边几 电视墙 电视车 斗柜 叠放 560 1100 1100'],
    ['电视墙 · 沙发视角','topics/living/index.html?v=sf65#wall','柜顶 立面 车位 过道 843 973'],
    ['厨房 13 · 冰箱与餐柜互换或转向北','topics/living/kitchen-13.html','1500 448 横台 冰箱 互换 厨房 开门'],
    ['厨房 13 · 图册','topics/living/kitchen-13.pdf','厨房 冰箱 PDF'],
    ['厨房 12 · 餐桌北移与客厅','topics/living/kitchen-12.html','厨房 北移 西移 切配 600 800 1298 横台 通道 钢琴'],
    ['厨房 12 · 三页图册','topics/living/kitchen-12.pdf','厨房 PDF 横台 餐桌'],
    ['洗漱台嵌柜与北排联看','topics/living/kitchen-11.html?view=north&hob=1&v=cl3#recess','双龙头 清洁柜 独厕 450 洗地机'],
    ['厨房 11 B′ · 北侧一字灶','topics/living/kitchen-11.html?view=north&hob=1','一字型 北灶 东台 灶具 切配 1148 860'],
    ['厨房 11 · 横台与客厅转角','topics/living/kitchen-11.html','厨房 家政 直线玻璃门 餐边柜 冰箱 万能台 523 843'],
    ['厨房 11 · 五页图册','topics/living/kitchen-11.pdf?v=cl3','厨房 PDF'],
    ['折叠圆桌 · 餐边柜深 400 试摆','topics/living/fold.html?v=fd2','餐厅 1200 900 810 咖啡柜 琴凳 通行'],
    ['圆桌 1200 · 两人坐下后的通道','current.html?v=sf65&view=plan&dims=1#dining','餐厅 入户 餐椅 琴凳 600 716 760 1200'],
    ['餐边柜到玄关柜和钢琴','current.html?v=sf65&view=plan&dims=1#dining','餐厅 家具间距 2810 2560 1500 300'],
    ['历史 · 圆桌还是长桌','topics/living/tables.html?v=pf24','圆桌 1000 长桌 1200 800 餐边柜 椭圆桌 聚餐'],
    ['钢琴贴墙 · 餐桌与琴凳','current.html?v=sf65&view=plan&dims=1#dining','钢琴 1550 650 贴墙 760 716'],
    ['卫浴 · 80 让给独厕和洗漱台','current.html?v=sf65&view=plan&dims=1#wash','十二墙 120 原墙 200 餐厅 入户左墙 3510 3590'],
    ['双人沙发 2400 · 阳台与电视车','current.html?v=sf65&view=plan&dims=1#living','沙发 2400 671 517 2011 东墙 阳台'],
    ['卫浴与客餐厅尺寸图册','topics/living/piano.pdf?v=sf65','钢琴 餐厅 十二墙 L柱 PDF'],
    ['历史 · 咖啡柜试排','topics/living/coffee.html?v=pf24','餐边柜 杯子 咖啡机 饮水机 即热机 900 酒杯 咖啡豆 落杯 圆桌'],
    ['历史 · 咖啡柜图册','topics/living/coffee.pdf?v=pf24','餐边柜 台面 酒 咖啡机 饮水机 PDF'],
    ['冰箱外移 · 三档餐边柜对比','topics/living/kitchen-10.html?v=sofa2p6#try','厨房 10 门外 万能台 缩短 550 餐厅 开门 1200 1500 1000'],
    ['厨房门外 · 冰箱试开','topics/living/kitchen-10.html?v=sofa2p6&mode=door#try','冰箱门 收口 厨房 玄关 动线 523'],
    ['冰箱外移 · 四页图册','topics/living/kitchen-10.pdf?v=sofa2p6','厨房 10 餐柜 PDF'],
    ['全屋横梁与净高','current.html?v=sf65&view=plan&beams=1&dims=1#plan','横梁 梁底 吊顶 梁位 主卧 次卧 客厅 过道 家政 纵梁'],
    ['卫浴到家政 · 过道净宽','current.html?v=wall120&view=plan&dims=1#utility','过道 家政 洄游 帘堆 净宽 独厕 转角 804 924 洗烘柜 原墙 1454'],
    ['全屋梁位与过道图册','beam-guide.pdf?v=wall120','横梁 梁底 梁位 家政 过道 PDF'],
    ['旧图 · 南缸北淋','robe65.html?v=sf65#rail','第65轮补充 65S 旧图 厨卫 卫浴 生活柜 独立屏风 410 372 更衣 挂架 挂袍 浴袍 底座 450 500'],
    ['南缸北淋 · 墙装折架备选','robe65-wall.html#rail','厨卫 备选 浴袍 生活柜 翻折'],
    ['浴室门 · 开到多宽','robe65.html?v=sf65#door','门洞 开口 浴门 净宽 800'],
    ['屏风与帘 · 客厅走近','round65.html?v=rack65#hall','次卧 客厅 屏风 生活柜 落地 旋转 折叠 纯帘 效果图'],
    ['屏风与帘 · 次卧开门','round65.html?v=rack65#room','次卧 屏风 卫浴 视线 开门 效果图'],
    ['屏风底脚与搬桌','round65.html?v=rack65#feet','次卧 更衣 过道 底脚 屏风 电竞桌'],
    ['厨房北移 · 家政区不动',kitchen+'#align','家政口 门槽 万能台 冰箱 齐平 电器柜 124 650 800 1030'],
    ['切配台下的洗碗机',kitchen+'&mode=base#tools','厨房 洗碗机 开门 净宽 600 消毒柜 265'],
    ['厨房 06 A · 暂留门内',kitchen,'厨卫 直角 U形 餐厨 厨房动线 大单槽 冰箱 860 灶具 灶台 钻石角 钻石转角 出餐 落物台 北槽 西槽 东槽 门位 门线 烟机 洗碗机 消毒柜'],
    ['厨房 · 面积分布与长台朝向',kitchen+'#balance','厨房 06 A 空间分配 玄关 家政 餐厅 840 1456 1556 1030'],
    ['冰箱尺寸与通道',kitchen+'#fridge','厨房 冰箱 宽度 850 600 948 648 散热 安装'],
    ['历史 · 厨房 09 · 换入口，重排洗切炒','topics/living/kitchen-09.html?v=k09','厨房 九宫格 东进 南进 冰箱 翻板 洄游 台面 水槽 南槽 20 张 双人 隔断'],
    ['历史 · 厨房 09 · 25 页图册','topics/living/kitchen-09.pdf?v=k09','厨房 九宫格 台面 换位 PDF'],
    ['历史 · 厨房 08 N · 北槽西灶与小冰箱','topics/living/kitchen-n.html','厨房 餐边柜 小冰箱 松下 北槽西灶 家政 翻板 公共台 415 400'],
    ['历史 · 厨房 08 N · 比较图册','topics/living/kitchen-n.pdf','厨房 北槽西灶 餐柜 图册 PDF'],
    ['历史 · 厨房 08 · 冰箱换边与南台取舍','topics/living/kitchen-08.html','厨房 厨卫 台面 出餐 砧板 南台 备菜 翻板 冰箱换边 借角 南移 120 200 洄游 餐边柜'],
    ['历史 · 厨房 08 · 十页图册','topics/living/kitchen-08.pdf','厨房 冰箱换边 南台 图册 PDF'],
    ['历史 · 厨房 07 · 七案平面对比','topics/living/kitchen-07.html','厨卫 台面 公共台 台面方案 厨房七案 冰箱 关窗 封闭 爆炒 分区 双排 C+D+F G 南台 动线 餐桌 局部加深 两人 家政'],
    ['历史 · 厨房 07 · 比较图册','topics/living/kitchen-07.pdf','厨卫 厨房七案 图册 PDF 南台'],
    ['通顶电器柜 · 三种分配',kitchen+'#tower','厨房 高柜 顶天立地柜 暂放台 消毒柜 洗碗机 空气炸锅 烤箱 微波炉 蒸烤一体机 开门 730'],
    ['灶左出餐与家政翻板 · 新旧对照',kitchen+'#check','厨卫 厨房 487 600 998 上翻台面 上翻板 翻折台面 折叠台面 盖板 洄游 回游 洗烘'],
    ['高低台 · 交界与转角',kitchen+'#levels','厨房 高差 台高 860 800 60 转角 备菜 高低台 预留 69'],
    ['大单槽 750 × 480 · 入户视角',kitchen+'#window','厨卫 厨房 客厅 玄关 洗手 大单槽 上折窗 墙端 外框 750 480 650 槽柜'],
    ['双人下厨 · 切配和万能台',kitchen+'#bench','厨卫 厨房 台面 长台 操作台 备菜 1030 600 空台'],
    ['厨房三面台 · 逐段尺寸',kitchen+'#list','厨卫 橱柜 收纳 冰箱 860 750 600 1030 1500 灶具'],
    ['整桌转入次卧 · 第 64 轮','round64.html?v=1#desk','次卧 客厅 电竞桌 书桌 电脑桌 试推 转弯 1200×800 1200 800'],
    ['电竞桌试推 · 第 63 轮','topics/living/desk-route.html?v=1','次卧 客厅 书桌 电脑桌 路径 转弯 1200×800 1200 800'],
    ['次卧开门 · 镜面视线','round64.html?v=1#privacy','次卧 厨卫 卫浴 镜子 双龙头 洗漱台 隐私'],
    ['北柜和推车 · 停车与侧取','round64.html?v=1#cart','收纳 厨卫 生活柜 推车 车位 更衣 680 460'],
    ['北缸南淋 · 挂浴袍','round64.html?v=1#bath','厨卫 卫浴 生活柜 淋浴 浴缸 泡缸 1300 更衣'],
    ['玄关六案 · 换鞋和挂衣','topics/living/foyer.html?v=f3','客厅 收纳 入户 玄关柜 玄关加长 雨伞 伞托 鞋层 长挂 挂包 抽拉镜 随手台 换鞋凳 鞋位 拖鞋 镜子 全身镜 鞋柜'],
    ['南移全屋图 · 玄关加长 250',east,'全屋 客厅 收纳 入户 2350 2600 钢琴 沙发 过道'],
    ['客厅试放一张电竞桌',east+'&desk=1','客厅 书桌 电脑桌 1200×800 1200 800'],
    ['起居与三餐 · 客厅试摆','topics/living/#room','客厅 钢琴 沙发 圆桌 餐厅 餐边柜 斗柜 电视车 选品 设计专题 客餐厨'],
    ['移动电视 · 电视墙','topics/living/#wall','客厅 电视车 停车位 留白 75寸'],
    ['主卧入口 · 挂衣车和柜门','current.html?v=sf65#main','主卧 收纳 飘窗 衣柜 次净衣 入口柜 门洞 开门 1054 3940'],
    ['南阳台 · 开放、晾晒与活动','current.html?v=sf65#balcony','全屋 客厅 洗衣 晾衣 阳台'],
    ['次卧现状 · 放床与开门','current.html?v=sf65#guest','次卧 收纳 墨菲床 侧翻床 衣柜 1500 1300 550 960 900'],
    ['北侧洄游 · 全屋路线','current.html?v=sf65&route=1','全屋 厨卫 回游 动线 家政 过道'],
    ['原始户型图','assets/original-floor-plan.png','全屋 原图 原户型 原始平面图'],
    ['全屋漫游 · 视频','home-walk.mp4','全屋 效果图 3D 影像 动画'],
    ['180° 门专项','round43.html#door','次卧 外开门 平开门 铰链 180度'],
    ['北枕与 900 门洞','north41.html','次卧 门位 北入 N1']
  ]
  // Reuse the plan identifiers instead of maintaining a second list of drawings.
  const schemes = new Map(['A0','A1','E1'].map(id => [id,{round:57, id}]))
  for (const row of rows) {
    const key = 'alternatives'+row.id.slice(1)
    const values = window[key]
    if (!values) continue
    const round = Number(row.id.slice(1))
    for (const id of Object.keys(values)) {
      schemes.set(id.startsWith(String(round)) ? id : round+id, {round,id})
    }
  }
  const normalize = str => str.normalize('NFKC').toLowerCase()
    .replace(/(\d)\s*[x*×]\s*(?=\d)/g,'$1×').replace(/(\d)\s*mm/g,'$1').replace(/墨非床|壁床|翻床/g,'墨菲床')
  function chinese(n) {
    const digits = '一二三四五六七八九'
    if (n < 10) return digits[n-1]
    return (n < 20 ? '' : digits[Math.floor(n/10)-1])+'十'+(digits[n%10-1] || '')
  }
  const roundNumbers = new Map()
  const keys = new Map()
  const mark = '<svg aria-hidden="true" width="18" height="20" viewBox="0 0 18 20"><path d="M3 2h12v16l-6-4-6 4Z" stroke="currentColor" stroke-width="1.6" stroke-linejoin="round"/></svg>'
  for (const row of rows) {
    const number = Number(row.id.slice(1))
    roundNumbers.set(chinese(number),number)
    keys.set(row, normalize(row.textContent+' '+row.dataset.key))
    const button = document.createElement('button')
    button.className = 'bookmark'
    button.innerHTML = mark
    button.onclick = () => {
      if (saved.has(row.id)) saved.delete(row.id)
      else saved.add(row.id)
      try { localStorage.setItem(storageKey,JSON.stringify([...saved])) }
      catch { temporary = true }
      render()
    }
    row.append(button)
  }
  let temporary = false
  let saved = new Set()
  function readSaved() {
    if (temporary) return
    try {
      const value = JSON.parse(localStorage.getItem(storageKey) || '[]')
      saved = new Set(rows.filter(row => Array.isArray(value) && value.includes(row.id)).map(row => row.id))
    } catch { temporary = true }
  }

  let topic = '全部', asc = false
  function render() {
    const raw = normalize(input.value.trim())
    get('archive-title').textContent = raw||location.hash==='#search' ? '全站搜索' : '历轮方案'
    const match = raw.match(/^(?:第|r)?\s*([0-9]{1,2}|[一二三四五六七八九十]+)\s*轮?$/)
    const code = raw.replace(/\s/g,'').toUpperCase()
    const scheme = schemes.get(code)
    const number = scheme?.round || match && (roundNumbers.get(match[1]) || Number(match[1]))
    const compact=raw.replace(/(厨房)\s*0?(\d+)/g,'$1$2')
    const terms = compact.split(/\s+/)
    const matches = key => terms.every(term => key.includes(term))
    let count = 0
    for (const row of rows) {
      const pinned = saved.has(row.id)
      const inCategory = topic === '全部' || (topic === '已收藏' ? pinned : row.dataset.key.includes(topic))
      row.hidden = !inCategory || !(number ? row.id === 'r'+number : matches(keys.get(row)))
      if (!row.hidden) count++
      const button = row.querySelector('.bookmark')
      button.setAttribute('aria-pressed',pinned)
      button.title = (pinned ? '取消收藏' : '收藏')+'第 '+row.id.slice(1)+' 轮'
      button.setAttribute('aria-label',button.title)
    }
    for (const tab of tabs) {
      const active = tab.textContent === topic
      tab.classList.toggle('active',active)
      tab.setAttribute('aria-pressed',active)
    }
    const links = get('matchedTopic')
    links.replaceChildren()
    if (scheme && ['全部','次卧','厨卫','全屋'].includes(topic)) {
      const a = document.createElement('a')
      a.href = code===window.homeStatus.preview ? 'current.html?bath=65S&view=plan#plan' : get('r'+scheme.round).querySelector('.item').href
      a.textContent = code===window.homeStatus.preview ? '旧图 · '+code+' ↗' : '历史方案 '+code+' · 第 '+scheme.round+' 轮 ↗'
      links.append(a)
    }
    if (raw && !number && topic !== '已收藏') {
      const results=[...index.values()].filter(({words})=>
        (topic==='全部'||words.includes(topic))&&matches(words))
      results.sort((a,b)=>Number(b.words.startsWith(compact))-Number(a.words.startsWith(compact)))
      const rest=document.createElement('details')
      rest.innerHTML='<summary>其余 '+(results.length-5)+' 个结果</summary>'
      results.forEach(({title,href},i)=>{
        const a=document.createElement('a')
        a.href=href
        a.textContent=title+' ↗'
        ;(i<5?links:rest).append(a)
      })
      if(results.length>5)links.append(rest)
    }
    const n=links.querySelectorAll('a').length
    links.hidden=!n
    get('count').textContent = (n ? n+' 个直达 · ' : '') + count+' 轮'
    get('empty').hidden = !!count || !!n
    get('empty').textContent = topic === '已收藏' && !saved.size
      ? '还没有收藏。点每轮右侧的书签，就能在这里找到它。' : '没有匹配的图纸，试试其他关键词。'
    get('reset').hidden = !raw && topic === '全部' && !asc
    if (temporary) guide.textContent = '此浏览器暂时无法保存收藏，仅本页有效。'
    else if (topic === '已收藏') guide.textContent = '收藏只保存在当前浏览器。'
    else guide.innerHTML = defaultGuide
  }

  function sort() {
    get('sort').textContent = asc ? '最早在前 ↑' : '最新在前 ↓'
    get('rows').append(...(asc ? [...rows].reverse() : rows))
  }
  const {spaces,rooms,plan,groups,media,url} = window.designDirectory
  const {preview,baseline,changes} = window.homeStatus
  const rounds = rows.map(row=>({
    title:'第 '+Number(row.id.slice(1))+' 轮 · '+row.querySelector('.item span').textContent,
    pdf:row.querySelector('.pdf')?.getAttribute('href')
  })).filter(r=>r.pdf && /\.pdf(?:[?#]|$)/i.test(r.pdf))
  // Prefer one result per destination. Keep anchors and interactive URL states distinct.
  const index=new Map()
  function record(title,href,keywords=''){
    const target=new URL(href,location.href)
    target.searchParams.delete('v')
    if(target.pathname.endsWith('/'))target.pathname+='index.html'
    target.searchParams.sort()
    const key=target.href
    const previous=index.get(key)
    const words=normalize(title+' '+keywords).replace(/(厨房)\s*0?(\d+)/g,'$1$2')
    if(previous)previous.words+=' '+words
    else index.set(key,{title,href,words})
  }
  for(const group of groups){
    for(const item of group.items){
      const words=group.name+' '+item.keys+' '+item.label+' '+(['kitchen','wash'].includes(group.id)?'厨卫':'')
      record(item.title,item.path,words)
      if(item.pdf)record(item.title+' · PDF',item.pdf,words+' 图册 PDF')
    }
  }
  for(const [id,name,desc] of spaces)record(name+' · '+desc,plan(id),'全屋 现状 分区 尺寸')
  for(const [title,path] of media)record(title,path,'漫游 影像 视频 MP4')
  for(const row of destinations)record(...row)
  for(const [id,title,detail,path] of changes)record(title,path||plan(id),detail+' '+(rooms[id]||'全屋'))
  // The homepage is intentionally a summary. The full update log lives at #updates.
  get('version').textContent='平面设计　/　全屋 A 与 B'
  get('now-summary').textContent=baseline
  get('roundCount').textContent='共 '+rows.length+' 轮，按时间回看图纸'
  get('lastChange').href=changes[0][3] || plan(changes[0][0])
  get('lastChange').innerHTML='<span class="tag">最新进展</span><b>'+ changes[0][1]+'</b><span class="jump">看方案 ↗</span>'
  const areas = [
    ['入户与家务',['entry','kitchen','utility','hall'],'M5 21h14M7 21V3h10v18M14 12h1'],
    ['客餐厅与阳台',['living','dining','balcony'],'M5 11V7q0-2 2-2h10q2 0 2 2v4M6 19v2m12-2v2M5 19h14q2 0 2-2v-5a2 2 0 0 0-4 0v3H7v-3a2 2 0 0 0-4 0v5q0 2 2 2Z'],
    ['卧室',['main','guest'],'M3 20V5m0 12h18v3m0-3v-4q0-4-4-4h-6v5H3m4-6a2 2 0 1 0 0 4 2 2 0 0 0 0-4'],
    ['卫浴与更衣',['basin','toilet','change','shower'],'M2 12h20m-19 0 1 4q.5 3 4 3h8q3.5 0 4-3l1-4M5 12V6a3 3 0 0 1 6 0M9 7l3-2M7 19v2m10-2v2']
  ]
  get('spaceGrid').innerHTML=areas.map(([title,ids,icon])=>
    '<section><h3><svg viewBox="0 0 24 24" aria-hidden="true"><path d="'+icon+'"/></svg>'+
    (ids.includes('basin')?'<a href="'+plan('wash')+'">'+title+' ↗</a>':title)+'</h3>'+
    ids.map(id=>'<a class="room" href="'+plan(id)+'">'+rooms[id]+'<span>'+spaces.find(row=>row[0]===id)[2]+'</span></a>').join('')+'</section>').join('')
  // The two thumbnails are crops from the actual drawings, at identical scale.
  const home=window.houseSchemes
  for(const a of document.querySelectorAll('#homePlans [data-scheme]')){
    const scheme=a.dataset.scheme
    a.href=home.route(scheme)
    const target=a.querySelector('.planPreview')
    if(!target)continue
    target.innerHTML=window.drawCurrentPlan({alt:preview,bath:'single',scheme,scene:'both',atlas:true,mini:true,tileId:'preview'+scheme})
    target.firstElementChild.setAttribute('viewBox','2070 -1790 5980 7235')
    target.firstElementChild.setAttribute('focusable','false')
  }
  let viewMode=false
  function spaceLinks(value){
    const scheme=home.parse(value)
    for(const b of get('homeChoice').querySelectorAll('button'))b.setAttribute('aria-pressed',b.dataset.scheme===scheme)
    const vs=value==='A'?'A':'B',gallery='current.html?scheme='+vs+'&view=plan&lens=eye#'
    for(const b of get('readAs').querySelectorAll('button')){
      b.setAttribute('aria-pressed',String((b.dataset.kind==='view')===viewMode))
    }
    for(const a of get('spaceGrid').querySelectorAll('a')){
      const id=a.dataset.room||a.hash.slice(1)
      a.dataset.room=id
      a.href=viewMode?'current.html?scheme='+scheme+'&view=plan&lens=front#'+id:home.route(scheme,id)
    }
    get('navViews').href=gallery.replace('lens=eye','lens=front')+'kitchen'
    get('allViews').href=gallery+'all'
    get('allViews').textContent=vs+' 案 · 看全部空间 →'
    for(const a of get('viewStrip').querySelectorAll('a')){
      const inside=a.dataset.room==='main'
      a.href=inside?'current.html?scheme='+vs+'&view=plan&lens=front&piece=ward&detail=inside#main':gallery+a.dataset.room
      const src='plates/images/'+(inside?'ward-inside':vs+'-'+a.dataset[vs.toLowerCase()]+'-stand')+'.webp'
      if(a.querySelector('img').getAttribute('src')!==src)a.querySelector('img').src=src
    }
    get('navPlan').href=home.route(scheme)
    get('homeBeams').href='current.html?scheme='+scheme+'&view=plan&dims=1&beams=1#plan'
  }
  const readChoice=()=>spaceLinks(new URLSearchParams(location.search).get('scheme'))
  get('readAs').addEventListener('click',e=>{
    if(!e.target.dataset.kind)return
    viewMode=e.target.dataset.kind==='view'
    readChoice()
  })
  get('homeChoice').addEventListener('click',e=>{
    const button=e.target.closest('button')
    if(!button)return
    const value=button.dataset.scheme, u=new URL(location.href)
    u.searchParams.set('scheme',value)
    history.replaceState(history.state,'',u.href)
    spaceLinks(value)
  })
  readChoice()
  window.addEventListener('pageshow',readChoice)
  window.addEventListener('popstate',readChoice)
  function menu(host,base,options,key) {
    get(host).innerHTML=options.map(([id,name])=>'<a href="#'+base+'/'+id+'"'+(id===key?' aria-current="page"':'')+'>'+name+'</a>').join('')
  }
  function heading(title,link='',label='') {
    return '<div class="heading"><h2>'+title+'</h2>'+(link?'<a class="inline" href="'+link+'">'+label+' ↗</a>':'')+'</div>'
  }
  function line(item,download=false) {
    const {title,path,pdf,label} = item
    const file = download || pdf===path
    const link = p=>/foyer-04\.pdf$/.test(p)?p+'?v=plates':/(?:schemes|toshiba-compare|toshiba-guide)\.pdf$/.test(p)?p+"?v=pear600":/^(?:schemes|desks|topics\/living\/(?:kitchen-16|kitchen-15|foyer-04|fridge-east))\.pdf$/.test(p)?p+'?v=k16b':p
    return '<div class="line"><a href="'+link(file?pdf:path)+'">'+
      (label?'<span class="tag '+(label==='主图采用'?'adopted':'')+'">'+label+'</span>':'')+
      '<span>'+title+'</span><small>'+(file?'PDF ↓':'↗')+'</small></a>'+
      (pdf&&!file?'<a class="pdf" aria-label="'+title+' PDF" href="'+link(pdf)+'">PDF ↓</a>':'')+'</div>'
  }
  function topics(id){
    const group=groups.find(g=>g.id===id)||groups[0]
    menu('topicMenu','topics',groups.map(g=>[g.id,g.name]),group.id)
    const limit=group.id==='kitchen'?4:group.items.length
    get('selection').innerHTML=heading(group.name,plan(group.room),'看'+(rooms[group.room]||'全屋')+'主图')+
      '<p>'+group.description+'</p>'+group.items.slice(0,limit).map(i=>line(i)).join('')+
      (limit<group.items.length?'<details><summary>早期对照 · '+(group.items.length-limit)+' 项</summary>'+group.items.slice(limit).map(i=>line(i)).join('')+'</details>':'')+
      (['main','guest','wash','living'].includes(group.id)?'<a class="more" href="#archive?cat='+({wash:'厨卫',living:'客厅'}[group.id]||rooms[group.id])+'">查看相关轮次 →</a>':'')
  }
  function updates(id) {
    const ids=[...new Set(changes.map(item=>item[0]))]
    const key=ids.includes(id)?id:'all'
    menu('changeMenu','updates',[['all','全部'],...ids.map(k=>[k,rooms[k]||'全屋'])],key)
    get('changeList').innerHTML=changes.filter(([k])=>key==='all'||k===key).map(([k,title,detail,href])=>
      '<a class="change" href="'+(href||plan(k))+'"><span>'+(rooms[k]||'全屋')+'</span><div><b>'+title+'</b><p>'+detail+'</p></div>↗</a>').join('')
  }
  function library(id) {
    const sections=[['files','常用资料'],['video','方案影像'],['rounds','历轮图册'],...groups.filter(g=>g.items.some(i=>i.pdf)).map(g=>[g.id,g.name])]
    const key=sections.some(([k])=>k===id)?id:'files'
    menu('bookMenu','extras',sections,key)
    const books=get('books')
    const title=sections.find(([k])=>k===key)[1]
    const data=groups.find(g=>g.id===key)
    if(key==='files') {
      books.innerHTML=heading('常用资料')+line({title:'原始户型图',path:'assets/original-floor-plan.png'})+
        ['schemes.pdf','views.pdf','topics/living/toshiba-compare.pdf','topics/living/toshiba-guide.pdf','topics/living/kitchen-16.pdf','topics/living/foyer-04.pdf','robe-cart.pdf','shower-desk.pdf','desks.pdf','beam-guide.pdf','topics/living/piano.pdf','topics/living/kitchen-15.pdf','robe65.pdf','topics/living/guide.pdf'].map(pdf=>{
          const item=groups.flatMap(g=>g.items).find(i=>i.pdf===pdf)
          return item?line(item,true):''
        }).join('')+'<p>各专题按空间收录图册。早期图纸保留当时的尺寸。</p>'
    } else if(key==='video') {
      books.innerHTML=heading(title)+'<p>漫游展示早期方案，最新墙线和家具以全屋图为准。</p>'+media.map(([title,path])=>line({title:'▶　'+title+' · MP4',path})).join('')
    } else if(data) {
      books.innerHTML=heading(title,url(key),'对照专题')+data.items.filter(i=>i.pdf).map(i=>line(i,true)).join('')
    } else {
      books.innerHTML=heading(title,'#archive','看全部轮次')+'<p>仅列有 PDF 的轮次，打开后可下载。</p>'+
        rounds.map(i=>line(i,true)).join('')
    }
  }
  const aliases={chair:'topics/living','chair-dining':'topics/living',kitchen:'topics/kitchen',wall:'topics/living',work:'extras',design:'extras',saved:'archive?cat=已收藏'}
  let currentView
  function route(initial=false){
    const hash=location.hash.slice(1)
    const [part,query='']=(aliases[hash]||hash).split('?')
    const [key,id]=part.split('/')
    const row=rows.find(r=>r.id===key)
    const view=['topics','extras','updates'].includes(key)?key:
      row||key==='archive'||key==='search'?'archive':'home'
    currentView=view
    for(const block of document.querySelectorAll('[data-view]')) block.hidden=block.id!==view
    for(const a of document.querySelectorAll('[data-view-link]')){
      if(a.dataset.viewLink===view)a.setAttribute('aria-current','page')
      else a.removeAttribute('aria-current')
    }
    const titles={topics:'设计专题',extras:'图册与影像',archive:'历轮方案',updates:'设计进展'}
    document.title=view==='home'?'居所志 · 全屋设计与方案档案':titles[view]+' · 居所志'
    if(view==='topics')topics(id)
    if(view==='extras')library(id)
    if(view==='updates')updates(id)
    if(view==='archive'){
      const params=new URLSearchParams(query)
      topic=tabs.find(tab=>tab.textContent===params.get('cat'))?.textContent||'全部'
      asc=params.get('order')==='asc'
      input.value=history.state?.archive?.q||''
      readSaved()
      sort()
      render()
    }
    if(row)row.scrollIntoView({block:'center'})
    else if(hash==='work'||hash==='design'||hash==='spaces')get(hash==='spaces'?hash:'work').scrollIntoView()
    else if(!initial||key==='search')window.scrollTo(0,0)
    if(key==='search')input.focus({preventScroll:true})
    showBack()
  }
  function apply() {
    const params=new URLSearchParams()
    // Search words stay in the local history entry, never the shareable URL.
    if(topic!=='全部')params.set('cat',topic)
    if(asc)params.set('order','asc')
    history.replaceState({archive:{q:input.value}},'','#archive'+(params.size?'?'+params:''))
    render()
  }
  function find(){
    if(currentView!=='archive'||topic!=='全部'){
      history.pushState(null,'','#search')
      route()
    }
    get('archive-title').textContent='全站搜索'
    window.scrollTo(0,0)
    input.focus({preventScroll:true})
    input.select()
  }
  document.querySelector('header .logo').addEventListener('click',()=>window.scrollTo(0,0))
  get('find').onclick=e=>{if(!e.metaKey&&!e.ctrlKey){e.preventDefault();find()}}
  document.addEventListener('keydown',event=>{
    if(event.key==='/'&&!event.metaKey&&!event.ctrlKey&&!event.altKey&&event.target!==input){
      event.preventDefault()
      find()
    }
  })
  tabs.forEach(b=>b.onclick=()=>{topic=b.textContent;apply()})
  input.oninput=()=>{
    if(get('archive').getBoundingClientRect().top < -60)get('archive').scrollIntoView()
    apply()
  }
  input.onkeydown=e=>{if(e.key==='Enter'&&!e.isComposing)input.blur()}
  get('sort').onclick=()=>{asc=!asc;sort();apply()}
  get('reset').onclick=()=>{input.value='';topic='全部';asc=false;sort();apply();input.focus()}
  get('back').onclick=()=>window.scrollTo(0,0)
  function showBack(){
    const rect=get('archive').getBoundingClientRect()
    get('back').hidden=currentView!=='archive'||rect.top>-400||rect.bottom<100
  }
  window.addEventListener('scroll',showBack,{passive:true})
  window.addEventListener('hashchange',()=>route())
  window.addEventListener('storage',e=>{if(!e.key||e.key===storageKey){readSaved();render()}})
  window.addEventListener('pageshow',e=>{if(e.persisted){readSaved();render()}showBack()})
  route(true)
})()
