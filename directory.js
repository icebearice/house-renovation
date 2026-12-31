// Shared catalogue for the home page, topic index, downloads, search and reading bar.
// A topic without a status is a comparison. It does not replace the plan.
window.designDirectory = (() => {
  const spaces = [
    ['entry','玄关','鞋柜与换鞋凳'], ['kitchen','厨房','洗切炒与电器'], ['utility','家政','燃气表、洗烘与清洁柜'], ['hall','过道','转角与净宽'],
    ['living','客厅','沙发与电视墙'], ['dining','餐厅','餐桌与餐边柜'], ['balcony','南阳台','晾晒与活动'],
    ['main','主卧','床尾与衣柜'], ['guest','次卧','墨菲床与门位'], ['wash','卫浴','四区总览'],
    ['basin','洗漱','双龙头与镜面'], ['toilet','独厕','门位与净空'], ['change','更衣','生活柜与推车'], ['shower','洗浴','北缸与单淋浴']
  ]
  const rooms = Object.fromEntries(spaces.map(([id,name])=>[id,name]))
  const plan = key => 'current.html?view=plan&dims=1#'+(key==='all'?'plan':key)
  const groups = []
  // title, path, PDF (true for the matching filename), keywords, label
  function group(id,name,room,description,rows) {
    const items = rows.map(([title,src,book,keys='',label=''])=>{
      const path = src.startsWith('/') ? src.slice(1) : 'topics/living/'+src
      const pdf = book === true ? path.split(/[?#]/)[0].replace(/\.html$/,'.pdf') : book
      return {title,path,pdf,keys,label}
    })
    groups.push({id,name,room,description,items})
  }
  group('kitchen','厨房与家政','kitchen','A 用厨房 06 A，B 试排一字型厨房、850 横台与 600 L 机位。先同尺看两案，再进专题看细节。',[
    ['厨房同尺对照 · 北排与横台','/current.html?scheme=compare&view=plan&dims=1#kitchen',null,'全屋AB 厨房对比','A / B'],
    ['厨房 06 A · 直角 U 形，冰箱在内','kitchen.html',true,'双人下厨 电器柜 家政 翻板','全屋 A'],
    ['旧厨房 16 · 北排电器与万能台','kitchen-16.html',true,'波曼登 K10 方太 X20 消毒柜 洗碗机 200L 860 865 870 机顶 125 开孔 900 450 200 餐边柜南端 冰箱 1704 小厨宝','旧案对照'],
    ['冰箱选型 · 东芝大白梨 · 暂按 600 L','toshiba-compare.html?v=pear600',true,'TOSHIBA 三循环 双循环 冰鲜 质保 排名 法式 宽抽 冰箱 528 530 542 550 560 628 630 638 640 500 600 502 制冰 双系统 串味 雾化 变温 机位 价格 售后 保修 上市时间','选型中'],
    ['旧厨房 15 · U 型与一字型','kitchen-15.html',true,'固定餐桌 四席 吧凳 5600 2900 竖排 分时用餐 收椅 钢琴沙发 30 850 成品柜试拼 450 250 1000 400 1148 998 双人吧台 拉丝不锈钢 木柜身 洗烘柜 804 924 原墙 齐平 嵌入式 西式 下沉灶 整排同高 左灶右槽 两端墙 不锈钢 洞洞板 438 出餐 无吊柜 洗碗机 厨房侧抽屉 吧凳收纳 普通凳 折叠吧凳 腿位 200 250 300 350 柜深 600 洗碗机预深 650 通长腿位 250 两人并排 短坐 试坐 咖啡 并排用餐 右席 独立起身 端盘 后退 脚踏 收圆桌 998 1200 斜边 入口 598 成品餐边柜 转角留空 横台 900 餐厅侧外伸 一席 双侧腿位 吧凳 横台 微波炉 空气炸锅 烤箱 嵌入式冰箱 冰箱开门 90度 收桌 备菜 玻璃门 客餐厅','旧案对照'],
    ['厨房 14 · 旧台阶与纵台对照','kitchen-14.html',true,'洗切炒 高低台 门内冰箱 北排 横台 餐边柜 过道 800 选型 左灶 右灶 双人站位 洞洞板 挂板 四面墙 下沉灶 局部下沉 868 同高台 938 嵌入灶 出餐 咖啡','历史'],
    ['厨房 13 · 冰箱、深柜与桌位','kitchen-13.html',true,'水槽 750 切配 700'],
    ['厨房 12 · 餐桌北移与客厅空间','kitchen-12.html',true],
    ['厨房 11 · 横台与客厅转角','kitchen-11.html',true,'一字灶 洗漱台嵌柜'],
    ['厨房 10 · 冰箱移到门外','kitchen-10.html',true,'餐边柜'],
    ['厨房 09 · 换入口，重排洗切炒','kitchen-09.html',true],
    ['厨房 08 N · 餐边柜与两台小冰箱','kitchen-n.html',true],
    ['厨房 08 · 冰箱换边与南台取舍','kitchen-08.html',true],
    ['厨房 07 · 台面与封闭方式','kitchen-07.html',true],
    ['厨房 05 · 逆时针，水槽进墙后','kitchen-05.html',true],
    ['厨房 04 · 大单槽与 860 灶具','kitchen-04.html',true],
    ['厨房 03 · 钻石角与两道门线','kitchen-03.html',true],
    ['厨房 02 · 家政口翻板的两种状态','kitchen-02.html',true],
    ['厨房 01 · 从拿菜到出餐','kitchen-01.html',true],
    ['北侧厨餐与洗护四案','/north.html']
  ])
  group('views','房间立面','all','进入全屋交互，点选家具或在房间间切换。可看立面与柜内、放大标位置、复制链接。',[
    ['全屋立面图册 · 33 页 · 含 4 个生活视角','/current.html?scheme=B&view=plan&lens=front#all','views.pdf','站着看 整屋立面 全屋鸟瞰 室内环看 局部三维 3D 图册 标记','A / B'],
    ['入户看向南阳台','/current.html?scheme=B&view=plan&lens=eye&piece=arrival&scene=empty#entry',null,'收椅 1050 玄关 1712 视野','B'],
    ['坐在吧台看厨房','/current.html?scheme=B&view=plan&lens=eye&piece=barSeat#kitchen',null,'高凳 万能台 电器架','B'],
    ['从餐桌看吧台背面','/current.html?scheme=B&view=plan&lens=eye&piece=barBack#dining',null,'杯架 餐边柜 墙架','B'],
    ['坐在沙发看电视','/current.html?scheme=B&view=plan&lens=eye&piece=sofaSeat#living',null,'电视车 居中 358 350 撤摆件','B'],
    ['万能台 · 炸篮拉出与台下预留','/current.html?scheme=B&view=plan&lens=front&piece=island&detail=use#kitchen',null,'空气炸锅 饭煲 微波炉 消毒柜 架子','B'],
    ...spaces.map(([key,name,info])=>[name+' · '+info,'/current.html?scheme=B&view=plan&lens=front#'+key,null,'立面 站立视角 尺寸 柜内 3D '+info,'可切 A / B'])
  ])
  group('living','客厅与餐厅','living','联看沙发、电视墙和钢琴。桌椅收展后，留意餐边柜前的通道。',[
    ['全屋 A 与 B · 客餐厅同尺看','/current.html?scheme=compare&view=plan&dims=1#living',null,'餐椅 沙发 北移 410 910 220'],
    ['东芝大白梨 · 九页选型手册','toshiba-compare.html?v=pear600#features','topics/living/toshiba-guide.pdf','冰箱 配置 保修 售后 排名 价格','选型中'],
    ['冰箱与餐边柜 · 法式宽抽与桌角','toshiba-compare.html?v=pear600#inroom',null,'东芝大白梨 800 900 1400 1500 过道 餐桌 桌角','选型中'],
    ['B · 600 L 法式机位与四把餐椅','/current.html?v=pear600&scheme=B&scene=both&view=plan&dims=1#dining',null,'餐边柜南端 冰箱 600L 1400 850 160L 消毒柜 吧台 餐桌 椅背'],
    ['B · 空椅收好与冰箱前通行','/current.html?v=pear600&scheme=B&scene=empty&view=plan&dims=1#dining',null,'1050 700 冰箱 琴凳 350'],
    ['B · 撤摆件，车柜南移试排','/current.html?v=pear600&scheme=B&south=350&view=plan&dims=1#living',null,'车柜南移 350 屏幕 斗柜 帘位 88'],
    ['B · 2600 沙发与移动茶几','/current.html?v=pear600&scheme=B&view=plan&dims=1#living',null,'钢琴 移动茶几 41 帘位 250'],
    ['客厅 B · 沙发宽度与电视墙','index.html?v=k16b#sofa-width',null,'沙发 双人位 三人位 2200 2400 2988 2330','选型对照'],
    ['南阳台 · 窗帘盒预留 200','/current.html?v=pear600&scheme=compare&view=plan&dims=1#balcony',null,'横梁 梁底 2376 窗帘盒 折叠门 沙发 377 250 471','A / B'],
    ['旧 B · 餐边柜留 1200 · 餐桌五案','table-five.html?v=k16b',true,'冰箱 靠吧台 错排 餐椅 通道 电视沙发 钢琴南移'],
    ['旧 B · 分时用餐与冰箱开门','kitchen-15.html?v=west425#daily',null,'固定餐桌 四人 两人 吧台 空椅 推入 退凳 5600 2900 竖排 300 720 770 345 701 冰箱 门扇'],
    ['旧 B · 玄关旁冰箱','fridge-east.html?v=west425#door',true,'冰箱门 玄关 钢琴 沙发 770 720 701 过道 取物'],
    ['旧 B · 钢琴和沙发南移 605','kitchen-15.html?v=west425#livingB',null,'摆件 斗柜 沙发 电视车'],
    ['两只成品柜与双人横台','kitchen-15.html?v=west425#pair',null,'吧台 不锈钢 1148 998 450 250 400 1000'],
    ['起居与三餐 · 客餐厨试摆','index.html','topics/living/guide.pdf','客厅 钢琴 沙发 绿植 餐厅 家具'],
    ['电视墙 · 一列斗柜与沙发视角','index.html#wall',null,'电视车 电视柜 阳台'],
    ['圆桌收展与餐边柜','fold.html',true,'折叠 1200 钢琴 400'],
    ['钢琴位置与来客座次','index.html#room',null,'沙发 客厅 立式钢琴'],
    ['餐边柜与咖啡台','coffee.html',true,'杯子 饮水机'],
    ['圆桌与长桌对照','tables.html',true,'1000 横桌 竖桌'],
    ['L 柱侧隔断','index.html#screen',null,'客厅 卫浴 屏风'],
    ['按实物找家具比例','index.html#market']
  ])
  group('desk','电竞桌','guest','先看常驻位，再查桌面尺寸和转弯余量。放床和收床要分开看。',[
    ['B · 日常收床双桌试排','/current.html?v=pear600&scheme=B&view=plan&dims=1&desks=1&fold=1#guest',null,'电竞桌 西墙 常驻 双桌'],
    ['B · 斗柜前临时桌','/current.html?v=pear600&scheme=B&view=plan&dims=1&desks=1#living',null,'电竞桌 移动茶几 桌位 896 收椅'],
    ['两张 1200 整桌 · 收床与脚托','/desks.html#bedroom',true,'电竞桌 一室一桌 常驻 桌位 电脑桌 柜门 两张桌 北移 240 1200 700 711 600 25','条件试排'],
    ['旧图 · 次卧保留电脑位','desk-pair.html',true,'一房一桌 双桌 客厅 次卧 电脑桌 常驻位 1200×700'],
    ['全屋 B · 同时看两张桌','/current.html?scheme=B&view=plan&dims=1&desks=1#all',null,'两张整桌 客厅 次卧'],
    ['旧 B · 脚托与桌面冲突','/desks.html#living',null,'沙发 南脚托 700 椅 暂存 固定餐桌 直行带'],
    ['放下墨菲床，次卧还能留桌吗？','bed-desk.html',true,'电脑桌 书桌 常驻位 衣柜'],
    ['两张桌子都放客厅','two-desks.html',true,'双桌 电脑桌 常驻位'],
    ['整桌从客厅推入次卧','desk-route.html',null,'移动 搬运 转角 过道']
  ])
  group('entry','玄关与收纳','entry','从门口的挂衣、换鞋和放包开始，比较柜体分列与东墙长度。',[
    ['旧 B · 玄关旁放冰箱','fridge-east.html',null,'入户 长挂 餐桌 东侧 过道 770 钢琴 沙发 窗帘 106 电视车 605 开门 345 645','旧案对照'],
    ['玄关 A 2075 / B 2600 · 一列通高鞋柜','foyer-04.html',true,'随手台 550 275 琴旁 525 柜尾 41 425 立面 鞋宽 239 层板 铰链 长挂 换鞋凳','现行试排'],
    ['玄关六案 · 背板与随手台','foyer.html',true,'衣架 挂包 雨伞 换鞋凳','旧案'],
    ['鞋柜容量与抽屉','shoes.html',true,'层板 靴子'],
    ['全身镜的开合方式','entry.html',true,'镜子'],
    ['玄关加长后的全屋对照','east.html',null,'钢琴 沙发 250'],
    ['玄关五案 · 分列与尺寸','foyer-02.html',true],
    ['早期五案 · 分列对照','foyer-01.html',true]
  ])
  group('wash','卫浴与更衣','wash','先看北缸单淋与单幅帘，再试进门、取袍和推车。原屏风方案保留作旧图。',[
    ['生活柜与浴袍 · 13 页图册','/robe-cart.html',true,'卫浴 生活柜 面南柜 680 柜前停车 更衣 立面 剖面 出车 脏净篮 自然长挂','条件试排'],
    ['浴门向南加宽与柜深','/robe-cart.html#door',null,'门洞 910 750 直行 710 810 400 460 650 折门 折扇','图 03'],
    ['单幅隐私帘 · 顶装 L 形轨','/robe-cart.html#track',null,'次卧门前 轨道 弯轨 搭墙 40 收帘 680 1530 1980 替代屏风','图 07'],
    ['窄衣架与侧格 · 两袍并排挂','/robe-cart.html#hang',null,'挂衣 400 衣架 浴袍 转向 侧格 460','图 08'],
    ['推车在南帘旁临停','/robe-cart.html#parking',null,'临时 靠帘 停车 衣物 转运','图 09'],
    ['浴门 · 墙袋推拉与折门','/robe-cart.html#slider',null,'口袋门 移门 淋浴间 门洞 910 800 墙袋 860 120 内折','图 10'],
    ['湿室与独厕从哪里开始降顶','/robe-cart.html#ceiling',null,'吊顶 走廊 过道 降顶 洗漱 更衣 梁','图 11'],
    ['从走廊看更衣区','/robe-cart.html#view',null,'视线 次卧 过道 视角 帘','图 12'],
    ['次卧门内退多少 · 现位不动','/robe-cart.html#setback',null,'门前 680 700 730 门扇 扫弧 920 内退 20 50 床 限制','图 13'],
    ['两案切换合帘、开帘与移车','/current.html?scheme=compare&view=plan&dims=1#wash',null,'次卧门前 680 1530 1980 洗漱 1090 1240','互动平面'],
    ['浴室换位 · 北缸与南侧单淋','/shower-desk.html#wash',true,'单花洒 北缸 三路互斥 恒温花洒 顶喷 手持 960 次卧 240','换位试排'],
    ['旧图 · 浴门与两件浴袍','/shower-desk.html#robe',null,'临挂 挂架 开门 450 290'],
    ['旧图 · 屏风 810 与支脚 680','/shower-desk.html#overview',null,'门前净距 四区'],
    ['从次卧东墙到洗漱台前沿','/shower-desk.html#basin',null,'台前 1090 柱边 1240 过道 净距 洗漱台'],
    ['南缸北淋 · 独立屏风与挂架','/robe65.html',true,'浴室 浴袍 挂衣架 65S','旧图'],
    ['双龙头盆与洗漱台嵌柜','kitchen-11.html?view=north&hob=1#recess',null,'镜柜 马桶 独厕'],
    ['生活柜与洗衣推车','/cabinet40.html',null,'毛巾 浴巾 清洁'],
    ['墙装挂架对照','/robe65-wall.html',true,'浴袍'],
    ['E3 · 浴室向东开门','/e3.html','e3-compare.pdf']
  ])
  group('guest','次卧与门位','guest','看墨菲床展开后的通行、门扇和取衣空间。',[
    ['次卧整桌 · 从放床到取衣','/desks.html#chair',null,'开门 取衣 柜格 椅子 600 700'],
    ['北枕与 900 门洞','/north41.html',true,'次卧 墨菲床 开门'],
    ['180° 外开门专项','/round43.html#door',null,'合页 铰链 次卧'],
    ['第 54 轮补图 · 衣柜与门位','/round54-more.html',null,'次卧 衣柜'],
    ['第 54 轮补图 · 整区重排','/round54-zone.html',null,'次卧 北墙深柜 盆厕互换 无缸']
  ])
  group('main','主卧与衣柜','main','对照床尾朝向、墙线和转角，再看主卧入口的开门状态。',[
    ['主卧入口 · 三种状态','/master-entry.png',null,'挂衣车 衣柜'],
    ['主卧五案 · 墙与转角','/bedroom5.html',true,'收纳 衣柜'],
    ['主卧四案 · 床尾朝向','/bedroom.html',true,'收纳 衣柜']
  ])
  group('whole','全屋与尺寸','all','核对原始户型、梁位、面积和动线。图纸尺寸使用毫米，施工前需复尺。',[
    ['全屋 A / B · 同尺对照','/current.html?scheme=compare&view=plan#all','schemes.pdf','双方案 全屋AB 同比例 方案对比 全屋对照图册','两案对比'],
    ['全屋 A · U 型厨房与门内冰箱','/current.html?scheme=A&view=plan#all',null,'方案A 全屋A 06A 65S 纵台','现行主图'],
    ['全屋 B · 一字型厨房与横台','/current.html?scheme=B&view=plan#all',null,'方案B 全屋B 16B 冰箱 六席 餐边柜南端 1400 600L','对照试排'],
    ['原始户型图','/assets/original-floor-plan.png',null,'原始平面图'],
    ['横梁位置与净高','/current.html?view=plan&beams=1&dims=1#plan','beam-guide.pdf','梁底 承重柱 层高 独厕 家政 柜前 原墙 804 924'],
    ['全屋面积与家务动线','/study.html'],
    ['卫浴与客餐厅尺寸图册','piano.pdf','topics/living/piano.pdf','沙发 钢琴 电视墙 圆桌 南阳台'],
    ['第 60 轮 · 柜体图册','/round60-cabinets.pdf','round60-cabinets.pdf','收纳 生活柜']
  ])
  const media = [['全屋漫游','home-walk.mp4'],['D 方案漫游','d-tour.mp4']]
  const url = id=>'#topics/'+id
  return {lastRound:65,spaces,rooms,plan,groups,media,url}
})()
