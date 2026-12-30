// Keep room navigation, drawing controls and history in one reader.
function schemeView(reader,rooms,choose) {
  const get=id=>document.getElementById(id)
  const {options:plans,studyFor,figures}=window.houseSchemes
  const state=reader.options
  const bar=get('switchPlan'), picker=get('roomPick'), pair=get('pair')
  picker.innerHTML=rooms.map(r=>'<option value="'+r.id+'">'+r.name+'</option>').join('')
  picker.onchange=()=>{location.hash=picker.value}
  bar.addEventListener('click',e=>{
    const link=e.target.closest('a[data-scheme]')
    if(!link||e.button!==0||e.ctrlKey||e.metaKey||e.shiftKey||e.altKey)return
    e.preventDefault()
    if(link.dataset.scheme===state.scheme)return
    history.pushState(null,'',link.href)
    reader.restore()
    choose()
    if(document.querySelector('.layout').getBoundingClientRect().top<0)get('schemeBar').scrollIntoView()
  })
  function focus(){
    pair.dataset.focus=state.focus
    for(const tab of pair.querySelectorAll('[data-focus]'))tab.setAttribute('aria-pressed',tab.dataset.focus===state.focus)
  }
  pair.addEventListener('click',e=>{
    const button=e.target.closest('button')
    if(!button)return
    if(button.dataset.enlarge)reader.enlarge(button.dataset.enlarge)
    if(button.dataset.focus){
      state.focus=button.dataset.focus
      focus()
      get('pairFeature').hidden=true
      reader.update(rooms.find(r=>r.id===state.room))
      document.dispatchEvent(new CustomEvent('house-view'))
      get('viewLabel').href='schemes.pdf?v=extend16'
      get('viewLabel').textContent='下载全屋图册 ↓'
    }
  })
  function compare(room,readingList){
    const d=studyFor(room.id,state), shared=!d
    pair.classList.toggle('oneDrawing',shared)
    get('pairFocus').hidden=shared
    get('pairFeature').hidden=true
    focus()
    get('pairMaps').innerHTML=(shared?['A']:['A','B']).map(scheme=>{
      const options={...state,scheme,paired:true}
      const caption=shared?'两案共用 · '+room.name:scheme+'　'+plans[scheme].name
      return '<figure data-drawing="'+scheme+'"><figcaption><b>'+caption+'</b>'+
        '<button data-enlarge="'+scheme+'" aria-label="放大'+caption+'">放大 ⤢</button></figcaption>'+
        window.planAtlas.svg(options,false)+(shared?'':'<p>'+d[scheme]+'</p>')+'</figure>'
    }).join('')
    const rows=figures(room.id,state)
    const comparison=shared?
      '<p>两案共用这一张'+room.name+'图。当前布局与尺寸同步，切到任一方案可继续查看分项。</p>'+
      '<p>'+room.trial+'</p><p><b>待核对　</b>'+room.next+'</p>':
      '<p>'+d.note+'</p><table><caption>'+room.name+'对照 · 尺寸单位 mm</caption>'+
      '<thead><tr><th scope="col">比较项</th><th scope="col">方案 A</th><th scope="col">方案 B</th></tr></thead>'+
      '<tbody>'+rows.map(([label,a,b])=>'<tr><th scope="row">'+label+'</th><td>'+a+'</td><td>'+b+'</td></tr>').join('')+'</tbody></table>'
    get('story').innerHTML='<div class="comparisonStory"><div><span class="stamp">'+room.name+'　/　'+(shared?'两案共用':'同尺对照')+'</span>'+
      '<h2>'+(d?.title||room.title)+'</h2><p>'+(d?d.next:'保留已讨论的布局和待核项目。')+'</p></div><div>'+comparison+'</div></div>'+readingList(room)
    get('mapHint').textContent=room.id==='all'?'点图中房间，同步查看两案':shared?'共用一张图':'两图同一范围、同一比例'
    get('viewLabel').href='schemes.pdf?v=extend16'
    get('viewLabel').textContent='下载全屋图册 ↓'
  }
  function display(room,readingList){
    const {scheme}=state, comparing=scheme==='compare'
    const info=plans[scheme], d=studyFor(room.id,state)
    document.body.dataset.scheme=scheme
    get('revision').textContent=(comparing?'全屋 A / B':info.status+'　/　'+info.source)+'　·　'+(state.bath==='single'?'北缸单淋 · 单幅帘':'65S 旧图')
    document.querySelector('.title h1').textContent=comparing?'全屋方案对照':'全屋 '+scheme+'　'+info.name
    get('roomPick').value=room.id
    for(const link of bar.querySelectorAll('a')){
      const key=link.dataset.scheme
      link.href=reader.link(false,key)
      if(key===scheme)link.setAttribute('aria-current','page')
      else link.removeAttribute('aria-current')
    }
    pair.hidden=!comparing
    get('compareLink').hidden=comparing||!d
    get('compareLink').textContent=d&&!comparing?d[scheme]:''
    if(comparing){
      compare(homeTrials.adjust(room,state),readingList)
    }else{
      get('pairMaps').replaceChildren()
      if(scheme==='B'){
        if(room.id==='dining'){
          const piano=window.pianoFit(state),f=window.fixedDiningB.use(state.scene)
          const side=f.benchGap(piano.left,piano.north)
          get('pianoResult').textContent='桌沿到琴角 '+piano.toBody+' · '+piano.name+'，桌沿到凳角'+piano.clearance+' mm'
          const benchHint={south:piano.lane?'浅绿带宽 600。琴凳向南收、柜门关闭、脚托收好，椅背距冰箱 '+f.fridgeBack+'、距钢琴 '+f.pianoBack+'，开门时暂停通行。':'该组合未验证 600 宽的通道，请先收好脚托并检查沙发和椅位。',park:'图中量的是家具间距。请同时检查踏板、琴腿和人走过的空间。',play:'弹奏还需留出身体和手肘的位置。',rise:'四人就座时退 150 仅余 8。先收东侧餐椅再起身。'}
          get('pianoNote').textContent='东南椅到琴凳最近约 '+side+'。'+benchHint[piano.state]
          get('viewLabel').href=window.houseSchemes.diningStudy(state)
          get('viewLabel').textContent='推入空椅与冰箱扫区 ↗'
        }
        if(room.id==='balcony'){
          get('viewLabel').href=window.houseSchemes.sources.balcony
          get('viewLabel').textContent='B · 琴与沙发间距 ↗'
        }
        get('tableInfo').textContent='伸缩桌 '+window.fixedDiningB.room.length+' × 800 · 南沿固定'
      }else if(state.cold!=='inside'&&['all','entry','dining','kitchen','living','hall'].includes(room.id)){
        get('compareLink').textContent='正在试摆 A 的门外冰箱，餐边柜长 '+state.cold+'。切换到同尺对照可回看 A 原图。'
      }
    }
    if(room.id==='entry'&&!comparing){
      get('viewLabel').href=window.houseSchemes.sources.entry+'&scheme='+scheme
      get('viewLabel').textContent='玄关柜立面与鞋宽试排 ↗'
    }
    homeTrials.controls(state)
    document.dispatchEvent(new CustomEvent('house-view',{detail:{scheme}}))
  }
  return {display}
}
