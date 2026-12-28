// All coordinates follow the current 65S plan. Two equal 150 mm side leaves fold off a 1200 mm circle.
function layout(depth=400,shape='long',bench='park',seat='eat',anchor='rim',orientation='wall'){
 const round=shape==='open',w=shape==='long'?900:1200,h=shape==='wide'?900:1200
 const edge=4360+depth,x=anchor==='center'?5860:edge+600+w/2,y=2880
 const west=x-w/2,east=x+w/2,north=y-h/2,south=y+h/2
 const b=7220-({park:150,down:150,out:300,play:650,rise:800})[bench],top=bench==='down'?3398:2998
 const chair=seat==='eat'?500:300
 const L=[[5908,-924,6558,1556],[4360,1680,edge,3180],[4324,4023,4859,5743],
   [west-chair,y-225,west,y+225],[x-225,south,x+225,south+chair]]
 const R=[[7470,390,7870,2350],[7220,2500,7870,4050],[b,top,b+300,top+554],[6870,4200,7870,6600]]
 // Orientation tests in the fixed folded-table scene, distinct from bench-use controls.
 if(orientation==='cross'){
   R[1]=[6320,3400,7870,4050]
   R[2]=[6818,3250,7372,3550]
 }else if(orientation==='end'){
   R[1]=[7220,2750,7870,4300]
   R[2]=[7268,2400,7822,2700]
   R[3]=[6870,4350,7870,6750]
 }
 const r=600,cut=450,q=Math.sqrt(r*r-cut*cut)
 // Exact projection on the circular arc, straight chord or its endpoint.
 function nearest(px,py){
   const u=Math.abs(px-x),v=Math.abs(py-y),d=Math.hypot(u,v)||1
   let dx=u*r/d,dy=v*r/d
   if(shape==='long' && dx>cut){dx=cut;dy=Math.min(v,q)}
   if(shape==='wide' && dy>cut){dx=Math.min(u,q);dy=cut}
   return [x+(px<x?-dx:dx),y+(py<y?-dy:dy)]
 }
 function distance(px,py){
   const [m,n]=nearest(px,py)
   if(Math.hypot(px-x,py-y)<r&&px>west&&px<east&&py>north&&py<south)
     return Math.max(Math.hypot(px-x,py-y)-r,west-px,px-east,north-py,py-south)
   return Math.hypot(px-m,py-n)
 }
 const bx=R[2][0],by=Math.max(y,R[2][1])
 const from=nearest(bx,Math.min(by,R[2][3])),stool=Math.round(distance(bx,Math.min(by,R[2][3])))
 // Exact eastern edge of the table expanded by the walking radius.
 function boundary(v,rad){
   if(v>h/2+rad)return -Infinity
   const cap=(dy)=>Math.sqrt(Math.max(0,rad**2-dy**2))
   if(shape==='long'){
     if(v<=q)return x+cut+rad
     if(v<=q*(1+rad/r))return x+cut+cap(v-q)
   }
   if(shape==='wide'&&v>cut*(1+rad/r))return x+q+cap(v-cut)
   return x+Math.sqrt(Math.max(0,(r+rad)**2-v**2))
 }
 const arc=round?'M -600 0 A600 600 0 1 1 600 0 A600 600 0 1 1 -600 0 Z':
   'M -450 '+(-q)+' A600 600 0 0 1 450 '+(-q)+' V '+q+' A600 600 0 0 1 -450 '+q+' Z'
 const gap=west-edge,body=Math.round(distance(R[1][0],Math.max(y,R[1][1])))
 const mark=orientation==='cross'?[L[4][2],3700,R[1][0],3700]:orientation==='end'?[east,y,R[1][0],y]:[...from,b,top]
 // Test the complete curved route with circular footprints. Sample at 5 mm in Y.
 // Only a verified polyline is returned. Distance to obstacles is 1-Lipschitz.
 const dist=(a,c)=>Math.min(distance(a,c),...[...L,...R].map(([l,u,r,v])=>Math.hypot(Math.max(0,l-a,a-r),Math.max(0,u-c,c-v))))
 function route(size){
   const points=[],rad=size/2+5
   const extra=dy=>Math.sqrt(rad*rad-dy*dy)
   for(let yy=1200;yy<=4600;yy+=5){
     let lo=4360+rad,hi=7870-rad
     for(let [l,u,r,v] of L){
       const dy=Math.max(u-yy,0,yy-v)
       if(dy<=rad)lo=Math.max(lo,r+extra(dy))
     }
     lo=Math.max(lo,boundary(Math.abs(yy-y),rad))
     for(let [l,u,r,v] of R){
       const dy=Math.max(u-yy,0,yy-v)
       if(dy<=rad)hi=Math.min(hi,l-extra(dy))
     }
     if(lo>hi)return null
     const target=yy<=2100?7014:yy<=3600?7014-(yy-2100)*.23:6669-(yy-3600)*.77
     points.push([Math.min(hi,Math.max(lo,target)),yy])
   }
   for(let i=1;i<points.length;i++){
     const [a,c]=points[i-1],[e,f]=points[i],n=Math.ceil(Math.hypot(e-a,f-c)/5)
     for(let j=0;j<=n;j++)if(dist(a+(e-a)*j/n,c+(f-c)*j/n)<size/2+2.51)return null
   }
   return points
 }
 let lane=0,path=null
 for(const size of (orientation==="end"?[900,850,800,700,600]:[800,700,600])){if(size<=Math.min(body,stool)&&(path=route(size))){lane=size;break}}
 return {orientation,mark,arc,q,x,y,w,h,west,east,north,south,gap,body,stool,edge,b,top,from,round,L,R,lane,path}
}
if(typeof module!=='undefined')module.exports=layout
