# 居所志

住宅空间布局与收纳方案档案。

- [全屋 A · U 型厨房与门内冰箱](current.html?scheme=A&view=plan#all)
- [厨房 16 · 冰箱开门](topics/living/kitchen-16.html#bar) · [万能台坐姿](topics/living/kitchen-16.html#seat) · [北排](topics/living/kitchen-16.html#north) · [三档台高](topics/living/kitchen-16.html#height) · [四页图册](topics/living/kitchen-16.pdf)
- [全屋 B · 一字型厨房与横台](current.html?scheme=B&view=plan#all)
- [全屋同尺对照](current.html?scheme=compare&view=plan#all) · [全屋对照图册](schemes.pdf)
- [B 餐桌四人 · 收好吧凳](current.html?scheme=B&scene=daily&view=plan&dims=1#dining) · [两人坐吧台](current.html?scheme=B&scene=bar&view=plan&dims=1#dining) · [后退 100](current.html?scheme=B&scene=pull&view=plan&dims=1#dining) · [全部收好](current.html?scheme=B&scene=empty&view=plan&dims=1#dining) · [试推餐椅和开冰箱](topics/living/kitchen-15.html?v=split02#daily)
- [北窗下放缸与南侧单淋](shower-desk.html#wash) · [浴室换位图册](shower-desk.pdf) · [生活柜与两件浴袍](current.html?view=plan&dims=1#change)
- [台前 1090 和柱边 1240](current.html?scheme=compare&view=plan&dims=1#basin) · [合帘到门 680](current.html?view=plan&dims=1#change) · [开帘至车 1530](current.html?view=plan&dims=1&privacy=open#change) · [移车至柜 1980](current.html?view=plan&dims=1&privacy=away#change)
- [生活柜与单幅帘](robe-cart.html#track) · [墙袋推拉](robe-cart.html#slider) · [走廊与吊顶](robe-cart.html#ceiling) · [次卧门内退试算](robe-cart.html#setback) · [生活柜 13 页图册](robe-cart.pdf) · [原屏风旧图](shower-desk.html#overview)
- [两张整桌放进全屋](current.html?scheme=B&desks=1&view=plan&dims=1#all) · [次卧开柜](desks.html#chair) · [客厅脚托](desks.html#living) · [一室一桌图册](desks.pdf)
- [设计专题](index.html#topics)
- [全部更新](index.html#updates)
- [历轮方案](index.html#archive)
- [图册与影像](index.html#extras)
- [工作台](workspace.html)

图纸尺寸用于方案比较，施工前应现场复核。使用人数、物品和容量均为模拟场景。


## 全屋方案维护

两案从 65S 底图出发，卫浴与次卧共用北缸南单淋试排。A 沿用厨房 06 A，仍是现行主图。B 按厨房 16 扩展到全屋，暂作对照。没有方案参数的旧网址默认打开 A。两案共用的区域只画一次。

- `house-schemes.js` 管理方案、分区差异、待核项目、尺寸对比和专题出处。共用房间沿用原数据，只有确定要区分时才加入差异表。
- `current-plan.js` 提供共用平面，`scheme-drawings.js` 绘制变动区域，`atlas.js` 统一视野、标注和点选尺寸。用相同取景对照 A 和 B，保留旧专题独立的试排。
- `home-trials.js` 在当前全屋图上切换卫浴、衣柜和桌椅。默认试北缸单淋，`bath=65S` 保留南缸旧图。隔墙与衣柜移 240 只是整桌试排的条件。双花洒及独立屏风已取消。两袍自然长挂，挂法待选。
- 两案均按面南柜深 400 和 910 门洞复核。`privacy=open` 收帘，`privacy=away` 再移车。`opening=750` 对照门洞整体南移。`opening=800` 试墙袋推拉门，`cabinet=460` 比较原柜深。折扇占 100 仅用于比较名义余量与停车后直行宽度，优先核对墙袋推拉。
- `desks=1` 在全屋和分区叠加两张移动桌，`ward=step` 试西柜减深 50，`rest=leg` 试南脚托，`rest=park` 试放电脑椅。临时桌和脚托的关系按试排状态单独检查。
- `reader.js` 保存网址和看图状态，`scheme-view.js` 切换方案和对照图。房间写入锚点，B 的五档共用固定桌位（5760，1656）。默认吧二桌四，`scene=daily` 为餐桌四人，`scene=bar` 两人坐吧台，`scene=pull` 人凳后退 100，`scene=empty` 两处全部收好。空椅试推入 350。常用桌 1200 × 800，`length=1600` 试向南加长 400 会挡冰箱北扇。冰箱在餐边柜最南端，`depth` 支持 600、650、700。讨论时可用“复制此图链接”保留当前视图。

首页与全屋图共用 `current-data.js`。发布新一轮或专题时，对照已确认的决定更新摘要、对应房间的需求、试排、待核问题、来源和最近变化，再更新复核轮次。保留历轮图纸作为当时的记录。

布局改变时同步修改 `current-plan.js` 中的墙线、家具和切换状态，对照两种浴缸朝向及放床、收床检查手机与桌面显示。公开内容只保留脱敏的设计信息和必要尺寸。


## 站点目录维护

首页展示两案入口、同尺对照、最近试排和分区索引。在 `current-data.js` 一起维护 `preview`、`baseline`、`comparison` 和 `changes`。最新一条变化的链接应指向首页所写的方案。分区图上只放本区相关入口，其他版本收在来源列表中。

- 新增专题时在 `directory.js` 对应组登记标题、页面、图册、检索词和状态。专题目录、搜索和图册共用这份清单。站内地址默认相对 `topics/living/`，开头的斜杠表示站点根目录。图册字段可填 `true` 采用同名 PDF。
- 新轮次追加在 `index.html` 的 `#rows` 开头，保留旧编号，更新 `directory.js` 的 `lastRound`。收藏沿用原轮次编号。工作台与设计器沿用独立入口。
- 每个设计阅读页在 `</title>` 后依次引用 `directory.js`、`reading.js`，两者都加 `defer`。二级目录加 `../../`。重新导出页面时保留这两项引用。原页的试排交互、尺寸和打印版独立维护。
- 发布前检查旧的 `#r43` 等轮次锚点、专题分类、目录跳转、关键字和书签，核对两种屏宽与图册下载。
