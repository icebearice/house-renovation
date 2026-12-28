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
    ['卫浴到家政 · 过道净宽','current.html?v=sf65&view=plan&dims=1#utility','过道 家政 洄游 帘堆 净宽 独厕 转角'],
    ['全屋梁位与过道图册','beam-guide.pdf?v=beam02','横梁 梁底 梁位 家政 过道 PDF'],
    ['当前保留 · 南缸北淋','robe65.html?v=sf65#rail','第65轮补充 65S 当前 厨卫 卫浴 生活柜 独立屏风 410 372 更衣 挂架 挂袍 浴袍 底座 450 500'],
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
    const match = raw.match(/^(?:第|r)?\s*([0-9]{1,2}|[一二三四五六七八九十]+)\s*轮?$/)
    const code = raw.replace(/\s/g,'').toUpperCase()
    const scheme = schemes.get(code)
    const number = scheme?.round || match && (roundNumbers.get(match[1]) || Number(match[1]))
    const terms = raw.split(/\s+/)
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
      a.href = 'current.html?v=sf65&opt='+encodeURIComponent(scheme.id)+'#plan'
      a.textContent = '在全屋图中查看 '+code+' ↗'
      links.append(a)
    }
    if (raw && !number && topic !== '已收藏') {
      for (const [title,url,keywords] of destinations) {
        if (topic !== '全部' && !keywords.includes(topic)) continue
        if (!matches(normalize(title+' '+keywords))) continue
        const a = document.createElement('a')
        a.href = url
        a.textContent = title+' ↗'
        links.append(a)
      }
    }
    const n = links.childElementCount
    links.hidden = !n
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
  // Keep the search in this browser's history entry, not in a public URL.
  function apply() {
    render()
    history.replaceState({...history.state, archive:{topic,asc,q:input.value}},'')
  }
  function reset() {
    input.value = ''
    topic = '全部'
    asc = false
    sort()
    apply()
  }
  function revealAnchor() {
    const row = rows.find(r => '#'+r.id === location.hash)
    if (!row || !row.hidden) return
    reset()
    row.scrollIntoView()
  }
  function restore() {
    const state = history.state?.archive
    if (state) {
      topic = tabs.some(b => b.textContent === state.topic) ? state.topic : '全部'
      asc = !!state.asc
      input.value = state.q || ''
      sort()
    }
    readSaved()
    render()
    revealAnchor()
  }
  function find() {
    get('archive').scrollIntoView()
    input.focus({preventScroll:true})
    input.select()
  }
  get('find').onclick = event => { event.preventDefault(); find() }
  document.addEventListener('keydown',event => {
    if (event.key === '/' && !event.metaKey && !event.ctrlKey && !event.altKey && event.target !== input) {
      event.preventDefault()
      find()
    }
  })
  tabs.forEach(b => b.onclick = () => { topic = b.textContent; apply() })
  input.oninput = () => {
    if (get('archive').getBoundingClientRect().top < -60) get('archive').scrollIntoView()
    apply()
  }
  input.onkeydown = event => { if (event.key === 'Enter' && !event.isComposing) input.blur() }
  get('sort').onclick = () => { asc = !asc; sort(); apply() }
  get('reset').onclick = reset
  get('back').onclick = () => get('archive').scrollIntoView()
  function showBack() {
    const rect = get('archive').getBoundingClientRect()
    get('back').hidden = rect.top > -400 || rect.bottom < 100
  }
  window.addEventListener('scroll',showBack,{passive:true})
  window.addEventListener('hashchange',revealAnchor)
  window.addEventListener('storage',e => { if (!e.key || e.key === storageKey) {readSaved();render()} })
  window.addEventListener('pageshow',e => { if (e.persisted) restore(); showBack() })
  restore()
})()
