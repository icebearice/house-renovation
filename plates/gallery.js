import {views,names,groups} from './catalog.js?v=room42'
import {titles,modes,segments,image} from './image.js?v=room42'
const $=id=>document.getElementById(id),q=new URLSearchParams(location.search)
const scheme=q.get('scheme')==='A'?'A':'B',rooms={all:'全部空间',...names}
const room=Object.hasOwn(rooms,q.get('room'))?q.get('room'):'kitchen'
const items=views(room,scheme),focus=items.find(t=>t.id===location.hash.slice(1))
const href=(r,s=scheme)=>'views.html?scheme='+s+'&room='+r
const plan=r=>houseSchemes.route(scheme,r)
const route=id=>'<a href="'+href(id)+'" aria-current="'+(id===room)+'">'+rooms[id]+'</a>'
const option=id=>'<option value="'+id+'">'+rooms[id]+'</option>'
$('plan').href=plan(room)
$('schemes').innerHTML=['A','B'].map(s=>'<a aria-current="'+(s===scheme)+'" href="'+href(room,s)+'">'+s+' 案</a>').join('')
$('selector').innerHTML=option('all')+groups.map(([g,...ids])=>'<optgroup label="'+g+'">'+ids.map(option).join('')+'</optgroup>').join('')
$('selector').value=room
$('selector').onchange=e=>location.href=href(e.target.value)
$('index').innerHTML=route('all')+groups.map(([g,...ids])=>'<small>'+g+'</small>'+ids.map(route).join('')).join('')
document.title=rooms[room]+'立面 · '+scheme+' 案 · 居所志'
$('heading').innerHTML='<small>房间立面　/　'+scheme+' 案 · '+(scheme==='A'?'U 型厨房':'一字型厨房 · 试排')+'</small><h1>'+rooms[room]+'</h1><p>'+items.length+' 组视角 · 点图放大、标位置或转动 3D。材质和柜内分格为示意。</p>'
const order=groups.flatMap(([, ...ids])=>ids),i=order.indexOf(room)
const before=order[i-1]||'all',after=order[i+1]||'all'
$('pager').innerHTML='<a href="'+href(before)+'">← '+rooms[before]+'</a><a href="'+href(after)+'">'+rooms[after]+' →</a>'
const chosen={}
function sheet(v){
 const m=chosen[v.id]
 return modes(v).map(k=>'<button data-mode="'+k+'" aria-pressed="'+(m===k)+'">'+titles[k]+'</button>').join('')
}
function draw(v){
 const root=$(v.id),m=chosen[v.id]
 root.querySelector('.photo').innerHTML=image(v,m,items.indexOf(v)>1&&v!==focus)
 root.querySelector('.modes').innerHTML=sheet(v)
 root.querySelector('.explain').textContent=m==='size'?segments(v)+' mm':m==='inside'?v.inside:m==='use'?v.action:v.point
}
function panel(v,i){
 chosen[v.id]=v===focus&&modes(v).includes(q.get('mode'))?q.get('mode'):'eye'
 const a=document.createElement('article')
 a.id=v.id
 const title=(room==='all'||room==='wash'?names[v.room]+' · ':'')+v.title
 const ref=v.link?new URL(v.link,location.href):null
 if(ref&&['shower-desk.html','foyer-04.html','robe-cart.html','desks.html'].includes(ref.pathname.split('/').pop()))ref.searchParams.set('scheme',scheme)
 a.innerHTML='<div class="cardHead"><span class="number">'+String(i+1).padStart(2,'0')+'</span><div><h2>'+title+'</h2><p>'+v.face+(v.scheme==='AB'?' · 两案共用':'')+'</p></div><button class="three">看 3D</button></div>'+
 '<button class="photo" aria-label="放大'+v.title+'"></button><div class="modes"></div><p class="explain" aria-live="polite"></p>'+
 '<details><summary>尺寸与待核项　·　宽 '+v.w+' mm</summary><p>'+segments(v)+'</p><div class="segments"><span>宽 '+v.w+'</span><span>标注高 '+v.height+'</span><span>进深 '+v.deep+'</span><span>单位 mm</span></div><p>'+v.check+'</p></details>'+
 '<div class="links"><a href="'+plan(v.room)+'">'+names[v.room]+'平面 ↗</a>'+(ref?'<a href="'+ref.href+'">相关专题 ↗</a>':'')+'</div>'
 $('stack').append(a);draw(v)
 a.onclick=e=>{
  const b=e.target.closest('button');if(!b)return
  if(b.dataset.mode){chosen[v.id]=b.dataset.mode;draw(v);sync(v);a.querySelector('[data-mode="'+chosen[v.id]+'"]').focus({preventScroll:true})}
  else show(v,b.classList.contains('three'))
 }
}
items.forEach(panel)
const dialog=$('viewer'),stage=$('stage'),notice=$('notice'),pointers=new Map()
let at,token=0,cam,scale=1,x=0,y=0,initial,pin,mark=false
function sync(v){
 const url=new URL(href(room),location.href)
 url.searchParams.set('mode',chosen[v.id])
 if(dialog.open)url.searchParams.set('open','1')
 if(pin&&dialog.open)url.searchParams.set('pin',pin.join(','))
 url.hash=v.id
 history.replaceState(null,'',url)
}
function update(){
 const el=stage.querySelector('.plate');if(!el)return
 const w=Math.min(stage.clientWidth,stage.clientHeight*1.6),h=w/1.6
 const dx=Math.max(0,w*scale-stage.clientWidth)/2,dy=Math.max(0,h*scale-stage.clientHeight)/2
 x=Math.max(-dx,Math.min(dx,x));y=Math.max(-dy,Math.min(dy,y))
 el.style.width=w+'px';el.style.height=h+'px';el.style.transform='translate('+x+'px,'+y+'px) scale('+scale+')'
 el.style.setProperty('--s',1/scale)
 $('reset').textContent=Math.round(scale*100)+'%'
}
new ResizeObserver(update).observe(stage)
function zoom(s){scale=Math.max(1,Math.min(s,6));update()}
function reset(){x=y=0;zoom(1);cam?.reset()}
function toggle(yes){
 mark=yes;stage.classList.toggle('marking',mark);$('pin').setAttribute('aria-pressed',String(mark))
 $('pin').textContent=pin?'清除标记':mark?'取消':'标位置'
 notice.textContent=mark?'点图中想讨论的位置':pin?'已标位置，复制链接即可分享':'双指缩放 · 左右滑动换图'
}
function dot(){
 stage.querySelector('.dot')?.remove()
 if(pin)stage.querySelector('.plate').insertAdjacentHTML('beforeend','<span class="dot" style="left:'+pin[0]+'%;top:'+pin[1]+'%"></span>')
 toggle(false);sync(at)
}
function stop(){token++;cam?.dispose();cam=null;pointers.clear();initial=null}
async function show(v,three=false,spot=null){
 stop();const tick=token
 at=v;pin=spot
 if(!dialog.open)dialog.showModal()
 $('caption').textContent=scheme+' · '+v.title
 $('modes').innerHTML=sheet(v)
 if(three&&chosen[v.id]==='size')three=false
 $('orbit').textContent=three?'静态图':'3D'
 for(const id of ['pin','less','more','copy'])$(id).hidden=three
 $('prev').disabled=$('next').disabled=items.length===1
 stage.innerHTML=image(v,chosen[v.id]);reset();dot()
 if(!three)return
 notice.textContent='正在加载局部模型…'
 try{
  const {orbit}=await import('./scene.js?v=room42')
  if(tick!==token)return
  const canvas=document.createElement('canvas')
  stage.replaceChildren(canvas);cam=orbit(canvas,v,chosen[v.id]);$('reset').textContent='复位'
  notice.textContent='拖动转向 · 双指或滚轮缩放 · 局部模型'
 }catch(err){
  if(tick!==token)return
  show(v);notice.textContent='此设备暂时无法显示 3D，已切回静态图'
 }
}
function next(n){
 const j=items.indexOf(at)
 if(items.length>1)show(items[(j+n+items.length)%items.length],!!cam)
}
$('modes').onclick=e=>{
 const k=e.target.dataset.mode
 if(!k)return
 chosen[at.id]=k;draw(at);show(at,!!cam&&k!=='size')
}
$('pin').onclick=()=>{if(pin){pin=null;dot()}else toggle(!mark)}
$('prev').onclick=()=>next(-1);$('next').onclick=()=>next(1)
$('orbit').onclick=()=>{
 if(!cam&&chosen[at.id]==='size'){chosen[at.id]='front';draw(at)}
 show(at,!cam)
}
$('reset').onclick=reset;$('less').onclick=()=>zoom(scale/1.5);$('more').onclick=()=>zoom(scale*1.5)
$('close').onclick=()=>dialog.close()
dialog.onclose=()=>{stop();stage.replaceChildren();sync(at);$(at.id).scrollIntoView({block:'nearest'})}
dialog.onkeydown=e=>{if(e.key==='ArrowLeft')next(-1);if(e.key==='ArrowRight')next(1)}
$('copy').onclick=async()=>{
 try{await navigator.clipboard.writeText(location.href);notice.textContent=pin?'已复制带标记的链接':'已复制当前视角链接'}
 catch{prompt('复制当前视角链接',location.href)}
}
stage.onwheel=e=>{if(cam)return;e.preventDefault();zoom(scale*Math.exp(-e.deltaY*.002))}
stage.ondblclick=()=>{if(!cam&&!pin&&!mark)zoom(scale===1?2:1)}
const dist=()=>{const [a,b]=pointers.values();return Math.hypot(a.x-b.x,a.y-b.y)}
stage.onpointerdown=e=>{
 if(cam||!stage.querySelector('.plate'))return
 stage.setPointerCapture(e.pointerId)
 pointers.set(e.pointerId,{x:e.clientX,y:e.clientY})
 initial={a:e.clientX,b:e.clientY,x,y,s:scale,d:pointers.size===2?dist():0}
}
stage.onpointermove=e=>{
 if(!pointers.has(e.pointerId)||!initial)return
 pointers.set(e.pointerId,{x:e.clientX,y:e.clientY})
 if(pointers.size===2&&initial.d)zoom(initial.s*dist()/initial.d)
 else if(pointers.size===1&&scale>1){x=initial.x+e.clientX-initial.a;y=initial.y+e.clientY-initial.b;update()}
}
stage.onpointercancel=()=>{pointers.clear();initial=null}
stage.onpointerup=e=>{
 if(!pointers.delete(e.pointerId)||!initial)return
 const dx=e.clientX-initial.a,dy=e.clientY-initial.b
 if(pointers.size){initial=null;return}
 if(mark&&Math.hypot(dx,dy)<9){
  const r=stage.querySelector('.plate').getBoundingClientRect()
  const a=100*(e.clientX-r.x)/r.width,b=100*(e.clientY-r.y)/r.height
  if(a>=0&&a<=100&&b>=0&&b<=100){pin=[+a.toFixed(2),+b.toFixed(2)];dot()}
 }else if(scale===1&&Math.abs(dx)>65&&Math.abs(dx)>Math.abs(dy)*1.5)next(dx<0?1:-1)
 initial=null
}
if(focus){
 const spot=(q.get('pin')||'').split(',').map(Number)
 $(focus.id).scrollIntoView()
 if(q.get('open')==='1')show(focus,false,spot.length===2&&spot.every(n=>n>=0&&n<=100)?spot:null)
}
