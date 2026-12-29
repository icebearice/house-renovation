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
      get('viewLabel').href='schemes.pdf?v=fixed01'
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
    get('viewLabel').href='schemes.pdf?v=fixed01'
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
          const piano=window.pianoFit(state),se=window.fixedDiningB.room.seats[3]
          const side=piano.left-se[2]
          get('pianoResult').textContent='桌沿到琴身 '+piano.toBody+' · '+piano.name+'，桌沿到凳角'+piano.clearance+' mm'
          const benchHint={south:piano.lane?'绿色按 600 宽试走。琴凳向南错开 400，柜门关闭，沙发贴墙。转弯最紧处两边各约 10，需实摆。':'该组合未验证 600 宽的通道，请先收好脚托并检查沙发和椅位。',park:'居中收凳时，桌边到凳角不足 600。向南错开 400 再试走。',play:'弹奏位置到桌沿仅余 34，已经没有人从这里穿过的空间。',rise:'红色是凳角与桌面的重叠。居中弹奏位沿水平方向只够再退约 38，试退 150 会碰桌，起身动作待试。'}
          get('pianoNote').textContent='东南椅到琴凳侧面 '+side+'。'+benchHint[piano.state]
          get('viewLabel').href=window.houseSchemes.diningStudy(state)
          get('viewLabel').textContent='固定四席与冰箱扫区 ↗'
        }
        if(room.id==='balcony'){
          get('viewLabel').href=window.houseSchemes.sources.balcony
          get('viewLabel').textContent='B · 琴与沙发间距 ↗'
        }
        get('tableInfo').textContent='固定四席 · 桌心（6000，2600）'
      }else if(state.cold!=='inside'&&['all','entry','dining','kitchen','living','hall'].includes(room.id)){
        get('compareLink').textContent='正在试摆 A 的门外冰箱，餐边柜长 '+state.cold+'。切换到同尺对照可回看 A 原图。'
      }
    }
    homeTrials.controls(state)
    document.dispatchEvent(new CustomEvent('house-view',{detail:{scheme}}))
  }
  return {display}
}
