// One reading bar across the original, independently authored plan pages.
// Preserve the page's own controls, URL state and print layout.
(() => {
  const site = window.designDirectory
  if (!site) return
  const root = new URL('./',document.currentScript.src)
  const path = location.pathname.slice(root.pathname.length).replace(/\/$/,'/index.html')
  const absolute = value => new URL(value,root).href
  const link = (href,name,cls='') => '<a class="'+cls+'" href="'+absolute(href)+'">'+name+'</a>'
  const index = hash => 'index.html'+hash
  const round = Number(path.match(/^round(\d+)\.html$/)?.[1] || ({'plans.html':1,'zoning.html':2}[path]))
  const chapter = site.groups.find(g=>g.items.some(i=>i.path.split(/[?#]/)[0]===path))
  const current = path==='current.html'
  const entry = !current && chapter?.items.find(i=>i.path.split(/[?#]/)[0]===path)
  const historical = round || /^round54-/.test(path)
  const old = document.querySelector('.folio-bar,.sitehead') ||
    (['robe65.html','topics/living/fold.html'].includes(path) ? document.querySelector('nav') :
     document.querySelector('header:not([data-previous-ui])'))
  const replace = old && !old.querySelector('h1,button,input,select,form') && old.querySelector('a[href*="index.html"],a[href="./"]')
  const context = current ? '全屋图' : round ? '第 '+round+' 轮' : chapter?.name||'设计专题'
  const parent = round ? '#r'+round : chapter ? site.url(chapter.id) : '#topics'
  const room = chapter?.room || 'all'
  const title = current ? '<b>全屋图</b>' :
    link(index(parent),'<span class="long">'+(round?'历轮方案 · ':'设计专题 · ')+'</span>'+context,'crumb')
  const logo = '<svg viewBox="0 0 44 42" aria-hidden="true"><path fill="#b9522c" d="M2 40V21a20 20 0 0 1 40 0v19H31V22a9 9 0 0 0-18 0v18Z"/><path fill="#244c40" d="M16 40V23a6 6 0 0 1 12 0v17Z"/></svg>居所志'
  const host = document.createElement('div')
  host.setAttribute('data-reading-bar','')
  const shadow = host.attachShadow({mode:'open'})
  const plateRoom=path.includes('toshiba-compare')?'dining':path.includes('robe-cart')?'change':room
  const plateScheme=new URLSearchParams(location.search).get('scheme')==='A'||path.endsWith('/kitchen.html')?'A':'B'
  const plateLink='current.html?scheme='+plateScheme+'&view=plan&lens=front#'+plateRoom
  const panes = [
    ['首页','index.html'],['全屋图','current.html'],[(site.rooms[plateRoom]||'全屋')+'立面',plateLink],['设计专题',index('#topics')],
    ['历轮方案',index('#archive')],['图册与影像',index('#extras')],['全部更新',index('#updates')],
    ['我的收藏',index('#saved')],['工作台',index('#work')]
  ]
  const adjacent = n=>n===1?'plans.html':n===2?'zoning.html':'round'+n+'.html'
  const tools = document.createElement('div')
  tools.className='tools'
  if(round){
    if(round>1)tools.innerHTML+=link(adjacent(round-1),'‹ 上一轮')
    if(round<site.lastRound)tools.innerHTML+=link(adjacent(round+1),'下一轮 ›')
  }
  // Copy contextual links such as historic plan parameters, specialty PDFs and tables.
  // Keep the same destination in the menu even when the small screen omits the shortcut.
  const secondary = document.createElement('div')
  secondary.className='jump'
  const taken = new Set()
  const key = value=>{
    const u=new URL(value,location.href)
    u.searchParams.delete('v')
    return u.href
  }
  const primary = current ? index('#updates') :
    ['topics/living/kitchen-15.html','topics/living/kitchen-16.html'].includes(path) ? 'current.html?scheme=B&view=plan&dims=1#kitchen' : site.plan(room)
  taken.add(key(absolute(primary)))
  for(const a of tools.querySelectorAll('a'))taken.add(key(a.href))
  const local=replace?[...old.querySelectorAll('a[href]')]:[]
  for(const a of local){
    if(a.pathname===root.pathname+'index.html'||taken.has(key(a.href)))continue
    const copy = a.cloneNode(false)
    copy.removeAttribute('class')
    copy.removeAttribute('id')
    copy.removeAttribute('style')
    copy.textContent=a.textContent.trim()
    if(!copy.textContent)continue
    if(/\.pdf$/i.test(a.pathname))copy.className='pdf'
    if(a.pathname===root.pathname+'current.html' && new URL(a.href).searchParams.has('opt')){
      copy.textContent='全屋现状'
      secondary.append(copy)
      continue
    }
    taken.add(key(a.href))
    if(!copy.className)secondary.append(copy.cloneNode(true))
    if(copy.className==='pdf'&&!round)copy.textContent='图册 ↓'
    if(!copy.className) copy.className='extra'
    tools.append(copy)
  }
  if(!round && entry?.pdf && !taken.has(key(absolute(entry.pdf))))tools.insertAdjacentHTML('beforeend',link(entry.pdf,'图册 ↓','pdf'))
  const badge = current ? '' : historical?'历轮存档':entry?.label || (chapter?.id==='kitchen'?'早期对照':'')
  shadow.innerHTML=`
  <style>
    :host{display:block;color:#23483c;font:500 14px/1.5 -apple-system,BlinkMacSystemFont,"PingFang SC",sans-serif;text-align:left;letter-spacing:normal}
    *{box-sizing:border-box}
    a,button{color:inherit;text-decoration:none;white-space:nowrap;display:inline-flex;align-items:center;justify-content:center;min-height:40px}
    a:hover,button:hover{color:#9d431f}
    :focus-visible{outline:2px solid #aa4925;outline-offset:2px}
    button{cursor:pointer;font:inherit;background:none;border:0;padding:0}
    nav{width:min(1180px,92vw,100%);margin:0 auto 16px;padding:10px 0;display:flex;align-items:center;gap:18px;border-bottom:1px solid #dbd9cd}
    .home{gap:8px;font:700 21px/1.2 "Songti SC",serif;letter-spacing:.05em}
    svg{width:32px;height:32px}
    .trail,.tools,.end,.row{display:flex;align-items:center;gap:18px;flex-wrap:wrap}
    .trail{gap:12px;margin-right:auto}
    .trail:before{content:"/";color:#b1aa99}
    .long{margin-right:4px}
    em{font-family:inherit;font-size:12px;font-style:normal;background:#efe6d7;color:#8a4125;padding:3px 8px;border-radius:3px}
    .end{flex-wrap:nowrap}
    #directory{background:#23483c;color:white;gap:6px;padding:0 14px;border-radius:6px;min-height:36px}
    #directory svg{width:16px;height:16px}
    dialog{padding:24px;color:#24473d;background:#faf8f2;border:none;border-radius:12px;width:min(490px,94vw);max-height:90dvh;overscroll-behavior:contain}
    dialog::backdrop{background:rgba(21,35,30,.45)}
    dialog .row{justify-content:space-between;font-size:21px}
    dialog .row button{width:40px}
    dialog a{white-space:normal;text-align:center;background:#fffdf8;border:1px solid #e1ddd2;border-radius:5px;padding:7px 4px}
    .jump{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:6px;margin-top:7px}
    summary{font-size:15px;cursor:pointer;font-weight:600;padding:13px 0}
    details{border-top:1px solid #dcd9cc;margin-top:2px}
    details:first-of-type{margin-top:17px}
    details .jump{margin:0 0 14px}
    summary::marker{color:#a84b26}
    h3{font-size:14px;margin:16px 0 6px;color:#984724}
    @media(max-width:1040px){.extra,em{display:none}nav,.end,.tools{gap:12px}}
    @media(max-width:820px){.long{display:none}.home{font-size:18px}.trail{gap:7px}nav{font-size:13px}}
    @media(max-width:690px){
      nav{flex-wrap:wrap;gap:0 7px;margin-bottom:12px;padding:6px 0}
      .tools{order:4;flex-basis:100%;justify-content:flex-end;gap:15px;max-width:100%}
      .tools[data-book]{order:0;flex-basis:auto;margin-left:0;margin-right:3px}
      .tools a{min-height:33px}.tools a:first-child:not(.pdf){margin-right:auto}
      .tools .pdf{margin-left:0}
      .home{gap:5px;font-size:17px}svg{width:27px;height:27px}
      .end{gap:10px}.end .long{display:none}#directory{padding:0 9px;min-height:34px}
      dialog{padding:16px;font-size:13px}
    }
    @media(max-width:374px){.tools[data-book]{flex-basis:100%;order:4}}
    @media(max-width:365px){.end{gap:7px}#directory svg{display:none}.trail{gap:4px}}
    @media print{:host{display:none!important}}
  </style>
  <nav aria-label="站点导航">${link('index.html',logo,'home')}<div class="trail">${title}${badge?'<em>'+badge+'</em>':''}</div>
    <div class="end">
      ${link(primary,current?'更新记录':(site.rooms[room]||'全屋')+'图')}
      ${link('index.html#search','搜索','long')}
      <button id="directory" aria-haspopup="dialog"><svg viewBox="0 0 20 20" aria-hidden="true"><path d="M1 4h18M1 10h18M1 16h18" stroke="currentColor" fill="none" stroke-width="2"/></svg>目录</button>
    </div>
  </nav>
  <dialog aria-label="全站目录">
    <div class="row"><b>全站目录</b><button aria-label="关闭目录">×</button></div>
    <div class="jump">${[...panes,['全站搜索','index.html#search']].map(([label,href])=>link(href,label)).join('')}</div>
    <h3>全屋方案</h3>
    <div class="jump">${link('current.html?scheme=A&view=plan#all','A · U 型')}${link('current.html?scheme=B&view=plan#all','B · 一字型')}${link('current.html?scheme=compare&view=plan#all','同尺对照')}${link('schemes.pdf','全屋图册 ↓')}</div>
    <details><summary>按专题找方案</summary>
    <div class="jump">${site.groups.map(g=>link(index(site.url(g.id)),g.name)).join('')}</div>
    </details><details><summary>按空间看图</summary>
    <div class="jump">${site.spaces.map(([id,name])=>link(site.plan(id),name)).join('')}</div>
  </details></dialog>`
  const dialog=shadow.querySelector('dialog')
  if(current){
    // The reader has a second room picker in the shared site menu. Keep its
    // destinations aligned even for a middle-click or when opening a new tab.
    const destinations=[...shadow.querySelectorAll('a')].map(a=>[a,new URL(a.href)])
    function syncReader(){
      const scheme=document.body.dataset.scheme
      if(!['A','B','compare'].includes(scheme))return
      const incoming=new URLSearchParams(location.search)
      for(const [a,origin] of destinations){
        const target=new URL(origin)
        if(target.pathname===root.pathname+'index.html'){
          target.searchParams.set('scheme',scheme)
        }else if(target.pathname===root.pathname+'current.html'&&!origin.searchParams.has('scheme')){
          target.searchParams.set('scheme',scheme)
          for(const key of ['focus','bath','privacy','opening','cabinet','desks','rest','ward','scene','table','sofa','tvshift','drape','seat','fold','beams','route','dims','lens','depth','length','south','tea']){
            if(incoming.has(key))target.searchParams.set(key,incoming.get(key))
          }
        }else continue
        a.href=target.href
      }
    }
    document.addEventListener('room-url',syncReader)
    document.addEventListener('house-view',syncReader)
    dialog.addEventListener('click',e=>{
      const a=e.target.closest('a')
      if(!a||e.ctrlKey||e.metaKey||e.altKey||e.shiftKey||a.pathname!==location.pathname)return
      const to=new URL(a.href)
      if(to.searchParams.get('scheme')!==document.body.dataset.scheme||!site.rooms[to.hash.slice(1)])return
      e.preventDefault()
      location.hash=to.hash
    })
    syncReader()
  }
  if(tools.children.length){
    shadow.querySelector('.end').before(tools)
    if(!round && tools.querySelector('.pdf'))tools.setAttribute('data-book','')
  }
  if(secondary.children.length){
    dialog.insertAdjacentHTML('beforeend','<h3>本页相关</h3>')
    dialog.append(secondary)
  }
  shadow.querySelector('#directory').onclick=()=>dialog.showModal()
  dialog.querySelector('button').onclick=()=>dialog.close()
  dialog.addEventListener('click',e=>{
    const r=dialog.getBoundingClientRect()
    if(e.target.closest('a')||(e.target===dialog&&(e.clientX<r.left||e.clientX>r.right||e.clientY<r.top||e.clientY>r.bottom)))dialog.close()
  })
  if(replace){
    const style=document.createElement('style')
    style.textContent='@media screen{html body [data-site-original]{display:none!important}}@media print{[data-reading-bar]{display:none!important}}'
    document.head.append(style)
    old.before(host)
    old.setAttribute('data-site-original','')
  }else document.body.prepend(host)
})()
