import * as T from '../vendor/three.module.js?v=f2ae4cae9c20'
import {OrbitControls} from '../vendor/OrbitControls.js?v=f2ae4cae9c20'
import {frame} from './catalog.js?v=room42'
import {furnish} from './rooms.js?v=room42'

const palette={
 wall:'#f0ece1',putty:'#dfd8c8',stone:'#d5caba',linen:'#f3ead9',white:'#faf9f3',tile:'#f5f1e9',edge:'#38312a',
 ink:'#24282b',rubber:'#393936',steel:'#bec1bf',glass:'#789292',mirror:'#a3b2b1',gold:'#c89758',dark:'#171817',
 fern:'#496343',green:'#637556',clay:'#b16a42',cloth:'#9e8569',water:'#9fccc9',velvet:'#5e7568',oak:'#bd804d',teak:'#af6d3d',walnut:'#76452e',light:'#ffe5a2',shadow:'#4f4137',sky:'#e2ece8'
}
const PI=Math.PI
function noise(seed){return ()=>((seed=Math.imul(seed,1664525)+1013904223|0)>>>0)/4294967296}
function texture(key){
 const wood=['oak','teak','walnut'].includes(key)
 const rnd=noise(1127),c=document.createElement('canvas'),n=512
 c.width=c.height=n
 const ctx=c.getContext('2d'),pix=ctx.createImageData(n,n),a=pix.data
 const stripes=Array.from({length:n},()=>rnd())
 for(let y=0;y<n;y++)for(let x=0;x<n;x++){
  let f=rnd()*8,idx=4*(x+y*n)
  if(wood){
   const p=x+5*Math.sin(y*.011+Math.sin(x*.025)*1.25)+9*Math.cos(y*.006+x*.016)
   f+=stripes[Math.floor(p+n)%n]*21+7*Math.sin(.19*p)+6*Math.cos(.47*p)+5*Math.sin(x*.067)+3*Math.cos(2*p)
  }else if(key==='steel')f+=13*stripes[y]+16*Math.sin(x*.013)+4*Math.cos(x*.093)
  else if(['linen','cloth','velvet'].includes(key))f+=20*rnd()+((x+y)%2)*13
  else if(key==='stone')f+=8*Math.sin(x*.015+Math.cos(y*.04))+9*rnd()
  else f+=rnd()*3
  a[idx]=a[idx+1]=a[idx+2]=Math.min(255,wood?225+f:228+f);a[idx+3]=255
 }
 ctx.putImageData(pix,0,0)
 const t=new T.CanvasTexture(c);t.colorSpace=T.SRGBColorSpace;t.wrapS=t.wrapT=T.RepeatWrapping;t.anisotropy=4
 return t
}
function roundBox(w,h,d,r){
 const g=new T.BoxGeometry(w,h,d,7,7,7),pos=g.attributes.position,norm=g.attributes.normal
 for(let i=0;i<pos.count;i++){
  const p=new T.Vector3().fromBufferAttribute(pos,i)
  const core=new T.Vector3()
  for(let j=0;j<3;j++){
   const m=[w,h,d][j]/2,v=p.getComponent(j),s=Math.sign(v),t=Math.round(Math.abs(v/m)*7)
   core.setComponent(j,s*(m-r))
   p.setComponent(j,s*(m-r+r*(t-1)/6))
  }
  const a=p.clone().sub(core).normalize()
  p.copy(core).addScaledVector(a,r)
  pos.setXYZ(i,p.x,p.y,p.z);norm.setXYZ(i,a.x,a.y,a.z)
 }
 return g
}
export function workshop(root){
 const mats={},geo={},rng=noise(5234)
 function mat(k){
  if(mats[k])return mats[k]
  const m=new T.MeshStandardMaterial({color:palette[k]||k,roughness:.78})
  if(['linen','cloth','velvet','oak','teak','walnut','wall','stone','steel'].includes(k))m.map=texture(k)
  if(k==='steel'||k==='gold'||k==='mirror'){m.metalness=.24;m.roughness=.38}
  if(k==='dark'||k==='ink'){m.roughness=.34}
  if(k==='light'||k==='sky')m.emissive.set(k==='light'?'#fdecbd':'#b7d3dc')
  return mats[k]=m
 }
 const cube=new T.BoxGeometry(),sphere=new T.SphereGeometry(1,24,16)
 function add(g,k,x,y,z,w=1,h=1,d=1){
  const o=new T.Mesh(g,mat(k));root.add(o);o.position.set(x,y,z);o.scale.set(w,h,d)
  o.castShadow=!['sky','light','wall'].includes(k);o.receiveShadow=true
  return o
 }
 // Cuboids start at the left, bottom and back. Round parts use their horizontal centre.
 function box(x,y,z,w,h,d,k='oak',r=0){
  if(!(w>0&&h>0&&d>0))throw new Error([x,y,z,w,h,d,k].join('/'))
  r=Math.min(w/2,h/2,d/2,r)
  if(!r)return add(cube,k,x+w/2,y+h/2,z+d/2,w,h,d)
  const key=[w,h,d,r].join('/')
  return add(geo[key]??=roundBox(w,h,d,r),k,x+w/2,y+h/2,z+d/2)
 }
 const oval=(x,y,z,w,h,d,k)=>add(sphere,k,x,y,z,w/2,h/2,d/2)
 function cyl(x,y,z,r,h,k,r2=r){
  const id='c'+r2/r
  return add(geo[id]??=new T.CylinderGeometry(r2/r,1,1,36),k,x,y+h/2,z,r,h,r)
 }
 function pipe(a,b,r,k){
  const l=new T.Vector3(...a),e=new T.Vector3(...b),c=l.clone().lerp(e,.5),h=l.distanceTo(e)
  const o=cyl(c.x,c.y-h/2,c.z,r,h,k)
  o.quaternion.setFromUnitVectors(new T.Vector3(0,1,0),e.sub(l).normalize())
  return o
 }
 function ring(x,y,z,r,t,k,flat=false){
  const id='t'+[r,t]
  const o=add(geo[id]??=new T.TorusGeometry(r,t,10,48),k,x,y,z)
  if(flat)o.rotation.x=PI/2
  return o
 }
 function shadow(x,y,z,w,d,opacity=.28){
  if(!mats.fade){
   const c=document.createElement('canvas');c.width=c.height=128
   const ctx=c.getContext('2d'),g=ctx.createRadialGradient(64,64,1,64,64,64)
   for(const [n,a] of [[0,.98],[.53,.6],[.78,.17],[1,0]])g.addColorStop(n,'rgba(42,23,13,'+a+')')
   ctx.fillStyle=g;ctx.fillRect(0,0,128,128)
   mats.fade=new T.CanvasTexture(c)
  }
  const o=new T.Mesh(geo.plane??=new T.PlaneGeometry(),mats['fade'+opacity]??=new T.MeshBasicMaterial({map:mats.fade,transparent:true,depthWrite:false,opacity}))
  o.position.set(x,y+1,z);o.scale.set(w,d,1);o.rotation.x=-PI/2;root.add(o)
 }
 return {box,oval,cyl,ring,pipe,shadow,rng,into:group=>{root=group}}
}
function build(v,state){
 const scene=new T.Scene(),group=new T.Group(),q=workshop(group),{box,shadow}=q
 const {w,id}=v
 scene.background=new T.Color('#eee9dd')
 scene.add(group)
 const wash=['sinkA','sinkB','wc','bath','robe','hall'].includes(id)
 const floor=['cook','cookA','prepA','laundryA','laundryB','tower','south'].includes(id)||wash
 const depth=id==="table"?-970:v.loose?-700:-4
 box(-5000,-180,depth-80,w+10000,5500,80,'wall')
 box(-4000,0,depth,w+8000,75,12,'putty')
 box(-5000,-30,depth-90,w+10000,26,6300,'stone')
 for(let j=0;j< (floor?11:49);j++){
  const d=floor?800:174,l=floor?800:1650
  for(let x=-7400+(floor?0:j*535%l);x<w+6800;x+=l)
   box(x,-7,depth+j*d,l-2,7,d-2,floor?'putty':'oak')
 }
 shadow(w/2,1,depth+5,w*2+600,570,.25)
 if(!v.loose)shadow(w/2,1,190,w*1.47,Math.min(v.deep,660)*1.72,.42)
 furnish(v,state,q)
 const hemi=new T.HemisphereLight(0xfffaff,0xffe9d2,1.76)
 const key=new T.DirectionalLight(0xfff2dc,2.12)
 const target=new T.Object3D()
 target.position.set(w/2,900,370);scene.add(target)
 key.position.set(w/2-2860,4400,2910)
 key.target=target;key.castShadow=true
 const extent=Math.max(2350,w*.65+950)
 Object.assign(key.shadow.camera,{left:-extent,right:extent,top:extent,bottom:-extent,near:100,far:9400})
 key.shadow.mapSize.set(2048,2048);key.shadow.bias=-.00012;key.shadow.normalBias=3;key.shadow.radius=5
 scene.add(hemi,key)
 const bounce=new T.DirectionalLight(0xd2e3fa,.58);bounce.position.set(3,1,2);scene.add(bounce)
 const side=new T.PointLight(0xffcf91,4.3e5,3400,2)
 side.position.set(w*.68,2200,900);scene.add(side)
 return {scene,group,key}
}
function viewpoint(v,flat,state){
 const {width,height,cx,cy}=frame(v)
 if(flat){
  const c=new T.OrthographicCamera(-width/2,width/2,height/2,-height/2,1,17000)
  c.position.set(cx,cy,9550);c.lookAt(cx,cy,0)
  return c
 }
 const w=Math.max(v.w*1.26,(v.h||v.height+280)*1.6),dist=w*(['prepA','bed','fold','stools','south','round'].includes(v.id)?1.24:state==='use'?1.13:1.03),center=v.id==='table'?1550:['bed','fold','south','hall'].includes(v.id)?910:Math.min(v.deep,980)*.58
 const a=v.id==='table'?.034:state==='use'?(v.id==='coffee'?.47:v.id==='hall'?-.1:-.43):v.angle??-.16
 const c=new T.PerspectiveCamera(39,1.6,18,19000)
 c.position.set(cx+Math.sin(a)*dist,1550,center+Math.cos(a)*dist)
 c.lookAt(cx,cy+height*.02,center)
 return c
}
export function renderer(canvas,staticImage=false){
 const gl=new T.WebGLRenderer({canvas,antialias:true,alpha:false,preserveDrawingBuffer:staticImage,powerPreference:'high-performance'})
 gl.shadowMap.enabled=true;gl.shadowMap.type=T.PCFSoftShadowMap
 return gl
}
export function release(scene){
 const resources=new Set()
 scene.traverse(o=>{if(o.isMesh){resources.add(o.material);resources.add(o.geometry);if(o.material.map)resources.add(o.material.map)} if(o.shadow)o.shadow.dispose()})
 resources.forEach(r=>r.dispose())
}
export function still(gl,v,state,flat,width=1600){
 const {scene}=build(v,state),cam=viewpoint(v,flat,state)
 gl.setSize(width,width/1.6,false)
 gl.render(scene,cam);release(scene)
}
export function orbit(canvas,v,state){
 const gl=renderer(canvas),{scene}=build(v,state),cam=viewpoint(v,false,state)
 const controls=new OrbitControls(cam,canvas)
 controls.target.set(frame(v).cx,frame(v).cy,v.id==='table'?1550:Math.min(600,v.deep)*.5)
 controls.minDistance=440;controls.maxDistance=9000
 controls.minAzimuthAngle=-1.32;controls.maxAzimuthAngle=1.32
 controls.minPolarAngle=.31;controls.maxPolarAngle=1.61
 controls.update();controls.saveState()
 gl.setPixelRatio(Math.min(2,devicePixelRatio))
 const draw=()=>gl.render(scene,cam)
 const resize=()=>{
  const {clientWidth:w,clientHeight:h}=canvas;if(!w||!h)return
  gl.setSize(w,h,false);cam.aspect=w/h
  cam.fov=2*Math.atan(Math.tan(39*PI/360)*Math.max(1,1.6/cam.aspect))*180/PI
  cam.updateProjectionMatrix();draw()
 }
 controls.addEventListener('change',draw)
 const watcher=new ResizeObserver(resize);watcher.observe(canvas);resize()
 return {reset:()=>{controls.reset();resize()},dispose:()=>{watcher.disconnect();controls.dispose();release(scene);gl.dispose();gl.forceContextLoss()}}
}
