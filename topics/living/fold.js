// All coordinates follow the current 65S plan. Rectangular folded envelopes are conservative.
function layout(depth=400,shape='long',bench='park',seat='eat',anchor='rim'){
 const round=shape==='open',w=shape==='long'?900:1200,h=shape==='wide'?900:1200
 const edge=4360+depth,x=anchor==='center'?5860:edge+600+w/2,y=2880
 const west=x-w/2,east=x+w/2,north=y-h/2,south=y+h/2
 const b=7220-({park:150,down:150,out:300,play:650,rise:800})[bench],top=bench==='down'?3398:2998
 const chair=seat==='eat'?500:300
 const L=[[5908,-924,6558,1556],[4360,1680,edge,3180],[4324,4023,4859,5743],
   [west-chair,y-225,west,y+225],[x-225,south,x+225,south+chair]]
 const R=[[7470,390,7870,2350],[7220,2500,7870,4050],[b,top,b+300,top+554],[6870,4200,7870,6600]]
 const d=Math.hypot(b-x,top-y)
 const from=round?[x+(b-x)*600/d,y+(top-y)*600/d]:[east,Math.min(top,south)]
 const stool=Math.round(round?d-600:top<=south?b-east:Math.hypot(b-east,top-south))
 const gap=west-edge,body=7220-east
 // Test the complete curved route with circular footprints. Sample at 5 mm in Y.
 // Only a verified polyline is returned. Distance to obstacles is 1-Lipschitz.
 const dist=(a,c)=>Math.min(round?Math.hypot(a-x,c-y)-600:Infinity,...[...L,...R,...(round?[]:[[west,north,east,south]])].map(([l,u,r,v])=>Math.hypot(Math.max(0,l-a,a-r),Math.max(0,u-c,c-v))))
 function route(size){
   const points=[],rad=size/2+5
   const extra=dy=>Math.sqrt(rad*rad-dy*dy)
   for(let yy=1200;yy<=4600;yy+=5){
     let lo=4360+rad,hi=7870-rad
     for(let [l,u,r,v] of L.concat(round?[]:[[west,north,east,south]])){
       const dy=Math.max(u-yy,0,yy-v)
       if(dy<=rad)lo=Math.max(lo,r+extra(dy))
     }
     if(round && Math.abs(yy-y)<=600+rad)lo=Math.max(lo,x+Math.sqrt((600+rad)**2-(yy-y)**2))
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
 for(const size of [800,700,600]){if(size<=Math.min(body,stool)&&(path=route(size))){lane=size;break}}
 return {x,y,w,h,west,east,north,south,gap,body,stool,edge,b,top,from,round,L,R,lane,path}
}
if(typeof module!=='undefined')module.exports=layout
