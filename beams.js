// Position references from the original traced plan, plus the separate room divider
// recorded in rounds 49–51. All coordinates and underside clearances are mm.
// A polyline is a trace, not a surveyed centre, designed width or structural extent.
window.planBeams=(()=>{
  const refs=[
    {key:'centre',label:'客餐厅中央',short:'中央',height:2368,ceiling:2753,
      points:[[3710,3060],[7870,3060]],mark:[6650,3060],note:'从 L 柱附近往东，未向西接到次卧。'},
    {key:'main',label:'主卧北侧',short:'主卧',height:2458,ceiling:2758,
      points:[[0,5510],[4500,5510]],mark:[2200,5510],note:'从次卧方向来，经过原主卧北边。'},
    {key:'balcony',label:'南阳台门口',short:'阳台口',height:2376,
      points:[[4230,7330],[7870,7330]],mark:[5650,7330],note:'门口梁底，与客餐厅中央梁分开记录。'},
    {key:'guest',label:'次卧原两房分界',short:'次卧',height:null,
      points:[[0,2962],[2400,2962]],mark:[856,2962],note:'梁已确认存在。沿用原墙参考线，东端未量。'},
    {key:'spine',label:'厨卫至主卧东侧纵梁',short:'纵梁',height:null,
      points:[[4390,-1574],[4300,2900],[4180,5500],[4230,8391]],mark:[4248,4000,-90],note:'沿手绘走向连线，分段和转折位置待复尺。'}
  ]
  function hits(points,[x,y,X,Y]){
    return points.slice(1).some(([b,d],i)=>{
      const [a,c]=points[i]
      let lo=0,hi=1
      for(const [p,q,m,n] of [[a,b,x,X],[c,d,y,Y]]){
        if(p===q){if(p<m||p>n)return false;continue}
        const l=(m-p)/(q-p),r=(n-p)/(q-p)
        lo=Math.max(lo,Math.min(l,r));hi=Math.min(hi,Math.max(l,r))
      }
      return lo<hi
    })
  }
  function layer(key,clip,em,dims){
    const list=refs.filter(b=>hits(b.points,clip))
    const unit=key==='all'?200:Math.min(em,145)
    let lines='',tags=''
    for(const b of list){
      const path='M'+b.points.map(p=>p.join(' ')).join('L')
      const color=b.height?'#593d87':'#80466e'
      const dash=(b.height?[.62,.22]:[.22,.27]).map(k=>k*unit).join(' ')
      const line='<path d="'+path+'" fill="none"'
      lines+='<g data-beam="'+b.key+'"><title>'+b.label+' · '+(b.height?(dims?'梁底 '+b.height:'有梁底记录'):'梁底待量')+'</title>'+
        line+' stroke="#fffbf2" stroke-width="'+unit*.36+'" stroke-opacity=".9"/>'+
        line+' stroke="'+color+'" stroke-width="'+unit*.23+'" stroke-dasharray="'+dash+'"/></g>'
      // Keep the local drawings free of labels over door arcs and dimension chains.
      if(key!=='all')continue
      const [x,y,angle=0]=b.mark
      const height=dims?(b.height?' '+b.height:' 待量'):''
      const width=unit*(b.short.length+(height?3.15:.75))
      tags+='<g transform="translate('+x+' '+y+')rotate('+angle+')"><rect x="'+(-width/2)+'" y="'+(-unit*.71)+'" width="'+width+'" height="'+(unit*1.42)+'" rx="'+(unit*.3)+'" fill="'+color+'" stroke="#fffaf1" stroke-width="12"/><text text-anchor="middle" dy=".34em" font-weight="660" font-size="'+unit+'" fill="#fff">'+b.short+height+'</text></g>'
    }
    return {lines:'<g class="beamLines" pointer-events="none">'+lines+'</g>',labels:'<g class="beamTags" pointer-events="none">'+tags+'</g>',list}
  }
  function summary(list,key){
    if(!list.length)return '<p>当前选区没有已标注的梁线。未标出的部分仍需现场核对。</p>'
    const items=list.map(b=>'<li><span class="beamSwatch'+(b.height?'':' pending')+'"></span><span>'+b.label+'</span><b>'+(b.height||'梁底待量')+'</b></li>').join('')
    const changes=list.filter(b=>b.ceiling).map(b=>b.label+'净高 '+b.ceiling+'，梁底低 '+(b.ceiling-b.height))
    return '<div class="beamHeading"><strong>梁底净高</strong><span>现状地面起算 · mm</span></div><ul>'+items+'</ul>'+
      (changes.length?'<p>'+changes.join('。')+'。</p>':'')+
      '<p>虚线仅示走向，线宽不代表梁宽。'+(['all','guest','hall'].includes(key)?'次卧梁与客餐厅中央梁分开标。':'')+'</p>'+
      (['all','hall'].includes(key)?'<p>走廊另记 2255，位置未确认，暂不落图。</p>':'')
  }
  return {refs,layer,summary}
})()
