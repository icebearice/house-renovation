// The URL records the view, independently of the project's current design.
function planReader(preview, redraw) {
  const byId = id => document.getElementById(id)
  const options = {alt:preview, legacy:false, thin:false, tub:true, wall:'bath'}
  function restore() {
    const query = new URLSearchParams(location.search)
    window.fixedDiningB=window.diningSizeB(query.get('length'),query.get('depth'))
    const scheme=window.houseSchemes.parse(query.get('scheme'))
    const parking=window.westFit({tvshift:query.get('tvshift')??280,drape:query.get('drape')})
    Object.assign(options, {
      lens:['eye','front','3d'].includes(query.get('lens'))?query.get('lens'):'plan',
      piece:query.get('piece')||'',origin:query.get('origin')||'',
      detail:['inside','use','size','draft','around','local','roof'].includes(query.get('detail'))?query.get('detail'):'',
      mark:/^\d{1,3}(?:\.\d{1,2})?,\d{1,3}(?:\.\d{1,2})?$/.test(query.get('mark'))?query.get('mark'):'',
      reveal:query.get('cabView')==='inside'?'inside':'',
      large:query.get('large')==='1',
      bath:query.get('bath')==='65S'?'65S':'single',
      privacy:['open','away'].includes(query.get('privacy'))?query.get('privacy'):'closed',
      opening:['750','800'].includes(query.get('opening'))?query.get('opening'):'910',
      cabinet:query.get('cabinet')==='460'?'460':'400',
      south:query.get('south')==='350'?350:0,
      tea:query.get('tea')==='side'?'side':'center',
      desks:query.get('desks')==='1',
      ward:query.get('ward')==='step'?'step':'full',
      rest:['leg','park'].includes(query.get('rest'))?query.get('rest'):'use',
      scene:['both','daily','bar','pull','empty'].includes(query.get('scene'))?query.get('scene'):'both',
      scheme,focus:scheme==='compare'&&query.get('focus')==='B'?'B':'A',
      tableFold:query.get('table')==='fold',
      tvshift:parking.shift,drape:parking.curtain,
      sofa:query.get('sofa')==='100'?100:0,
      seat:['south','park','play','rise'].includes(query.get('seat'))?query.get('seat'):scheme==='A'?'south':'park',
      bar:'long',
      cold:scheme!=='A'?'inside':window.coldLine?.(query.get('cold') || 'inside').key,
      dims:['0','1'].includes(query.get('dims')) ? query.get('dims') === '1' : null,
      beams:query.get('beams')==='1', fold:query.get('fold') === '1', route:query.get('route') === '1',
      valetSite:query.get('site') === 'far' ? 'far' : 'near',
      valetOpen:query.get('leaf') === '1',
      entryState:['closed','wardrobe'].includes(query.get('entry')) ? query.get('entry') : 'open'
    })
    homeTrials.normalize(options)
  }
  restore()

  function link(explicit,scheme=options.scheme) {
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
      lens:options.lens!=='plan'&&options.lens,
      piece:options.lens!=='plan'&&options.piece,origin:options.lens!=='plan'&&options.origin,
      detail:options.lens!=='plan'&&options.detail,
      cabView:options.lens==='3d'&&options.reveal==='inside'&&'inside',
      mark:options.lens!=='plan'&&options.mark,large:options.lens!=='plan'&&options.large&&'1',
      bath:options.bath==='65S'?'65S':'',
      privacy:options.bath==='single'&&options.privacy!=='closed'&&options.privacy,
      opening:options.bath==='single'&&options.opening!=='910'&&options.opening,
      cabinet:options.bath==='single'&&options.cabinet==='460'&&'460',
      south:scheme!=='A'&&options.south===350?'350':'',
      tea:options.tea==='side'?'side':'',
      desks:options.desks&&'1',ward:options.desks&&options.ward==='step'&&'step',
      rest:options.desks&&options.rest!=='use'&&options.rest,
      length:window.fixedDiningB.room.extended?'1600':'',
      depth:window.fixedDiningB.depth===600?'':String(window.fixedDiningB.depth),
      scene:options.scene!=='both'?options.scene:'',
      scheme,focus:scheme==='compare' && (options.scheme==='B'||options.focus==='B') && 'B',
      wall:'',table:options.tableFold?'fold':'',sofa:options.sofa||'',
      tvshift:options.tvshift===280?'':String(options.tvshift),
      decor:'',
      drape:options.drape===200?'':String(options.drape),
      sofawidth:'',
      piano:'',seat:scheme===options.scheme&&options.seat!==(scheme==='A'?'south':'park')?options.seat:'',
      cold:scheme==='A'&&options.cold!=='inside'&&options.cold,bar:options.bar!=='long' && options.bar,
      opt:explicit || url.searchParams.get('view')==='plan' ? preview : '',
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
    const name=preview
    byId('viewLabel').textContent='65S 旧图与挂架 ↗'
    byId('viewLabel').href='robe65.html?v=ab02'+(room.id==='change'?'#rail':room.id==='shower'?'#door':'')
    byId('zoomLabel').textContent = zoomCaption()
    byId('zoomTitle').textContent = (options.bath==='single'?'北缸试排':name+' 旧图')+' · 北 ↑'
    byId('fit').textContent = '适应'
    byId('fit').title = '显示完整选区'
    if (!room.wet && !['all','wash','guest'].includes(room.id)) {
      byId('readout').textContent = room.note || room.trial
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
  let zoomScheme
  const zoomCaption = () => (options.scheme==='compare' && !window.houseSchemes.differences[options.room]?'两案共用':'方案 '+(big.open?zoomScheme:options.scheme))+' · '+byId('areaName').textContent
  const zoomPlan = () => window.planAtlas.svg({...options,scheme:zoomScheme,paired:options.scheme==='compare'}, true)
  function enlarge(scheme) {
    zoomScheme=scheme
    byId('bigFeature').hidden=true
    zoom.innerHTML = zoomPlan()
    big.showModal()
    byId('zoomLabel').textContent=zoomCaption()
    resize(1, true)
  }
  byId('enlarge').onclick = () => enlarge(options.scheme)
  byId('fit').onclick = () => resize(1)
  byId('smaller').onclick = () => resize(factor / 1.4)
  byId('larger').onclick = () => resize(factor * 1.4)
  byId('close').onclick = () => big.close()
  window.addEventListener('resize', () => { if (big.open) resize(factor) })
  for (const dialog of [big]) {
    dialog.onclick = e => {
      if (e.target !== dialog) return
      const {top, bottom, left, right} = dialog.getBoundingClientRect()
      if (e.clientX < left || e.clientX > right || e.clientY < top || e.clientY > bottom) dialog.close()
    }
  }
  function refreshZoom(){
    const width=zoom.querySelector('svg').style.width, x=zoom.scrollLeft, y=zoom.scrollTop
    zoom.innerHTML=zoomPlan()
    zoom.querySelector('svg').style.width=width
    zoom.scrollTo(x,y)
  }
  return {options, update, restore, refreshZoom, link, enlarge}
}
