// Sofa-facing elevation. Give the South (balcony) end the left side.
// The decorative fronts, plant shape, wheels and screen elevation are illustrative.
window.westView=(q,dims=true,prefix='west')=>{
 const base=1810,door=240,end=door+q.door-q.wall,c=door+q.tail,tv=c+2*q.w+q.gap
 const walnut='#533420',ink='#234739',paper='#fffaf0',rust='#a44324',id=prefix
 let s='<svg role="img" aria-label="从沙发看西墙。从左到右为窗帘、低柜与盆栽、两只叠放的斗柜和移动电视。" width="100%" style="display:block;height:auto" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 3620 2170">'
 const rect=(x,y,w,h,f,r=0)=>{s+='<rect x="'+x+'" y="'+y+'" width="'+w+'" height="'+h+'" rx="'+r+'" fill="'+f+'"/>'}
 const line=(d,stroke=ink,w=5,fill='none',more='')=>{s+='<path d="'+d+'" stroke="'+stroke+'" stroke-width="'+w+'" fill="'+fill+'" '+more+'/>'}
 const txt=(x,y,m,z=92,col=ink,angle=0)=>{s+='<text transform="translate('+x+' '+y+') rotate('+angle+')" font-size="'+z+'" fill="'+col+'" font-weight="600" text-anchor="middle" stroke="'+paper+'" stroke-width="18" paint-order="stroke" dy=".33em">'+m+'</text>'}
 const grad=(name,a,b)=>{s+='<defs><linearGradient id="'+id+name+'" x2="1" y2=".3"><stop stop-color="'+a+'"/><stop offset="1" stop-color="'+b+'"/></linearGradient></defs>'}
 const ref=name=>'url(#'+id+name+')'
 const measure=(a,b,y,text)=>{line('M'+a+' '+y+'H'+b+'M'+a+' '+(y-33)+'v66M'+b+' '+(y-33)+'v66');txt((a+b)/2,y,text)}
 grad('wall','#fff9ed','#efe6d6');grad('wood','#985d35','#603e2b');grad('screen','#364342','#131b1c')
 rect(0,0,3620,2170,paper,90)
 rect(door,195,2988,1615,ref('wall'))
 rect(end,195,392,1615,'#e4ddcc')
 rect(0,195,door,1615,'#dce9e1')
 rect(door,1730,2988,80,'#d1c3af')
 rect(0,base,3620,70,'#e9dcc9')
 for(let i=0;i<4;i++){
  const fold=q.curtain/4,x=door+fold*i
  line('M'+x+' 195l-4 1590q'+(fold/2)+' 20 '+fold+' 0L'+(x+fold-2)+' 195','#c4b6a4',4,i%2?'#d9cbbc':'#e8dece')
 }
 line('M'+end+' 195V1810','#9e7653',6,'none','stroke-dasharray="26 19"')
 s+='<g data-unit="three">'
 for(const [a,count] of q.stacks.entries())for(let b=1;b<=count;b++){
  s+='<g data-module="560x400x550" data-side="'+(a?'tv':'balcony')+'" transform="translate('+(c+a*q.w)+' '+(base-b*q.h)+')">'
  rect(0,0,q.w,q.h,walnut,7)
  rect(6,6,548,538,'#925f39',6)
  for(const j of [0,1]){
   s+='<g transform="translate(17 '+(j*261+16)+')">'
   rect(0,0,526,256,ref('wood'),3)
   for(let i=0;i<20;i++){
    const x=12+i*26.35,y=6+(j?i:19-i)*12.8
    const d='M0 '+y+'H'+x+(j?'V0':'V256')
    line(d,'#4e2d1b',10)
    line(d,'#c28d5f',4,'none','transform="translate(-4 -4)"')
   }
   s+='</g>'
  }
  s+='</g>'
 }
 s+='</g>'
 const px=c+q.w/2
 s+='<g data-plant="balcony" transform="translate('+px+' '+(base-q.h)+')">'
 for(const [dx,h,rot] of [[-86,205,-57],[104,233,47],[-55,286,-23],[58,290,39],[4,330,-8],[34,215,56],[-97,258,-33]]){
   line('M0 -98Q'+(dx*.45)+' -211 '+dx+' -'+h,'#455737',7)
   s+='<ellipse cx="'+dx+'" cy="-'+h+'" rx="26" ry="55" transform="rotate('+rot+' '+dx+' -'+h+')" fill="'+(dx>0?'#486147':'#76874e')+'"/>'
 }
 line('M-83 -145H83L64 -7Q0 3 -64 -7Z','#934726',5,'#c96938')
 rect(-87,-150,174,24,'#9d4728',10)
 s+='</g>'
 s+='<g transform="translate('+tv+' 0)">'

 rect(0,256,1720,1447,ref('wood'),28)
 rect(28,300,1664,940,'#121616',15)
 rect(44,316,1632,908,ref('screen'),8)
 line('M52 324H520L157 1216H52Z','none',0,'#ffffff09')
 line('M610 324H704L335 1216H245Z','none',0,'#ffffff08')
 rect(40,1290,1640,305,'#3b2b21',9);rect(104,1511,1510,18,'#9b6d50')
 rect(140,1365,356,123,'#2b3030',20);rect(749,1360,490,122,'#202524',28)
 rect(1324,1322,110,173,'#ece5d4',10)
 for(const x of [92,1506]){rect(x,1703,114,36,'#493f34');rect(x+8,1733,98,77,'#303430',30)}
 s+='</g>'
 if(dims){
   measure(door,end,105,'原墙 2988')
   measure(c,c+1120,2000,'560 + 560')
   measure(tv,tv+1720,2000,'电视车 1720')
   const ax=110
   line('M'+ax+' 710v1100m-28 0h56M'+(ax-28)+' 710h56')
   txt(ax,1260,'高 1100',88,ink,-90)
   const low=c+q.w-60
   line('M'+low+' 710v550m-26 0h52M'+(low-26)+' 710h52',ink,4)
   txt(low,985,'高差 550',76,ink,-90)
   line('M'+(c+q.w/2)+' 770v60',ink,4)
   txt(c+q.w/2,707,'低柜 550',76)
   if(q.over>0){
    line('M'+end+' 244h'+q.over+'M'+end+' 205v78M'+(end+q.over)+' 205v78',rust,8)
    txt(end+Math.max(241,q.over+57),650,'出墙端 '+q.over,78,rust,-90)
   }else{
    rect(c,base-q.h,-q.spare,q.h,'#da673485')
    txt(3380,860,'帘位差 '+(-q.spare),82,rust,-90)
   }
 }
 return s+'</svg>'
}
