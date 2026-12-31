import {catalog,names,views} from './catalog.js?v=room42'
import {image,modes,segments} from './image.js?v=room42'
import {bindPlan,near,nick} from './targets.js?v=room42'
import {spot,family} from './stations.js?v=room42'
const $=id=>document.getElementById(id)
const buttons=(key,items,on)=>items.map(([value,title])=>'<button data-'+key+'="'+value+'" aria-pressed="'+(value===on)+'">'+title+'</button>').join('')
const paired={cookA:'cook',cook:'cookA',prepA:'island',island:'prepA',stools:'prepA',coffee:'sideA',sideA:'coffee',table:'round',round:'table',tower:'cook'}
const normalMode={eye:'站立视角',front:'正立面','3d':'室内环看'}
function chooseShot(items,id){
 const exact=items.find(v=>v.id===id)
 const match=items.find(v=>v.id===paired[id]||family(v)===id.replace(/[AB]$/,''))
 return exact||match||items[0]
}
function png(v,s){return '<span class="plate"><img draggable="false" alt="'+v.title+' · 室内视角" src="plates/images/'+s+'-'+v.id+'-stand.webp"></span>'}
const roomTitle=k=>names[k]||'全屋'
const baseId=(r,items)=>r==='all'?'entry':items[0]?.id
function currentState(v,o){
 const meal=window.fixedDiningB
 if(['arrival','barSeat','barBack','table','stools','island','coffee'].includes(v.id)){
  const f=meal.use(o.scene)
  return f.label+' · 桌长 '+meal.room.length+' · 机深 '+meal.depth+' · 东侧通道 '+(7470-f.seats[2][2])+' mm'
 }
 if(v.id==='round')return o.tableFold?'两翼折下 · 900 × 1200':'两翼展开 · 直径 1200'
 if(v.id==='fold'||v.id==='closet')return (o.fold?'床已收起 · 占深 450':'床已放下 · 占深 1850')+(o.desks?' · 整桌试排':'')
 if(['robe','hall','bath'].includes(v.id)){
  const p=homeTrials.entry(o)
  return (p.closed?'合帘':p.parked?'开帘':'开帘移车')+' · 门前 '+p.front+' · 柜深 '+p.depth+' mm'
 }
 if(family(v)==='east')return pianoFit(o).name+(o.scheme==='B'?' · 茶几'+(teaFit(o)[1]>6000?'左前方':'居中'):'')
 if(family(v)==='tv')return '电视车 '+(westFit(o).shift===0?'原位':(westFit(o).shift>0?'北移 ':'南移 ')+Math.abs(westFit(o).shift))+' · 到帘 '+westFit(o).spare+' mm'
 return ''
}
function shortcuts(v,o){
 const ctrl=(name,group,val)=>buttons('try',group.map(([x,k])=>[name+'-'+x,k]),name+'-'+val)
 if(family(v)==='tv'&&o.scheme==='B')return ctrl('south',[[0,'电视原位'],[350,'撤摆件 · 南移 350']],o.south||0)
 if(['table','stools','island','coffee','arrival','barSeat','barBack'].includes(v.id))
  return ctrl('scene',[['empty','收椅'],['daily','四人吃饭'],['bar','坐吧台'],['both','同时坐']],o.scene)
 if(v.id==='fold'||v.id==='closet')return ctrl('fold',[[0,'放床'],[1,'收床']],+o.fold)
 if(v.id==='round')return ctrl('tableFold',[[0,'展开'],[1,'收窄']],+o.tableFold)
 if(['hall','robe','bath'].includes(v.id))return ctrl('privacy',[['open','开帘'],['closed','合帘'],['away','移车']],o.privacy)
 if(family(v)==='east')return ctrl('seat',[['park','收琴凳'],['play','弹奏']],o.seat)+(o.scheme==='B'&&!(o.desks&&!o.fold)?ctrl('tea',[['center','茶几居中'],['side','左前方']],o.tea):'')
 return ''
}
export function install(reader,choose,draw,showPlan){
 const opt=reader.options,stage=$('photoStage'),frame=$('lensFrame'),modal=$('lensFull'),plan=$('plan')
 const fullscreen=()=>modal.open
 let v,list,scheme,room,last='',version=0,viewer=null,saved,selection='',pick=false
 let marking=false,scale=1,x=0,y=0,start
 const pointers=new Map()
 const hint=t=>$('shotHint').textContent=t
 const active=()=>({...opt,scheme,seat:opt.scheme==='compare'&&scheme==='B'&&opt.seat==='south'?'park':opt.seat})
 const option=()=>opt.scheme==='compare'?opt.focus:opt.scheme
 const clean=()=>{opt.mark='';marking=false;selection='';opt.reveal='';opt.detail=''}
 const stop=()=>{version++;viewer?.dispose();viewer=null;pointers.clear();start=null}
 function sync(){
  for(const a of $('switchPlan').querySelectorAll('a[data-scheme]'))a.href=reader.link(false,a.dataset.scheme)
  const url=reader.link(false)
  if(url!==location.href&&location.protocol!=='file:')history.replaceState(history.state,'',url)
  document.dispatchEvent(new CustomEvent('room-url'))
 }
 function fullscreenState(yes){
  $('expandShot').textContent=yes?'退出全屏':'全屏 ⤢'
  if(yes===fullscreen())return
  if(yes){modal.append(frame);modal.showModal();$('expandShot').focus({preventScroll:true})}
  else{modal.close();$('inRoom').prepend(frame)}
 }
 function large(yes){opt.large=yes;fullscreenState(yes);neighbors();sync();reset()}
 modal.oncancel=e=>{e.preventDefault();large(false)}
 $('expandShot').onclick=()=>large(!fullscreen())
 function goPlan(){
  const pos=saved
  saved=null;opt.lens='plan';opt.piece='';opt.origin='';clean();opt.large=false
  refresh()
  if(pos&&pos.room===opt.room){
   window.scrollTo(0,pos.y)
   if(pos.zoom&&pos.scheme===opt.scheme){
    reader.enlarge(pos.zoom)
    const svg=$('zoom').querySelector('svg')
    if(pos.width)svg.style.width=pos.width
    $('zoom').scrollTo(pos.x,pos.top)
   }
  }else showPlan()
 }
 function remember(){
  if(opt.lens==='plan'){
   const zoom=$('big').open
   saved={room:opt.room,scheme:opt.scheme,y:scrollY,zoom:zoom&&scheme,x:$('zoom').scrollLeft,top:$('zoom').scrollTop,width:$('zoom').querySelector('svg')?.style.width}
   if(zoom)$('big').close()
  }
 }
 function setLens(k){
  if(k==='plan')return goPlan()
  if(opt.lens===k&&!opt.detail)return
  opt.reveal=''
  remember();opt.lens=k;opt.detail='';opt.mark=''
  refresh()
 }
 $('lenses').onclick=e=>{if(e.target.dataset.lens)setLens(e.target.dataset.lens)}
 $('exitLens').onclick=goPlan
 $('overview').addEventListener('click',e=>{
  if(opt.lens!=='3d'||e.ctrlKey||e.metaKey||e.shiftKey||e.altKey)return
  e.preventDefault();e.stopPropagation()
  clean();opt.origin='all';opt.detail='roof'
  const u=new URL(reader.link(false));u.hash='all';history.pushState(null,'',u);choose(true)
 })
 function pickView(id,side,label=''){
  const was=opt.lens==='plan'
  if(was){scheme=side;remember()}
  if(opt.scheme==='compare'&&side!==opt.focus)$('pairFocus').querySelector('[data-focus="'+side+'"]')?.click()
  clean()
  opt.piece=id;opt.origin=opt.room
  if(was)opt.lens='eye'
  selection=label
  refresh()
  if(!fullscreen()&&(was||plan.getBoundingClientRect().top<0))showPlan()
 }
 function hit(e){
  const part=e.target.closest('[data-piece]')
  if(!part||e.type==='keydown'&&![' ','Enter'].includes(e.key))return
  if(e.type==='keydown')e.preventDefault()
  pickView(part.dataset.piece,part.dataset.option,part.getAttribute('aria-label'))
 }
 for(const host of [$('map'),$('pairMaps'),$('zoom')]){
  host.addEventListener('click',hit)
  host.addEventListener('keydown',hit)
 }
 function maps(){
  plan.toggleAttribute('data-picking',pick&&['all','wash'].includes(opt.room))
  for(const id of ['map','pairMaps','zoom'])bindPlan($(id),opt,pick)
 }
 new MutationObserver(()=>bindPlan($('zoom'),opt,pick)).observe($('zoom'),{childList:true})
 $('pickToggle').onclick=()=>{pick=!pick;refresh()}
 function neighbors(){
  const text='<span>去往</span>'+near[opt.room].map(to=>'<a href="#'+to+'">'+roomTitle(to)+' ↗</a>').join('')
  $('walkTo').innerHTML=text
  $('quickRooms').innerHTML=fullscreen()?text:''
 }
 for(const node of [$('walkTo'),$('quickRooms'),$('locateMap')]){
  node.addEventListener('click',e=>{
   const a=e.target.closest('a')
   if(!a)return
   const r=a.getAttribute('href').slice(1)
   if(!near[r])return
   e.preventDefault();jump(r)
  })
 }
 function jump(r,id){
  clean();opt.origin=r;opt.piece=id||''
  const u=new URL(reader.link(false));u.hash=r
  history.pushState(null,'',u)
  choose(!fullscreen())
 }
 function directory(){
  const rows=views('all',scheme)
  $('stationGrid').innerHTML=rows.map(t=>'<button data-go="'+t.id+'" aria-pressed="'+(v.id===t.id)+'"><img src="plates/images/'+scheme+'-'+t.id+'-stand.webp" loading="lazy" width="240" height="150" alt=""><span>'+names[t.room]+' · '+nick[t.id]+'</span></button>').join('')
 }
 $('shotDirectory').ontoggle=()=>{if($('shotDirectory').open)directory()}
 $('stationGrid').onclick=e=>{
  const id=e.target.closest('button')?.dataset.go
  const t=views('all',scheme).find(s=>s.id===id)
  if(t){$('shotDirectory').open=false;jump(t.room,t.id)}
 }
 $('roomLocator').ontoggle=()=>{if($('roomLocator').open)locator()}
 function locator(){
  const a=active()
  $('locateMap').innerHTML=window.planAtlas.svg({...a,room:'all',dims:false,beams:false,drawingId:'Locator'},false)
  const svg=$('locateMap').querySelector('svg')
  const [,,,X,Y,tx,ty]=spot(v,a),angle=Math.atan2(ty-Y,tx-X)*180/Math.PI
  svg.insertAdjacentHTML('beforeend','<g aria-hidden="true" pointer-events="none" transform="translate('+X+' '+Y+') rotate('+angle+')"><path d="M0 0L900 -480V480Z" fill="#b43d13" opacity=".24"/><circle r="107" fill="#b43d13" stroke="white" stroke-width="37"/><path d="M180 -124L404 0 180 124Z" fill="#b43d13"/></g>')
 }
 function refresh(){
  const changed=room!==opt.room,switched=scheme!==option()
  if(changed){pick=false;saved=null}
  if((changed||switched)&&room){selection='';opt.reveal=''}
  room=opt.room;scheme=option()
  const on=opt.lens!=='plan'
  if(on&&opt.origin&&opt.origin!==room){clean();opt.piece='';opt.origin=room}
  if(on&&!opt.origin)opt.origin=room
  $('overview').textContent=on?(opt.lens==='3d'?'全屋鸟瞰':'全部视角'):'返回全屋'
  plan.toggleAttribute('data-viewing',on)
  $('inRoom').hidden=!on
  fullscreenState(on&&opt.large)
  neighbors()
  for(const b of $('lenses').children)b.setAttribute('aria-pressed',b.dataset.lens===opt.lens)
  const whole=['all','wash'].includes(room)
  $('pickToggle').hidden=!whole
  $('pickToggle').textContent=pick?'点房间':'点家具'
  $('pickToggle').setAttribute('aria-pressed',String(pick))
  $('pickHelp').textContent=whole?(pick?'点柜体或家具看细节，再点「点房间」恢复分区。':'点平面进房间，也可切到点家具。'):'点图上的家具看站立视角、立面和柜内。'
  maps()
  if(!on){
   stop();last='';stage.replaceChildren()
   opt.piece='';opt.origin='';opt.large=false
   sync();return
  }
  const local=views(room,scheme)
  const other=views('all',scheme).find(t=>opt.piece===t.id)
  list=local.slice()
  if(other&&!list.includes(other))list.push(other)
  v=chooseShot(list,opt.piece||baseId(room,local));opt.piece=v.id
  if((switched||changed)&&last&&last.split('/')[0]!==v.id)opt.mark=''
  if(opt.lens==='3d'){
   if(!['roof','local','around'].includes(opt.detail))opt.detail=''
   if(!v.inside||opt.detail==='roof')opt.reveal=''
   opt.mark=''
  }else if(!modes(v).includes(opt.detail)&&opt.detail!=='draft')opt.detail=''
  const three=opt.lens==='3d',o=active(),stand=opt.lens==='eye'&&!opt.detail
  const state=opt.detail||opt.lens
  const main=room==='all'?views(v.room,scheme):list
  $('browseShots').hidden=room!=='all'
  if(room==='all'){
   $('stationPick').innerHTML=list.map(t=>'<option value="'+t.id+'">'+names[t.room]+' · '+nick[t.id]+'</option>').join('')
   $('stationPick').value=v.id
  }
  $('shots').innerHTML=room!=='all'&&main.length>1?buttons('shot',main.map(r=>[r.id,nick[r.id]]),v.id):''
  $('shotTitle').textContent=(opt.scheme==='compare'?scheme+' · ':'')+(room==='all'?names[v.room]+' · ':'')+v.title
  $('lensFocus').hidden=opt.scheme!=='compare'
  $('lensFocus').innerHTML=buttons('show',[['A','A 案'],['B','B 案']],scheme)
  $('shotModes').innerHTML=three?buttons('detail',[['around','室内环看'],['roof','全屋鸟瞰'],['local','局部旋转']],opt.detail||'around'):
    buttons('detail',[[opt.lens,opt.lens==='eye'&&v.eyeHeight<1550?'坐姿视角':normalMode[opt.lens]],['draft','外观'],...v.inside?[['inside','内部']]:[],...v.action?[['use','使用']]:[],['size','尺寸']],state)
  $('showCase').innerHTML=three&&v.inside&&state!=='roof'?buttons('reveal',[['closed','柜门关闭'],['inside','查看柜内']],opt.reveal||'closed'):''
  const same=['eye','front','draft','inside','use','size'].includes(state)
  $('locate').hidden=!same
  for(const id of ['minus','plus'])$(id).hidden=three
  $('quickRooms').innerHTML=fullscreen()?$('walkTo').innerHTML:''
  const data=$('shotData'),status=currentState(v,o)
  data.replaceChildren()
  function line(text,k='p'){const el=document.createElement(k);el.textContent=text;data.append(el)}
  if(selection)line(selection,'strong')
  if(v.base&&!stand&&(!three||state==='local'))line('关联家具 · '+nick[v.base],'strong')
  if(status)line((three&&state!=='local'?'当前试排　':'当前平面　')+status,'small')
  if(v.base&&stand)line(v.point+' 图示眼高 '+v.eyeHeight+' mm。')
  else if(three&&state!=='local'&&v.id==='sofaSeat')line('电视车相对沙发中心偏北 '+sofaFit(o).offset+' mm。'+(westFit(o).deskHere?'临时桌使用时电视车退回 102。':''))
  else if(three&&state!=='local'&&v.id==='table')line('桌北沿固定，桌长和推椅状态沿用平面。门厚、下抽与人站位仍需实测。')
  else if(three&&state!=='local'&&v.id==='round')line('收展时桌心固定，西侧留意餐边柜，南侧留意琴凳。')
  else if(stand&&v.id==='table')line('图示基准为 1200 × 800，东西各两席就座。冰箱到桌沿横向 510，东侧通道 700。')
  else if(stand&&v.id==='fold')line('图中床已放下，柜前按 1200 查看。收床和双桌可在 3D 试摆。')
  else if(stand&&v.id==='stools')line('图示两张高凳拉出，柜深 600，南侧腿位 250。右席退出需避开餐桌。')
  else line(state==='use'?v.action:state==='inside'?v.inside:state==='size'?segments(v)+' mm':v.point)
  const info=document.createElement('details')
  info.open=state==='size'
  info.innerHTML='<summary>尺寸与设计记录 · mm</summary><div class="measureSet"><span>总宽 '+v.w+'</span><span>标注高 '+v.height+'</span><span>进深 '+v.deep+'</span></div><p>'+segments(v)+'</p><p>'+v.check+'</p>'
  data.append(info)
  if(v.link){
   const href=new URL(v.link,location.href)
   if(/(shower-desk|foyer-04|robe-cart|desks)\.html/.test(href.pathname))href.searchParams.set('scheme',scheme)
   info.insertAdjacentHTML('beforeend','<a href="'+href.href+'">相关专题 ↗</a>')
  }
  info.insertAdjacentHTML('beforeend','　<a href="views.pdf">立面图册 ↓</a>')
  $('stepControls').innerHTML=three&&state!=='local'?shortcuts(v,o):''
  $('visit').hidden=three||!shortcuts(v,o)
  $('visit').onclick=()=>setLens('3d')
  const note=three&&state!=='local'?'按平面位置搭建，选定站位环看。':(state==='draft'?'外观采用拉远的展示视角。':'')+'静态图按基准方案绘制，改变试排请看室内 3D 和平面。'
  $('baseNote').textContent=(opt.bath==='65S'||opt.cold!=='inside'||opt.bar!=='long'?'旧卫浴和备选冰箱、餐边柜仅在平面展示。':'')+note+'材质、设备外观和柜内分格仅作示意。'
  if($('roomLocator').open)locator()
  if($('shotDirectory').open)directory()
  sync()
  const key=[v.id,scheme,state,room,opt.reveal,three&&JSON.stringify([o.privacy,o.opening,o.cabinet,o.sofa,o.fold,o.tableFold,o.scene,o.tea,o.tvshift,o.south,o.seat,o.valetSite,o.ward,o.rest,o.desks,fixedDiningB.room.length,fixedDiningB.depth]),opt.mark].join('/')
  if(last!==key){last=key;paint(three,state,o,stand)}
 }
 function step(n){
  const i=list.findIndex(t=>t.id===v.id)
  if(list.length>1)pickView(list[(i+n+list.length)%list.length].id,scheme)
 }
 $('stationPick').onchange=e=>pickView(e.target.value,scheme)
 $('prevShot').onclick=()=>step(-1);$('nextShot').onclick=()=>step(1)
 modal.addEventListener('keydown',e=>{
  if(e.target.tagName==='SELECT')return
  if(e.key==='ArrowRight')step(1)
  if(e.key==='ArrowLeft')step(-1)
 })
 $('showCase').onclick=e=>{if(e.target.dataset.reveal){opt.reveal=e.target.dataset.reveal;refresh()}}
 $('shots').onclick=e=>{if(e.target.dataset.shot)pickView(e.target.dataset.shot,scheme)}
 $('lensFocus').onclick=e=>{
  const s=e.target.dataset.show;if(!s||s===scheme)return
  clean();$('pairFocus').querySelector('[data-focus="'+s+'"]').click()
 }
 $('shotModes').onclick=e=>{
  const k=e.target.dataset.detail;if(!k)return
  opt.detail=k===opt.lens?'':k;opt.mark='';refresh()
 }
 $('stepControls').onclick=e=>{
  if(!e.target.dataset.try)return
  const [key,val]=e.target.dataset.try.split('-')
  opt[key]=key==='south'?Number(val):['fold','tableFold'].includes(key)?!!Number(val):val
  draw()
 }
 async function paint(three,state,o,stand){
  const cacheKey=JSON.stringify([o.scheme,o.privacy,o.cabinet,o.opening,o.tea,o.fold,o.desks,o.rest,o.ward,o.drape,o.tvshift,o.sofa,o.south,o.seat,o.tableFold,o.valetSite,o.scene,fixedDiningB.room.length,fixedDiningB.depth])
  if(three&&!['local','roof'].includes(state)&&opt.reveal!=='inside'&&viewer?.cacheKey===cacheKey){
   viewer.move(v,o)
   hint('拖动环看 · 点家具换站位 · 双指缩放')
   return
  }
  stop();const id=version
  scale=1;x=y=0;marking=false
  stage.className=three?'hasCanvas':''
  stage.innerHTML=stand||three?png(v,scheme):image(v,state==='draft'?'eye':state)
  if(!three){
   hint(stand?spot(v,o)[8]+' · 眼高 '+(v.eyeHeight||1550)+' mm · 点图放大':v.face+' · 点图放大')
   drawPin();transform();return
  }
  hint('正在加载模型…')
  try{
   const local=state==='local',top=state==='roof'
   const api=await (local?import('./scene.js?v=room42'):import('./home.js?v=room42'))
   if(id!==version)return
   const canvas=document.createElement('canvas')
   stage.replaceChildren(canvas)
   viewer=local?api.orbit(canvas,v.base?catalog.find(t=>t.id===v.base):v,opt.reveal==='inside'?'inside':'eye'):api.homeViewer(canvas,v,{...o,active:v.base||v.id,reveal:opt.reveal},top,piece=>{
    if(!top&&v.id===piece&&v.inside){opt.reveal=opt.reveal==='inside'?'closed':'inside';refresh();return}
    const to=catalog.find(t=>t.id===piece)
    if(to)jump(to.room,piece)
   })
   if(!local&&!top&&opt.reveal!=='inside')viewer.cacheKey=cacheKey
   hint(local?'拖动旋转 · 双指或滚轮缩放':top?'点家具进入房间 · 拖动旋转 · 双指缩放':'拖动环看 · 点家具换站位 · 双指缩放')
  }catch(err){
   if(version!==id)return
   stage.className='';stage.innerHTML=png(v,scheme)
   hint('此设备未能显示 3D，已提供同站位静态图。')
  }
 }
 function transform(){
  const el=stage.querySelector('.plate');if(!el)return
  const w=Math.min(stage.clientWidth,stage.clientHeight*1.6),h=w/1.6
  const dx=Math.max(0,w*scale-stage.clientWidth)/2,dy=Math.max(0,h*scale-stage.clientHeight)/2
  x=Math.max(-dx,Math.min(dx,x));y=Math.max(-dy,Math.min(dy,y))
  el.style.cssText='width:'+w+'px;height:'+h+'px;transform:translate('+x+'px,'+y+'px) scale('+scale+');--inverse:'+1/scale
  stage.classList.toggle('panned',scale>1)
 }
 new ResizeObserver(transform).observe(stage)
 function zoom(n){scale=Math.min(6,Math.max(1,n));transform()}
 function reset(){x=y=0;zoom(1);viewer?.reset()}
 $('recenter').onclick=reset;$('minus').onclick=()=>zoom(scale/1.5);$('plus').onclick=()=>zoom(scale*1.5)
 function drawPin(){
  const el=stage.querySelector('.plate');if(!el)return
  el.querySelector('.focusPin')?.remove()
  const point=opt.mark.split(',').map(Number)
  if(point.length===2&&point.every(n=>n>=0&&n<=100)){
   const pin=document.createElement('span')
   pin.className='focusPin';pin.style.left=point[0]+'%';pin.style.top=point[1]+'%';el.append(pin)
   hint('已标位置，复制链接可分享此处')
  }
  $('locate').textContent=opt.mark?'清除':marking?'取消':'标位置'
  $('locate').setAttribute('aria-pressed',String(marking))
  stage.classList.toggle('mark',marking)
 }
 $('locate').onclick=()=>{
  if(opt.mark){opt.mark='';hint('标记已清除');sync()}
  else{marking=!marking;hint(marking?'点图中想讨论的位置':'已取消')}
  drawPin()
 }
 $('shareShot').onclick=async()=>{
  const href=reader.link(true)
  try{await navigator.clipboard.writeText(href);hint(opt.mark?'已复制带标记的链接':opt.lens==='3d'?'已复制站位链接，打开时朝向复位':'已复制当前视角链接')}
  catch{prompt('复制当前视角链接',href)}
 }
 stage.onwheel=e=>{if(opt.lens!=='3d'&&(fullscreen()||e.ctrlKey)){e.preventDefault();zoom(scale*Math.exp(-.002*e.deltaY))}}
 const distance=()=>{const [a,b]=pointers.values();return Math.hypot(a.x-b.x,a.y-b.y)}
 stage.onpointerdown=e=>{
  if(opt.lens==='3d'||!stage.querySelector('.plate'))return
  stage.setPointerCapture(e.pointerId);pointers.set(e.pointerId,{x:e.clientX,y:e.clientY})
  start={x,y,a:e.clientX,b:e.clientY,s:scale,d:pointers.size===2?distance():0}
 }
 stage.onpointermove=e=>{
  if(!start||!pointers.has(e.pointerId))return
  pointers.set(e.pointerId,{x:e.clientX,y:e.clientY})
  if(pointers.size===2&&start.d)zoom(start.s*distance()/start.d)
  else if(scale>1){x=start.x+e.clientX-start.a;y=start.y+e.clientY-start.b;transform()}
 }
 stage.onpointercancel=()=>{pointers.clear();start=null}
 stage.onpointerup=e=>{
  if(!pointers.delete(e.pointerId)||!start)return
  const a=start;start=null
  if(pointers.size)return
  const dx=e.clientX-a.a,dy=e.clientY-a.b
  if(!marking&&scale===1&&Math.abs(dx)>64&&Math.abs(dx)>Math.abs(dy)*1.5){step(dx<0?1:-1);return}
  if(Math.hypot(dx,dy)>8)return
  if(marking){
   const r=stage.querySelector('.plate').getBoundingClientRect()
   const pos=[100*(e.clientX-r.left)/r.width,100*(e.clientY-r.top)/r.height]
   if(pos.every(n=>n>=0&&n<=100)){opt.mark=pos.map(t=>+t.toFixed(2)).join(',');marking=false;drawPin();sync()}
  }else if(!fullscreen())large(true)
  else zoom(scale===1?2:1)
 }
 document.addEventListener('house-view',refresh)
 refresh()
}
