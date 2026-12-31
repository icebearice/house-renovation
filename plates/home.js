// 同一个毫米坐标系中组装两案，局部柜体沿用立面模型。
import * as T from '../vendor/three.module.js?v=f2ae4cae9c20'
import {OrbitControls} from '../vendor/OrbitControls.js?v=f2ae4cae9c20'
import {views} from './catalog.js?v=room42'
import {stations,spot,family} from './stations.js?v=room42'
import {workshop,renderer,release} from './scene.js?v=room42'
import {furnish} from './rooms.js?v=room42'

const PI=Math.PI
export function standard(scheme){
 return {scheme,alt:'65S',bath:'single',seat:scheme==='A'?'south':'park',scene:'both',privacy:'closed',fold:false}
}
// 共用几何与材质的零件合并绘制，并保留每个零件的可选家具编号。
function batch(root){
 const by=new Map()
 root.updateMatrixWorld(true)
 root.traverse(m=>{
  if(!m.isMesh||m.material.transparent)return
  const key=m.material.id+'/'+m.geometry.id+'/'+Number(m.castShadow)
  if(!by.has(key))by.set(key,[])
  by.get(key).push(m)
 })
 for(const ms of by.values()){
  if(ms.length<3)continue
  const a=ms[0],mesh=new T.InstancedMesh(a.geometry,a.material,ms.length)
  mesh.userData.groups=ms.map((m,i)=>{mesh.setMatrixAt(i,m.matrixWorld);m.removeFromParent();return m.userData.piece})
  mesh.castShadow=a.castShadow;mesh.receiveShadow=true
  root.add(mesh)
 }
}
function makeHouse(o,top=false){
 const opt={...standard(o.scheme),...o,alt:'65S',bath:'single',cold:'inside'}
 const scene=new T.Scene(),root=new T.Group(),q=workshop(root),{box:B,pipe:P}=q
 const h=stations(opt),b=opt.scheme==='B',g=window.currentGeometry(opt),wet=window.bathGain(g.alt,window.diningWall(opt))
 scene.add(root);scene.background=new T.Color(top?'#efeade':'#f7f2e6')
 const floor=(l,t,r,u,k)=>B(l,k.startsWith('#')?-90:-88,t,r-l,88,u-t,k)
 floor(0,0,7870,8391,'#c69b76');floor(2190,-1574,6558,0,'tile')
 floor(0,0,4240,2380,'tile');floor(4294,7271,7870,8443,'stone')
 if(!b)floor(4360,0,6558,1556,'tile')
 const thick=top?420:2753
 const wall=([x,z,r,y],k='wall')=>{
  B(x,0,z,r-x,thick,y-z,k)
  if(!top)B(x-4,0,z-4,r-x+8,66,y-z+8,'putty')
 }
 const walls=[
  [-126,-120,2190,0],[-126,0,0,3166],[-126,4630,0,8511],
  [2010,-1754,2190,-890],[2010,-203,2190,0],[2190,-1754,6638,-1574],
  [6558,-1574,6638,0],[6638,-170,6850,0],[7700,-170,8005,0],[7870,0,8005,7271],
  [-126,8391,1264,8511],[2911,8391,4294,8511],
  [0,5380,2520,5500],[4174,4283,4294,8391],[2520,4283,2579,4403],[3479,4283,4174,4403],
  [4240,0,4360,2580],[4160,2580,4360,2980],[3760,2980,4360,3180],
  ...wet.walls,...wet.parts,...wet.room
 ]
 for(const a of walls)wall(a)
 if(!top){
  B(6850,0,-62,850,2300,62,'walnut');B(6850,2300,-110,850,453,110,'wall')
  B(6960,890,0,38,325,30,'gold',6)
  B(1460,2200,2380,900,553,120,'oak')
  B(2579,2200,4283,900,553,120,'oak')
  for(const [x,z,l,d] of [[-72,3166,70,1464],[1264,8391,1647,64],[2110,-890,68,687]]){
   B(x,0,z,l,807,d,'wall');B(x,810,z,l,1540,d,'sky')
   B(x,2350,z,l,403,d,'wall')
   B(x-42,765,z-45,l+100,48,d+100,'oak')
   B(x+l*.5-24,808,z+d*.5-29,48,1540,58,'ink')
  }
  B(0,2747,-1596,7870,85,10000,'wall')
  B(1450,2255,0,1630,492,1700,'wall')
 }
 // 把相邻柜体放在同一场景，避免收纳柜或餐椅在切换镜头后消失。
 for(const v of views('all',opt.scheme)){
  if(v.base||['stools','robe'].includes(v.id))continue
  const key=family(v),a=h.map[v.id]||h.map[key]
  const part=new T.Group()
  part.position.set(a[0],0,a[1]);part.rotation.y=a[2]*PI/2;root.add(part);q.into(part)
  const active=opt.active===v.id
  let mode=active&&opt.reveal==='inside'?'inside':active&&opt.reveal==='use'?'use':'front'
  if(v.id==='table')mode=h.seated?'use':'front'
  if(v.id==='round')mode=opt.tableFold?'use':'front'
  if(v.id==='fold')mode=opt.fold?'front':'use'
  if(key==='east')mode=opt.tea==='side'||opt.desks&&!opt.fold?'use':'front'
  if(v.id==='hall'&&opt.active==='robe')mode=opt.reveal
  const spec={...v,home:h}
  if(v.id==='coffee')spec.deep=h.meal.depth
  if(key==='tv')spec.w=h.tv.bottom-h.tv.start
  furnish(spec,mode,q)
  if(v.id==='round'){
   for(const [l,t,r,u] of h.meal.seats){
    const x=l-a[0],z=t-a[1],w=r-l,d=u-t
    B(x,410,z,w,62,d,'oak',18)
    for(const X of [x+33,x+w-57])for(const Z of [z+33,z+d-57])B(X,0,Z,29,411,29,'walnut')
    if(l<h.meal.west)B(x,457,z,35,357,d,'teak',12);else B(x,457,z+d-35,w,357,35,'teak',12)
   }
  }
  if(key==='east'&&opt.sofa===100)for(const m of part.children)if(m.position.x>=1574&&m.position.z<1030)m.position.z+=100
  for(const m of part.children)m.userData.piece=v.id==='hall'&&m.position.z<920?'robe':v.id
 }
 q.into(root)
 if(h.tv.ornament)B(4414,0,6742,220,1080,220,'clay',70)
 const u=window.positionValet(opt.valetSite,opt.valetOpen)
 for(const Y of [u.y+58,u.bottom-58]){
  B(u.x+30,45,Y,320,38,34,'walnut')
  B(u.x+180,50,Y,18,1490,19,'ink')
 }
 P([u.x+190,1533,u.y+58],[u.x+190,1533,u.bottom-38],10,'ink')
 B(u.x+45,401,u.y+170,290,1070,117,'cloth',43)
 const work=homeTrials.workFit(opt)
 if(work){
  const desk=([x,z,r,y],[l,t,e,s])=>{
   B(x,711,z,r-x,39,y-z,'oak',9)
   for(const X of [x+40,r-68])for(const Z of [z+44,y-73])B(X,0,Z,27,712,29,'ink')
   B(l+48,376,t+48,e-l-96,104,s-t-96,'velvet',46)
   B((l+e)/2-60,0,(s+t)/2-60,120,390,120,'ink')
  }
  if(work.both)work.pair.forEach((r,i)=>desk(r,work.seats[i]))
  else{desk(work.desk,work.chair);if(!opt.fold)desk(work.guest,work.seat)}
 }
 batch(root)
 const key=new T.DirectionalLight(0xfff5e5,1.46)
 key.position.set(6210,8400,8190);key.target.position.set(3700,0,3350)
 key.castShadow=top
 Object.assign(key.shadow.camera,{left:-6650,right:6650,top:6500,bottom:-6500,near:500,far:22000})
 key.shadow.mapSize.set(2048,2048);key.shadow.normalBias=4
 scene.add(new T.HemisphereLight(0xfffbf4,0xffe5d0,1.95),key,key.target)
 const back=new T.DirectionalLight(0xe8f4ff,.98)
 back.position.set(-5,3,-2);scene.add(back)
 if(!top)for(const [x,z] of [[5110,-530],[6260,3930],[2600,2000],[1610,6570]]){
   const light=new T.PointLight(0xffedd8,1.6e6,4430,2);light.position.set(x,2430,z);scene.add(light)
 }
 return scene
}
function eye(v,opt,ratio){
 const [,,,x,z,tx,tz,ty]=spot(v,opt)
 const cam=new T.PerspectiveCamera(Math.min(100,2*Math.atan(Math.tan(69*PI/360)*Math.max(1,1.55/ratio))*180/PI),ratio,22,24500)
 cam.position.set(x,v.eyeHeight||1550,z);cam.lookAt(tx,ty,tz)
 return cam
}
function destroy(scene){
 scene.traverse(o=>{if(o.isInstancedMesh)o.dispose()});release(scene)
}
export function photograph(canvas,scheme){
 const gl=renderer(canvas,true),opt=standard(scheme),scene=makeHouse(opt)
 let tucked
 gl.setSize(1600,1000,false)
 return {shoot(v){gl.render(v.id==='arrival'?(tucked??=makeHouse({...opt,scene:'empty'})):scene,eye(v,opt,1.6))},dispose(){if(tucked)destroy(tucked);destroy(scene);gl.dispose();gl.forceContextLoss()}}
}
export function homeViewer(canvas,v,opt,top,onPick){
 const gl=renderer(canvas),scene=makeHouse(opt,top)
 gl.setPixelRatio(Math.min(devicePixelRatio,1.7))
 const cam=eye(v,opt,1.6),start=cam.quaternion.clone()
 let yaw=0,pitch=0,zoom=1,controls,first,gesture
 const draw=()=>gl.render(scene,cam)
 const rays=new T.Raycaster(),pointers=new Map()
 function select(e){
  const r=canvas.getBoundingClientRect()
  rays.setFromCamera({x:2*(e.clientX-r.left)/r.width-1,y:1-2*(e.clientY-r.top)/r.height},cam)
  const hit=rays.intersectObjects(scene.children,true).find(t=>t.object.isMesh&&!t.object.material.transparent)
  const id=hit&&(hit.object.userData.groups?.[hit.instanceId]||hit.object.userData.piece)
  if(id)onPick(id)
 }
 const rotate=()=>{
  cam.quaternion.setFromAxisAngle(new T.Vector3(0,1,0),yaw).multiply(start)
  cam.rotateX(pitch);cam.zoom=zoom;cam.updateProjectionMatrix();draw()
 }
 const resize=()=>{
  const w=canvas.clientWidth,h=canvas.clientHeight
  if(!w||!h)return
  gl.setSize(w,h,false);cam.aspect=w/h
  cam.fov=top?46:eye(v,opt,cam.aspect).fov
  if(top){const l=14740/Math.min(1,cam.aspect*1.35);cam.position.set(3900,l,3440+l*.34);controls.target.set(3900,0,3440);controls.update()}
  cam.updateProjectionMatrix();draw()
 }
 if(top){
  controls=new OrbitControls(cam,canvas);controls.minDistance=850;controls.maxDistance=41000;controls.maxPolarAngle=1.48
  controls.addEventListener('change',draw)
 }
 canvas.onpointerdown=e=>{
  canvas.setPointerCapture(e.pointerId)
  pointers.set(e.pointerId,[e.clientX,e.clientY])
  first={x:e.clientX,y:e.clientY,yaw,pitch,moved:pointers.size>1}
  if(pointers.size===2)gesture={d:distance(),zoom}
 }
 function distance(){const [a,b]=pointers.values();return Math.hypot(a[0]-b[0],a[1]-b[1])}
 canvas.onpointermove=e=>{
  if(!first||!pointers.has(e.pointerId))return
  pointers.set(e.pointerId,[e.clientX,e.clientY])
  const dx=e.clientX-first.x,dy=e.clientY-first.y
  if(Math.hypot(dx,dy)>6)first.moved=true
  if(top)return
  if(pointers.size===2&&gesture?.d)zoom=Math.max(.7,Math.min(3,gesture.zoom*distance()/gesture.d))
  else if(pointers.size===1){
   yaw=first.yaw+dx*.005/zoom;pitch=Math.max(-.87,Math.min(1.55,first.pitch+dy*.005/zoom))
  }
  rotate()
 }
 canvas.onpointerup=e=>{pointers.delete(e.pointerId);const tap=first&&!first.moved;first=null;if(tap)select(e)}
 canvas.onpointercancel=()=>{first=null;pointers.clear()}
 if(!top)canvas.onwheel=e=>{e.preventDefault();zoom=Math.max(.7,Math.min(3,zoom*Math.exp(-e.deltaY*.001)));rotate()}
 const observer=new ResizeObserver(resize)
 observer.observe(canvas);resize()
 return {move(target,state){
  v=target;opt=state
  const next=eye(v,opt,cam.aspect)
  cam.position.copy(next.position);cam.fov=next.fov;start.copy(next.quaternion)
  yaw=pitch=0;zoom=1;rotate()
 },reset(){yaw=pitch=0;zoom=cam.zoom=1;if(top)resize();else rotate()},
 dispose(){observer.disconnect();controls?.dispose();destroy(scene);gl.dispose();gl.forceContextLoss()}}
}
