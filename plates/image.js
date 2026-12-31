import {frame} from './catalog.js?v=room42'
export const titles={eye:'站立视角',front:'正立面',inside:'内部',use:'使用时',size:'尺寸'}
export const modes=v=>Object.keys(titles).filter(k=>k==='inside'?v.inside:k==='use'?v.action:true)
export const path=(v,k)=>'plates/images/'+(v.base||v.id)+'-'+(k==='size'?'front':k)+'.webp'
export const segments=v=>v.parts.map(([n,k])=>k+' '+n).join('　')
export function marks(v){
 const f=frame(v),sc=1600/f.width,l=800-v.w*sc/2,r=1600-l,y=905-v.height*sc
 const line=(x,y,X,Y)=>'<path d="M'+x+' '+y+' L'+X+' '+Y+'"/>'
 const label=(x,y,t)=>'<text x="'+x+'" y="'+y+'">'+t+'</text>'
 const bar=(x,y)=>line(x-6,y+9,x+6,y-9)
 let lines=line(l,943,r,943)+line(l,38,r,38),nums=label(800,51,v.w+' mm')
 let a=l
 for(const [n] of v.parts){
  lines+=line(a,909,a,953)+bar(a,943)
  if(n*sc>66)nums+=label(a+n*sc/2,986,n)
  a+=n*sc
 }
 lines+=line(r,909,r,953)+bar(r,943)
 for(const i of [l,r])lines+=line(i,23,i,85)+bar(i,38)
 const x=l-66
 lines+=line(x,y,x,905)
 for(const t of [y,905])lines+=line(x-12,t,l,t)+bar(x,t)
 nums+=label(x,(y+905)/2+12,v.height)
 return '<svg viewBox="0 0 1600 1000" aria-hidden="true"><g fill="none" stroke="#843315" stroke-width="3">'+lines+'</g><g fill="#692e17" stroke="#fffaf1" stroke-width="13" stroke-linejoin="round" paint-order="stroke" font-family="Arial,sans-serif" font-size="38" font-weight="600" text-anchor="middle">'+nums+'</g></svg>'
}
export function image(v,k,lazy=false){
 return '<span class="plate"><img '+(lazy?'loading="lazy" ':'')+'draggable="false" src="'+path(v,k)+'" alt="'+v.title+' · '+titles[k]+'">'+(k==='size'?marks(v):'')+'</span>'
}
