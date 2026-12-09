import * as THREE from './vendor/three.module.js?v=f2ae4cae9c20';
import {OrbitControls} from './vendor/OrbitControls.js?v=f2ae4cae9c20';
import {bounds} from './model.js?v=f2ae4cae9c20';
import {hasExactSource} from './source-geometry.js?v=f2ae4cae9c20';
export function show3d(host,design,onSelect){
 const scene=new THREE.Scene();scene.background=new THREE.Color('#f5f8f5');const camera=new THREE.PerspectiveCamera(38,host.clientWidth/host.clientHeight,.1,100);camera.position.set(13,18,19);const renderer=new THREE.WebGLRenderer({antialias:true,alpha:false});renderer.setPixelRatio(Math.min(devicePixelRatio,2));renderer.setSize(host.clientWidth,host.clientHeight);renderer.outputColorSpace=THREE.SRGBColorSpace;host.appendChild(renderer.domElement);
 const controls=new OrbitControls(camera,renderer.domElement);controls.target.set(4,0,5.2);controls.maxPolarAngle=Math.PI*.48;controls.minDistance=5;controls.maxDistance=35;controls.update();scene.add(new THREE.HemisphereLight(0xffffff,0xa9b9a4,3));const sun=new THREE.DirectionalLight(0xfff9e7,3);sun.position.set(-5,15,8);scene.add(sun);
 const materials=new Map();const mat=c=>{if(!materials.has(c))materials.set(c,new THREE.MeshStandardMaterial({color:c,roughness:.82,side:THREE.DoubleSide}));return materials.get(c);};
 function edges(mesh){const line=new THREE.LineSegments(new THREE.EdgesGeometry(mesh.geometry,35),new THREE.LineBasicMaterial({color:0x5c7362,transparent:true,opacity:.18}));mesh.add(line);}
 function box(x,z,w,d,h,c,y=0,id){const mesh=new THREE.Mesh(new THREE.BoxGeometry(w,h,d),mat(c));mesh.position.set(x+w/2,y+h/2,z+d/2);if(id)mesh.userData.id=id;scene.add(mesh);edges(mesh);return mesh;}
 function polygon(points,h,c,y=0,id){if(points?.length<3)return;const shape=new THREE.Shape();points.forEach(([x,z],i)=>i?shape.lineTo(x/1000,-z/1000):shape.moveTo(x/1000,-z/1000));shape.closePath();const geometry=h>0?new THREE.ExtrudeGeometry(shape,{depth:h,bevelEnabled:false}):new THREE.ShapeGeometry(shape);const mesh=new THREE.Mesh(geometry,mat(c));mesh.rotation.x=-Math.PI/2;mesh.position.y=y;if(id)mesh.userData.id=id;scene.add(mesh);if(h>0)edges(mesh);return mesh;}
 const exact=hasExactSource(design);
 if(exact){
  for(const room of design.rooms)polygon(room.polygon,0,/主卧|客房|多功能/.test(room.name)?'#e6dfd1':'#eeeae2',-.015,room.id);
  for(const wall of design.exactGeometry.solidWallPolygons)polygon(wall.polygon,1.05,'#c7d0c5');
  // The source supplies aperture footprints, not window elevations. Keep these
  // as translucent cutaway markers; sourceInfo documents the height assumptions.
  for(const opening of design.exactGeometry.openings.filter(o=>o.type==='window')){
   const m=polygon(opening.polygon,.24,'#b8d4d3',.7);if(m){m.material=new THREE.MeshStandardMaterial({color:'#b8d4d3',transparent:true,opacity:.45,roughness:.3,side:THREE.DoubleSide});}
  }
 }else{
  polygon(design.envelope,0,'#ece8dc',-.02);
  for(const w of design.walls){const dx=(w.b[0]-w.a[0])/1000,dz=(w.b[1]-w.a[1])/1000,len=Math.hypot(dx,dz),angle=Math.atan2(dz,dx),height=Math.min(1.05,w.top/1000);let pos=0;const segments=[];for(const o of [...(w.openings??[])].sort((a,b)=>a.from-b.from)){if(o.from/1000>pos)segments.push([pos,o.from/1000]);pos=o.to/1000;}if(pos<len)segments.push([pos,len]);for(const [a,b]of segments){const m=box(0,0,b-a,w.thick/1000,height,'#c7d0c5');m.rotation.y=-angle;m.position.set(w.a[0]/1000+Math.cos(angle)*(a+b)/2,height/2,w.a[1]/1000+Math.sin(angle)*(a+b)/2);}}
 }
 for(const i of design.items){
  if(i.sourceGroup||i.detail&&i.id!=='kjl-rug')continue;
  const [x,z,xe,ze]=bounds(i).map(n=>n/1000),w=xe-x,d=ze-z,h=Math.min(i.h/1000,2.4),base=(i.z??0)/1000;
  const c=i.color??(i.name.includes('沙发')?'#aabdac':i.id.includes('bed')?'#d4ddcf':i.id.includes('piano')?'#425247':'#d7e0d6');
  if(i.id==='kjl-round-dining-table'){
   const top=new THREE.Mesh(new THREE.CylinderGeometry(w/2,w/2,.06,48),mat('#c6ad87'));top.position.set(x+w/2,base+h-.03,z+d/2);top.userData.id=i.id;scene.add(top);box(x+w/2-.05,z+d/2-.05,.1,.1,h-.06,'#bba58b',base,i.id);continue;
  }
  if(exact&&i.sourceFootprint)polygon(i.sourceFootprint,h,c,base,i.id);else box(x,z,w,d,h,c,base,i.id);
  if(i.id==='kjl-master-bed'||i.id==='kjl-guest-bed'){
   box(x+.07,z+.28,Math.max(.1,w-.14),Math.max(.1,d-.34),.11,'#f5f5ec',base+h,i.id);
   for(const offset of [.08,.54])box(x+w*offset,z+.07,w*.35,.24,.08,'#ffffff',base+h+.01,i.id);
  }
 }
 const render=()=>renderer.render(scene,camera);controls.addEventListener('change',render);const ro=new ResizeObserver(()=>{if(!host.clientWidth)return;camera.aspect=host.clientWidth/host.clientHeight;camera.updateProjectionMatrix();renderer.setSize(host.clientWidth,host.clientHeight);render();});ro.observe(host);const ray=new THREE.Raycaster(),pointer=new THREE.Vector2();let down;renderer.domElement.onpointerdown=e=>down=[e.clientX,e.clientY];renderer.domElement.onpointerup=e=>{if(!down||Math.hypot(e.clientX-down[0],e.clientY-down[1])>5)return;const r=renderer.domElement.getBoundingClientRect();pointer.set((e.clientX-r.left)/r.width*2-1,-(e.clientY-r.top)/r.height*2+1);ray.setFromCamera(pointer,camera);const hit=ray.intersectObjects(scene.children).find(h=>h.object.userData.id);if(hit)onSelect(hit.object.userData.id,design.rooms.some(r=>r.id===hit.object.userData.id)?'room':'item');};render();
 return ()=>{ro.disconnect();controls.dispose();const disposed=new Set();scene.traverse(o=>{o.geometry?.dispose();if(o.material&&!disposed.has(o.material)){disposed.add(o.material);o.material.dispose?.();}});renderer.dispose();host.replaceChildren();};
}
