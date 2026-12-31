import {views} from './catalog.js?v=room42'
// 平面仍用原来的房间热区，切到“点家具”时才把物件提到房间之前。
export const near={
 all:['entry','kitchen','dining','living','wash','main','guest','balcony'],
 entry:['kitchen','dining','living'],kitchen:['utility','dining','entry'],
 utility:['wash','kitchen','change'],hall:['wash','main','guest','living'],
 dining:['kitchen','living','entry','hall'],living:['dining','balcony','hall','main'],
 balcony:['living','dining'],main:['hall','living','guest'],guest:['hall','wash','main'],
 wash:['utility','hall','change','shower','basin','toilet'],
 basin:['change','toilet','hall','shower'],toilet:['basin','change','utility'],
 change:['shower','basin','utility','guest'],shower:['change','basin','utility']
}
export const nick={cook:'北排操作台',island:'万能台 · 柜面',stools:'双人吧位',cookA:'北排灶台',prepA:'洗切与纵台',tower:'高柜与冰箱',coffee:'餐边柜与冰箱',sideA:'餐边柜',table:'餐桌与四椅',round:'折叠圆桌',entry:'玄关柜',entryA:'玄关柜',arrival:'入户望阳台',barSeat:'坐吧台看厨房',sofaSeat:'坐沙发看电视',barBack:'餐桌看吧台',laundryA:'洗烘与清洁',laundryB:'洗烘柜',eastA:'钢琴与沙发',eastB:'钢琴与沙发',tvA:'电视车与斗柜',tvB:'电视车与斗柜',ward:'衣柜',bed:'床与梳妆台',closet:'北柜',fold:'侧翻床',sinkA:'洗漱台',sinkB:'洗漱与清洁',robe:'生活柜与车',hall:'门前与帘轨',bath:'淋浴与浴缸',wc:'独厕',south:'阳台与帘盒'}
export function regions(opt){
 const s=opt.scheme,b=s==='B',fr=window.fixedDiningB,sofa=sofaFit(opt),piano=pianoFit(opt),tv=westFit(opt)
 const k=coldLine(opt.cold||'inside'),dw=diningWall(opt,k),bar=drinkStation(k,opt.bar,dw,opt),meal=mealFit(opt)
 const d=bathGain(currentGeometry(opt).alt,dw)
 const data=[],add=(id,box,label)=>{if(box)data.push({id,box,label:label||nick[id]})}
 const l=houseSchemes.layout
 if(b){
  let x=l.north[0]
  l.cuts.forEach((w,i)=>{add('cook',[x,-1574,x+w,-924],['灶左出餐','K10 灶面','切配与洗碗机','大水槽','水槽余边'][i]);x+=w})
  add('island',[4360,-24,5158,576],'万能台 · 微波炉预留格与抽屉')
  add('island',[5158,-24,5758,576],'万能台 · 160 L 消毒柜')
  add('island',l.rack,'电器架 · 朝北')
  add('stools',l.cups,'杯架 · 朝东')
  add('stools',[4760,576,5758,826],'吧台腿位')
  for(const x of l.stools)add('stools',[x-200,meal.sy-200,x+200,meal.sy+200],'吧凳')
  add('coffee',fr.fridge,'600 L 法式冰箱')
 }else{
  add('cookA',[4360,-1574,6558,-924]);add('prepA',[5908,-924,6558,k.end])
  add('tower',[4360,-124,4960,606],'电器柜')
  if(!k.outside)add('tower',[4360,k.fridge,4960,k.fridge+850],'冰箱')
 }
 if(!bar.clear)add(b?'coffee':'sideA',[bar.back,bar.top,bar.edge,bar.bottom],'餐边柜')
 add(b?'table':'round',[meal.west,meal.north,meal.east,meal.south],'餐桌')
 for(const r of meal.seats)add(b?'table':'round',r,'餐椅')
 add('laundry'+s,[2190,-1574,b?3490:4290,-924])
 add(b?'entry':'entryA',[7470,0,7870,b?l.entryEnd:2075])
 add('east'+s,[piano.front,piano.top,piano.rear,piano.bottom],'钢琴')
 add('east'+s,[piano.left,piano.north,piano.left+piano.bench,piano.north+piano.span],'琴凳')
 add('east'+s,[sofa.front,sofa.top,sofa.back,sofa.bottom],'沙发')
 add('east'+s,teaFit(opt),'移动茶几')
 add('tv'+s,[tv.left,tv.start,tv.left+535,tv.end],'电视车')
 add('tv'+s,[tv.left,tv.top,tv.right,tv.bottom],'斗柜')
 add('ward',[3574,4427,4174,8367])
 add('bed',[0,5870,2090,7680],'主卧床')
 add('bed',[0,7696,420,8376],'梳妆台')
 add('fold',[200,opt.fold?4930:3530,2350,5380])
 add('closet',d.ward);add('bath',d.tub,'浴缸');add('bath',d.wet,'淋浴')
 add('wc',d.bowl,'坐便器');add('sink'+s,d.sink);add('robe',d.cab);add('robe',d.cart,'洗衣推车')
 add('hall',[1450,1520,2170,1890],'次卧门前帘线')
 add('south',[4294,7271,7870,8443])
 return data
}
const ns='http://www.w3.org/2000/svg'
export function bindPlan(host,opt,enabled){
 for(const svg of host.querySelectorAll('svg')){
  const g=svg.querySelector('g[clip-path]');if(!g||!g.querySelector('.part,.zone')&&!svg.getAttribute('aria-label')?.includes('平面'))continue
  const scheme=svg.closest('[data-drawing]')?.dataset.drawing||svg.getAttribute('aria-label')?.match(/方案 ([AB])/)?.[1]||opt.scheme
  if(!['A','B'].includes(scheme))continue
  const all=opt.room==='all'||opt.room==='wash'
  const list=views(opt.room,scheme),data=regions({...opt,scheme}).filter(t=>list.some(v=>v.id===t.id)||['living','dining','kitchen','entry','balcony'].includes(opt.room)&&['table','island','coffee','stools','entry','entryA','east'+scheme,'round','sideA','tv'+scheme].includes(t.id))
  g.querySelector('.pickLayer')?.remove()
  for(const a of g.querySelectorAll('.part')){
   const [x,z,r,y]=a.querySelector('path').getAttribute('d').match(/-?[\d.]+/g).map(Number)
   const name=a.getAttribute('aria-label').split('　')[0]
   if(/墙厚|至|通道|转角|门洞|余量|预留线|墙端|前沿|地毯|试余|柜前|过道|走道|桌面至|通行|门线/.test(name))continue
   const t=data.findLast(t=>{const [l,top,right,bot]=t.box;return (x+r)/2>=l&&(x+r)/2<=right&&(z+y)/2>=top&&(z+y)/2<=bot})
   if(t){a.dataset.piece=t.id;a.dataset.option=scheme}
  }
  if(all&&!enabled)continue
  const layer=document.createElementNS(ns,'g');layer.setAttribute('class','pickLayer')
  const clip=g.getAttribute('clip-path').slice(5,-1)
  const range=svg.querySelector('[id="'+clip+'"] path')?.getAttribute('d').match(/-?[\d.]+/g).map(Number)
  for(const t of data){
   const [x,z,r,y]=t.box
   if(range&&(x>=range[2]||z>=range[3]||r<=range[0]||y<=range[1]))continue
   const path=document.createElementNS(ns,'path')
   path.dataset.piece=t.id;path.dataset.option=scheme
   path.setAttribute('role','button');path.setAttribute('tabindex','0')
   path.setAttribute('aria-label',t.label+' · 查看')
   path.setAttribute('d','M'+x+' '+z+'H'+r+'V'+y+'H'+x+'Z')
   layer.append(path)
  }
  if(all)g.append(layer)
  else g.insertBefore(layer,g.querySelector(':scope > .part,:scope > .zone'))
 }
}
