// The URL records the view, independently of the project's current design.
function planReader(preview, redraw) {
  const byId = id => document.getElementById(id)
  const picker = byId('choices')
  const options = {}
  const variants = new Map()
  const baseline = {full:'A0', thin:'A1', dry:'E1'}
  for (const group of picker.querySelectorAll('.switch')) {
    const heading = document.createElement('h3')
    heading.textContent = group.getAttribute('aria-label').replace(/轮/, '轮 · ')
    group.before(heading)
    for (const button of group.querySelectorAll('button')) {
      const id = button.dataset.alt || button.dataset.legacy || baseline[button.id]
      const round = heading.textContent.match(/\d+/)[0]
      variants.set(id, {button, round})
      button.onclick = () => select(id)
    }
  }

  const currentId = () => options.alt || (options.legacy ? (options.tub ? '56T' : '56D')
    : options.thin ? 'A1' : options.tub ? 'A0' : 'E1')

  function change(id) {
    const {button} = variants.get(id)
    Object.assign(options, {
      alt:button.dataset.alt || '', legacy:!!button.dataset.legacy,
      thin:id === 'A1', tub:id !== 'E1' && id !== '56D'
    })
  }

  function restore() {
    const query = new URLSearchParams(location.search)
    const id = query.get('opt')
    change(variants.has(id) ? id : preview)
    const parking=window.westFit({tvshift:query.get('tvshift')??280,decor:query.get('decor'),drape:query.get('drape')})
    Object.assign(options, {
      wall:['200','dining'].includes(query.get('wall'))?query.get('wall'):'bath',
      tvshift:parking.shift,decor:parking.decor,drape:parking.curtain,
      sofawidth:window.sofaFit({sofawidth:query.get('sofawidth')}).width,
      sofa:query.get('sofa')==='100'?100:0,
      piano:['0','100','150'].includes(query.get('piano'))?Number(query.get('piano')):0,
      seat:['park','play','rise'].includes(query.get('seat'))?query.get('seat'):'south',
      bar:'long',
      cold:window.coldLine?.(query.get('cold') || 'inside').key,
      dims:['0','1'].includes(query.get('dims')) ? query.get('dims') === '1' : null,
      beams:query.get('beams')==='1', fold:query.get('fold') === '1', route:query.get('route') === '1',
      valetSite:query.get('site') === 'far' ? 'far' : 'near',
      valetOpen:query.get('leaf') === '1',
      entryState:['closed','wardrobe'].includes(query.get('entry')) ? query.get('entry') : 'open'
    })
  }
  restore()

  function select(id) {
    change(id)
    if (picker.open) picker.close()
    redraw()
  }
  const quick = document.querySelectorAll('[data-quick]')
  quick.forEach(b => b.onclick = () => select(b.dataset.quick))
  byId('pick').onclick = () => {
    picker.showModal()
    const {button} = variants.get(currentId())
    button.focus({preventScroll:true})
    button.scrollIntoView({block:'center'})
  }
  byId('dismiss').onclick = () => picker.close()

  function link(explicit) {
    const url = new URL(location.href)
    if (explicit) {
      // Copy only view parameters, without tracking strings from an incoming link.
      const version = url.searchParams.get('v')
      url.search = ''
      if (version) url.searchParams.set('v', version)
      url.searchParams.set('view','plan')
      url.hash = options.room === 'all' ? 'plan' : options.room
    }
    const main = options.room === 'main'
    const values = {
      wall:options.wall==='bath'?'':options.wall,sofa:options.sofa||'',
      tvshift:options.tvshift===280?'':String(options.tvshift),
      decor:options.decor===(options.tvshift>=262?'floor':'none')?'':options.decor,
      drape:options.drape===200?'':String(options.drape),
      sofawidth:options.sofawidth===2400?'':String(options.sofawidth),
      piano:options.piano!==0?String(options.piano):'',seat:options.seat!=='south'?options.seat:'',
      cold:options.cold,bar:options.bar!=='long' && options.bar,
      opt:explicit || url.searchParams.get('view') === 'plan' || currentId() !== preview ? currentId() : '',
      dims:options.dims == null ? (explicit ? String(Number(options.room !== 'all')) : '') : String(Number(options.dims)),
      beams:options.beams && '1', fold:options.fold && '1', route:options.route && '1',
      site:main && options.valetSite === 'far' && 'far', leaf:main && options.valetOpen && '1',
      entry:main && options.entryState !== 'open' && options.entryState
    }
    for (const [key, value] of Object.entries(values)) {
      if (value) url.searchParams.set(key, value)
      else url.searchParams.delete(key)
    }
    return url.href
  }

  const copy = byId('copyView')
  const manual = byId('shareUrl')
  let reset
  copy.setAttribute('aria-live','polite')
  copy.onclick = async () => {
    const href = link(true)
    try {
      await navigator.clipboard.writeText(href)
      copy.textContent = '已复制 ✓'
      clearTimeout(reset)
      reset = setTimeout(() => copy.textContent = '复制此图链接', 2200)
    } catch {
      manual.value = href
      manual.hidden = false
      manual.select()
      copy.textContent = '请手动复制'
    }
  }

  function update(room) {
    const id = currentId()
    const {round, button} = variants.get(id)
    const code = button.dataset.legacy ? button.firstChild.textContent : id
    const name = button.dataset.alt && round !== '58' ? id : round+' '+code
    quick.forEach(b => b.setAttribute('aria-pressed', b.dataset.quick === id))
    for (const [variant, item] of variants) item.button.setAttribute('aria-pressed', variant === id)
    byId('pick').classList.toggle('other', ![...quick].some(b => b.dataset.quick === id))
    byId('caseName').textContent = byId('caseName').textContent.replace(/^[^·]+·/, name+' ·')
    byId('viewLabel').textContent = '第 '+round+' 轮详图 ↗'
    byId('viewLabel').href = 'round'+round+'.html'
    if (id==='65S') {
      byId('viewLabel').textContent='南缸与挂架详图 ↗'
      byId('viewLabel').href='robe65.html?v=rack65'+(room.id==='change'?'#rail':room.id==='shower'?'#door':'')
    }
    byId('zoomLabel').textContent = room.name
    byId('zoomTitle').textContent = name+' · 北 ↑'
    byId('fit').textContent = '适应'
    byId('fit').title = '显示完整选区'
    if (!room.wet && !['all','wash','guest'].includes(room.id)) {
      byId('readout').textContent = room.note || room.trial
    }
    if (round !== variants.get(preview).round && (room.wet || ['all','wash','guest'].includes(room.id))) {
      byId('readout').append(' 本图为历史对照，设计进展按最新一轮说明。')
    }
    const next = link(false)
    if (next !== location.href && location.protocol !== 'file:') history.replaceState(history.state,'',next)
    manual.hidden = true
    copy.textContent = '复制此图链接'
  }

  const big = byId('big')
  const zoom = byId('zoom')
  let factor
  function resize(value, centerRoom = false) {
    const svg = zoom.querySelector('svg')
    const x = (zoom.scrollLeft + zoom.clientWidth / 2) / svg.clientWidth
    const y = (zoom.scrollTop + zoom.clientHeight / 2) / svg.clientHeight
    const view = svg.viewBox.baseVal
    const ratio = view.width / view.height
    const height = parseFloat(getComputedStyle(zoom).maxHeight)
    const fit = Math.min(zoom.clientWidth, height * ratio)
    factor = Math.min(5, Math.max(1, value))
    svg.style.width = Math.round(fit * factor) + 'px'
    byId('smaller').disabled = factor === 1
    byId('larger').disabled = factor === 5
    if (centerRoom || factor === 1) {
      zoom.scrollTo((svg.clientWidth - zoom.clientWidth)/2, 0)
    } else {
      zoom.scrollTo(x * svg.clientWidth - zoom.clientWidth/2, y * svg.clientHeight - zoom.clientHeight/2)
    }
  }
  byId('enlarge').onclick = () => {
    byId('bigFeature').hidden=true
    zoom.innerHTML = window.planAtlas.svg(options, true)
    big.showModal()
    resize(1, true)
  }
  byId('fit').onclick = () => resize(1)
  byId('smaller').onclick = () => resize(factor / 1.4)
  byId('larger').onclick = () => resize(factor * 1.4)
  byId('close').onclick = () => big.close()
  window.addEventListener('resize', () => { if (big.open) resize(factor) })
  for (const dialog of [big, picker]) {
    dialog.onclick = e => {
      if (e.target !== dialog) return
      const {top, bottom, left, right} = dialog.getBoundingClientRect()
      if (e.clientX < left || e.clientX > right || e.clientY < top || e.clientY > bottom) dialog.close()
    }
  }
  function refreshZoom(){
    const width=zoom.querySelector('svg').style.width, x=zoom.scrollLeft, y=zoom.scrollTop
    zoom.innerHTML=window.planAtlas.svg(options, true)
    zoom.querySelector('svg').style.width=width
    zoom.scrollTo(x,y)
  }
  return {options, update, restore, refreshZoom}
}
