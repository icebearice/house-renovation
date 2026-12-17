export const MEASUREMENT_BASIS={
  "revision": "original-20261209-1d22d477b917",
  "sourceSha256": "a355624f8f3f8212001d541fb52648e3eeec55b0b5375c37a2a49b79aedc41bb",
  "counts": {
    "total": 61,
    "user_supplied": 19,
    "estimated": 42
  },
  "issues": [
    {
      "id": "R01",
      "measurements": [
        "S18",
        "S19"
      ],
      "original_values_mm": {
        "S18": 1326,
        "S19": 3570
      },
      "observation": "原图阳台B呈东西长、南北短；表中东西1326、南北3570与图示方向相反。",
      "hypothesis": "可能宽深互换；若成立，东西为3570、南北为1326。",
      "action": "保留原填值，不自动互换；相关开口只作条件估值。"
    },
    {
      "id": "R02",
      "measurements": [
        "S06",
        "S07",
        "T04"
      ],
      "original_values_mm": {
        "S06": 2891,
        "S07": 2741
      },
      "observation": "按原图，卧室C东部从门墙起算应长于西部；原填S07=2741反而比S06=2891少150。",
      "hypothesis": "若完全沿用原图比例，东部净深约4100；这不是对原填值的改正。",
      "action": "保留S07原填值并标注端点待核，不用它确定墙线。"
    },
    {
      "id": "R03",
      "measurements": [
        "S16",
        "S18",
        "S19",
        "D07"
      ],
      "original_values_mm": {
        "S16": 2753,
        "S18": 1326,
        "S19": 3570
      },
      "observation": "原图客餐厅南部与阳台B左右边界大致齐平，但S16=2753既不同于原填S18=1326，也不同于假设交换后的3570。",
      "hypothesis": "S16测量范围或阳台B测量方向可能不同于表格端点说明，不能只交换S18/S19就认定闭合。",
      "action": "保留各项原值；本次只补估值，不宣称户型已按实测完成几何校正。"
    }
  ],
  "records": [
    {
      "id": "S01",
      "location": "卧室A",
      "measure": "东西净宽：西墙内侧 → 东墙内侧；避开门洞",
      "status": "user_supplied",
      "value_mm": 2744,
      "source_cell": "D2",
      "review_note": ""
    },
    {
      "id": "S02",
      "location": "卧室A",
      "measure": "南北净深：北墙内侧 → 南墙内侧",
      "status": "user_supplied",
      "value_mm": 2945,
      "source_cell": "D3",
      "review_note": ""
    },
    {
      "id": "S03",
      "location": "卧室B",
      "measure": "东西净宽：西墙内侧 → 东墙内侧；在南侧完整墙段测",
      "status": "user_supplied",
      "value_mm": 3021,
      "source_cell": "D4",
      "review_note": ""
    },
    {
      "id": "S04",
      "location": "卧室B",
      "measure": "南北净深：北墙内侧 → 南墙内侧",
      "status": "user_supplied",
      "value_mm": 2418,
      "source_cell": "D5",
      "review_note": ""
    },
    {
      "id": "S05",
      "location": "卧室C",
      "measure": "南部东西净宽：西墙内侧 → 东墙内侧；避开飘窗",
      "status": "user_supplied",
      "value_mm": 4174,
      "source_cell": "D6",
      "review_note": ""
    },
    {
      "id": "S06",
      "location": "卧室C",
      "measure": "西部南北净深：卧室B南侧分隔墙内侧 → 南墙内侧；不含飘窗",
      "status": "user_supplied",
      "value_mm": 2891,
      "source_cell": "D7",
      "review_note": "与S07端点关系待核；按原图，东部应更长。"
    },
    {
      "id": "S07",
      "location": "卧室C",
      "measure": "东部南北总净深：房门所在北侧墙内侧 → 南墙内侧；不含飘窗",
      "status": "user_supplied",
      "value_mm": 2741,
      "source_cell": "D8",
      "review_note": "原值保留；原图东部应长于S06=2891，当前2741与此不符。"
    },
    {
      "id": "S08",
      "location": "卧室C",
      "measure": "飘窗开口宽：南墙折入飘窗处的左端 → 右端",
      "status": "user_supplied",
      "value_mm": 1647,
      "source_cell": "D9",
      "review_note": ""
    },
    {
      "id": "S09",
      "location": "卧室C",
      "measure": "飘窗进深：卧室南墙平面 → 最外侧直窗内侧",
      "status": "estimated",
      "value_mm": 600,
      "method": "原图局部比例推算",
      "basis": "原图飘窗进深28图单位；以S06=2891及对应净深136图单位作局部参照。",
      "confidence": "低",
      "review_note": ""
    },
    {
      "id": "S10",
      "location": "厨房",
      "measure": "东西净宽：西侧分隔墙内侧 → 东墙内侧",
      "status": "user_supplied",
      "value_mm": 3038,
      "source_cell": "D11",
      "review_note": ""
    },
    {
      "id": "S11",
      "location": "厨房",
      "measure": "南北净深：北墙内侧 → 南墙内侧",
      "status": "user_supplied",
      "value_mm": 1454,
      "source_cell": "D12",
      "review_note": ""
    },
    {
      "id": "S12",
      "location": "阳台A",
      "measure": "东西净宽：西侧现状边界内侧 → 东侧厨房分隔墙内侧",
      "status": "user_supplied",
      "value_mm": 1223,
      "source_cell": "D13",
      "review_note": ""
    },
    {
      "id": "S13",
      "location": "阳台A",
      "measure": "南北净深：北侧边界内侧 → 南侧墙内侧",
      "status": "user_supplied",
      "value_mm": 1454,
      "source_cell": "D14",
      "review_note": ""
    },
    {
      "id": "S14",
      "location": "卫生间",
      "measure": "东西净宽：西侧卧室A分隔墙内侧 → 东侧客餐厅分隔墙内侧",
      "status": "user_supplied",
      "value_mm": 1261,
      "source_cell": "D15",
      "review_note": ""
    },
    {
      "id": "S15",
      "location": "卫生间",
      "measure": "南北净深：北墙内侧 → 南墙内侧",
      "status": "user_supplied",
      "value_mm": 1909,
      "source_cell": "D16",
      "review_note": ""
    },
    {
      "id": "S16",
      "location": "客餐厅",
      "measure": "东西净宽：卧室C东侧墙面 → 客餐厅东墙内侧；在完整南部测",
      "status": "user_supplied",
      "value_mm": 2753,
      "source_cell": "D17",
      "review_note": "原值保留；与原图阳台B齐边关系待核。"
    },
    {
      "id": "S17",
      "location": "客餐厅",
      "measure": "南北净深：入户所在北侧墙平面 → 阳台B推拉门洞内沿",
      "status": "user_supplied",
      "value_mm": 7271,
      "source_cell": "D18",
      "review_note": ""
    },
    {
      "id": "S18",
      "location": "阳台B",
      "measure": "东西净宽：西侧分隔墙内侧 → 东侧边界内侧",
      "status": "user_supplied",
      "value_mm": 1326,
      "source_cell": "D19",
      "review_note": "原值保留；疑似与S19宽深方向互换，但不自动更改。"
    },
    {
      "id": "S19",
      "location": "阳台B",
      "measure": "南北净深：客餐厅推拉门洞阳台侧内沿 → 南侧现状边界内侧",
      "status": "user_supplied",
      "value_mm": 3570,
      "source_cell": "D20",
      "review_note": "原值保留；疑似与S18宽深方向互换，但不自动更改。"
    },
    {
      "id": "S20",
      "location": "过道",
      "measure": "中部东西净宽：卧室A东侧墙面延线 → 卫生间东侧墙面；在下方短折墙以北测",
      "status": "user_supplied",
      "value_mm": 1261,
      "source_cell": "D21",
      "review_note": ""
    },
    {
      "id": "S21",
      "location": "过道",
      "measure": "南北净深：卫生间南墙外侧 → 卧室C北侧门墙外侧",
      "status": "estimated",
      "value_mm": 2150,
      "method": "原图局部比例推算",
      "basis": "原图过道南北净距104图单位；以S15=1909及对应净深93图单位作局部参照。",
      "confidence": "低",
      "review_note": ""
    },
    {
      "id": "Q01",
      "location": "西侧外墙",
      "measure": "墙体总厚度：卧室A西侧完整墙段",
      "status": "estimated",
      "value_mm": 240,
      "method": "建模占位假设",
      "basis": "图中没有可验证墙厚；外墙暂用240，包含哪些饰面尚不清楚；不据此判断承重。",
      "confidence": "低",
      "review_note": ""
    },
    {
      "id": "Q02",
      "location": "北侧外墙",
      "measure": "墙体总厚度：厨房北侧完整墙段",
      "status": "estimated",
      "value_mm": 240,
      "method": "建模占位假设",
      "basis": "图中没有可验证墙厚；外墙暂用240，包含哪些饰面尚不清楚；不据此判断承重。",
      "confidence": "低",
      "review_note": ""
    },
    {
      "id": "Q03",
      "location": "东侧外墙",
      "measure": "墙体总厚度：客餐厅东侧完整墙段",
      "status": "estimated",
      "value_mm": 240,
      "method": "建模占位假设",
      "basis": "图中没有可验证墙厚；外墙暂用240，包含哪些饰面尚不清楚；不据此判断承重。",
      "confidence": "低",
      "review_note": ""
    },
    {
      "id": "Q04",
      "location": "卧室A/卫生间隔墙",
      "measure": "墙体总厚度：卫生间西侧门洞以北",
      "status": "estimated",
      "value_mm": 120,
      "method": "建模占位假设",
      "basis": "图中没有可验证墙厚；室内分隔暂用120；不据此判断承重。",
      "confidence": "低",
      "review_note": ""
    },
    {
      "id": "Q05",
      "location": "卧室A/卧室B隔墙",
      "measure": "墙体总厚度：两卧室之间完整墙段",
      "status": "estimated",
      "value_mm": 120,
      "method": "建模占位假设",
      "basis": "图中没有可验证墙厚；室内分隔暂用120；不据此判断承重。",
      "confidence": "低",
      "review_note": ""
    },
    {
      "id": "Q06",
      "location": "卧室B/卧室C隔墙",
      "measure": "墙体总厚度：两卧室之间完整墙段",
      "status": "estimated",
      "value_mm": 120,
      "method": "建模占位假设",
      "basis": "图中没有可验证墙厚；室内分隔暂用120；不据此判断承重。",
      "confidence": "低",
      "review_note": ""
    },
    {
      "id": "Q07",
      "location": "卧室B/过道隔墙",
      "measure": "墙体总厚度：卧室B东侧南段",
      "status": "estimated",
      "value_mm": 120,
      "method": "建模占位假设",
      "basis": "图中没有可验证墙厚；室内分隔暂用120；不据此判断承重。",
      "confidence": "低",
      "review_note": ""
    },
    {
      "id": "Q08",
      "location": "卧室C/客餐厅隔墙",
      "measure": "墙体总厚度：卧室C东侧完整墙段",
      "status": "estimated",
      "value_mm": 120,
      "method": "建模占位假设",
      "basis": "图中没有可验证墙厚；室内分隔暂用120；不据此判断承重。",
      "confidence": "低",
      "review_note": ""
    },
    {
      "id": "Q09",
      "location": "卫生间/客餐厅隔墙",
      "measure": "墙体总厚度：卫生间东侧完整墙段",
      "status": "estimated",
      "value_mm": 120,
      "method": "建模占位假设",
      "basis": "图中没有可验证墙厚；室内分隔暂用120；不据此判断承重。",
      "confidence": "低",
      "review_note": ""
    },
    {
      "id": "Q10",
      "location": "卫生间南侧隔墙",
      "measure": "墙体总厚度：卫生间南侧门洞以东",
      "status": "estimated",
      "value_mm": 120,
      "method": "建模占位假设",
      "basis": "图中没有可验证墙厚；室内分隔暂用120；不据此判断承重。",
      "confidence": "低",
      "review_note": ""
    },
    {
      "id": "Q11",
      "location": "厨房/客餐厅隔墙",
      "measure": "墙体总厚度：厨房南侧门洞以西",
      "status": "estimated",
      "value_mm": 120,
      "method": "建模占位假设",
      "basis": "图中没有可验证墙厚；室内分隔暂用120；不据此判断承重。",
      "confidence": "低",
      "review_note": ""
    },
    {
      "id": "Q12",
      "location": "阳台A/厨房隔墙",
      "measure": "墙体总厚度：两者连接开口以北",
      "status": "estimated",
      "value_mm": 120,
      "method": "建模占位假设",
      "basis": "图中没有可验证墙厚；室内分隔暂用120；不据此判断承重。",
      "confidence": "低",
      "review_note": ""
    },
    {
      "id": "T01",
      "location": "卫生间东侧墙尾",
      "measure": "南伸段长度：卫生间南墙外侧 → 东侧墙尾转角",
      "status": "estimated",
      "value_mm": 1050,
      "method": "原图局部比例推算",
      "basis": "原图南伸段52图单位，以卫生间S15局部纵向比例估算。",
      "confidence": "低",
      "review_note": ""
    },
    {
      "id": "T02",
      "location": "卫生间东侧墙尾",
      "measure": "西向短折墙长度：墙尾东侧转角 → 向西伸出的端头",
      "status": "estimated",
      "value_mm": 500,
      "method": "原图局部比例推算",
      "basis": "原图西折段23图单位，以卫生间S14局部横向比例估算。",
      "confidence": "低",
      "review_note": ""
    },
    {
      "id": "T03",
      "location": "卧室C入口",
      "measure": "北侧门墙总长度：卧室B东侧转角 → 卧室C东墙转角；含房门洞口",
      "status": "estimated",
      "value_mm": 1200,
      "method": "原图局部比例推算",
      "basis": "原图卧室C北侧门墙57图单位，以相邻卫生间S14横向比例估算。",
      "confidence": "低",
      "review_note": ""
    },
    {
      "id": "T04",
      "location": "卧室B东南转角",
      "measure": "南伸隔墙长度：卧室C北侧门墙转角 → 卧室B/卧室C分隔墙转角",
      "status": "estimated",
      "value_mm": 1200,
      "method": "原图局部比例推算",
      "basis": "原图南伸段57图单位，以卧室C西部S06纵向比例估算；S07端点疑点未解除。",
      "confidence": "低",
      "review_note": ""
    },
    {
      "id": "D01",
      "location": "入户",
      "measure": "入户门洞净宽：北侧入户开口；厨房东侧外角 → 客餐厅东外墙",
      "status": "estimated",
      "value_mm": 750,
      "method": "原图局部比例推算",
      "basis": "原图门洞横向35图单位，以相邻厨房S10作横向尺度参照；门扇方向另按用户已确定的外开要求，图中门弧不作确认。",
      "confidence": "低",
      "review_note": ""
    },
    {
      "id": "D02",
      "location": "厨房",
      "measure": "厨房门洞净宽：厨房南墙东段开口",
      "status": "estimated",
      "value_mm": 800,
      "method": "原图局部比例推算",
      "basis": "厨房南侧开口38图单位，以厨房S10横向比例估算。",
      "confidence": "低",
      "review_note": ""
    },
    {
      "id": "D03",
      "location": "卫生间",
      "measure": "卫生间门洞净宽：卫生间西南侧开口",
      "status": "estimated",
      "value_mm": 700,
      "method": "原图局部比例推算",
      "basis": "卫生间门洞32图单位，以S14横向比例估算。",
      "confidence": "低",
      "review_note": ""
    },
    {
      "id": "D04",
      "location": "卧室A",
      "measure": "卧室A房门净宽：卧室A东墙南段开口",
      "status": "estimated",
      "value_mm": 800,
      "method": "原图局部比例推算",
      "basis": "卧室A门洞竖向跨度38图单位，以S02纵向比例估算。",
      "confidence": "低",
      "review_note": ""
    },
    {
      "id": "D05",
      "location": "卧室B",
      "measure": "卧室B房门净宽：卧室B东侧北段开口",
      "status": "estimated",
      "value_mm": 850,
      "method": "原图局部比例推算",
      "basis": "卧室B门洞竖向跨度39图单位，以S04纵向比例估算。",
      "confidence": "低",
      "review_note": ""
    },
    {
      "id": "D06",
      "location": "卧室C",
      "measure": "卧室C房门净宽：卧室C北侧开口",
      "status": "estimated",
      "value_mm": 850,
      "method": "原图局部比例推算",
      "basis": "卧室C门洞40图单位，以S05横向比例估算。",
      "confidence": "低",
      "review_note": ""
    },
    {
      "id": "D07",
      "location": "客餐厅/阳台B",
      "measure": "阳台B推拉门洞净宽：客餐厅南侧整段推拉开口",
      "status": "estimated",
      "value_mm": 2150,
      "method": "原图局部比例推算",
      "basis": "原图推拉门130图单位，以客餐厅S16横向比例估算；本值大于阳台B原填宽1326，不能同时作为可闭合模型约束，只暂记待核。",
      "confidence": "低",
      "review_note": ""
    },
    {
      "id": "D08",
      "location": "卧室A",
      "measure": "北侧窗洞净宽：卧室A北墙窗洞",
      "status": "estimated",
      "value_mm": 1800,
      "method": "原图局部比例推算",
      "basis": "卧室A北窗88图单位，以S01横向比例估算。",
      "confidence": "低",
      "review_note": ""
    },
    {
      "id": "D09",
      "location": "卧室B",
      "measure": "西侧窗洞净宽：卧室B西墙窗洞",
      "status": "estimated",
      "value_mm": 1500,
      "method": "原图局部比例推算",
      "basis": "卧室B西窗70图单位，以S04纵向比例估算。",
      "confidence": "低",
      "review_note": ""
    },
    {
      "id": "D10",
      "location": "卧室C",
      "measure": "飘窗左斜边净宽：飘窗左侧斜窗段",
      "status": "estimated",
      "value_mm": 650,
      "method": "原图局部比例推算",
      "basis": "飘窗左斜段，采用S08开口宽分配横向偏移，结合S09暂估进深计算斜长。",
      "confidence": "低",
      "review_note": ""
    },
    {
      "id": "D11",
      "location": "卧室C",
      "measure": "飘窗正面直边净宽：飘窗最南侧直窗段",
      "status": "estimated",
      "value_mm": 1200,
      "method": "原图局部比例推算",
      "basis": "飘窗正面直边68图单位，以S08开口宽对应93图单位作局部比例估算。",
      "confidence": "低",
      "review_note": ""
    },
    {
      "id": "D12",
      "location": "卧室C",
      "measure": "飘窗右斜边净宽：飘窗右侧斜窗段",
      "status": "estimated",
      "value_mm": 650,
      "method": "原图局部比例推算",
      "basis": "飘窗右斜段，采用S08开口宽分配横向偏移，结合S09暂估进深计算斜长。",
      "confidence": "低",
      "review_note": ""
    },
    {
      "id": "D13",
      "location": "阳台A/厨房",
      "measure": "连接开口净宽：阳台A东侧分隔墙中的原图开口",
      "status": "estimated",
      "value_mm": 700,
      "method": "原图局部比例推算",
      "basis": "阳台A与厨房连接开口34图单位，以S13纵向比例估算；开口类型尚未确认。",
      "confidence": "低",
      "review_note": ""
    },
    {
      "id": "D14",
      "location": "阳台A",
      "measure": "西侧临外边界净宽：原图西侧虚线边界；形式现场填写",
      "status": "estimated",
      "value_mm": 1450,
      "method": "沿用同区净距近似",
      "basis": "阳台A西侧临外边界长度暂取S13约值，实际墙、窗或栏杆形式未知。",
      "confidence": "低",
      "review_note": ""
    },
    {
      "id": "D15",
      "location": "阳台B",
      "measure": "南侧临外边界净宽：原图南侧虚线边界；形式现场填写",
      "status": "estimated",
      "value_mm": 1350,
      "method": "沿用原填方向的条件估值",
      "basis": "严格沿用S18原填东西宽1326暂估南侧边界约1350；与D07约2150不兼容。原图疑似宽深反填，此值不进入闭合模型。",
      "confidence": "低",
      "review_note": ""
    },
    {
      "id": "H01",
      "location": "卧室A",
      "measure": "地面至顶面净高：该房间现状地面 → 顶面底",
      "status": "estimated",
      "value_mm": 2700,
      "method": "建模占位假设",
      "basis": "原图没有高度信息，不能从平面图推得净高；各区统一暂用2700，未扣吊顶、梁或地面做法。",
      "confidence": "低",
      "review_note": ""
    },
    {
      "id": "H02",
      "location": "卧室B",
      "measure": "地面至顶面净高：该房间现状地面 → 顶面底",
      "status": "estimated",
      "value_mm": 2700,
      "method": "建模占位假设",
      "basis": "原图没有高度信息，不能从平面图推得净高；各区统一暂用2700，未扣吊顶、梁或地面做法。",
      "confidence": "低",
      "review_note": ""
    },
    {
      "id": "H03",
      "location": "卧室C",
      "measure": "地面至顶面净高：该房间现状地面 → 顶面底",
      "status": "estimated",
      "value_mm": 2700,
      "method": "建模占位假设",
      "basis": "原图没有高度信息，不能从平面图推得净高；各区统一暂用2700，未扣吊顶、梁或地面做法。",
      "confidence": "低",
      "review_note": ""
    },
    {
      "id": "H04",
      "location": "厨房",
      "measure": "地面至顶面净高：该房间现状地面 → 顶面底",
      "status": "estimated",
      "value_mm": 2700,
      "method": "建模占位假设",
      "basis": "原图没有高度信息，不能从平面图推得净高；各区统一暂用2700，未扣吊顶、梁或地面做法。",
      "confidence": "低",
      "review_note": ""
    },
    {
      "id": "H05",
      "location": "阳台A",
      "measure": "地面至顶面净高：该房间现状地面 → 顶面底",
      "status": "estimated",
      "value_mm": 2700,
      "method": "建模占位假设",
      "basis": "原图没有高度信息，不能从平面图推得净高；各区统一暂用2700，未扣吊顶、梁或地面做法。",
      "confidence": "低",
      "review_note": ""
    },
    {
      "id": "H06",
      "location": "卫生间",
      "measure": "地面至顶面净高：该房间现状地面 → 顶面底",
      "status": "estimated",
      "value_mm": 2700,
      "method": "建模占位假设",
      "basis": "原图没有高度信息，不能从平面图推得净高；各区统一暂用2700，未扣吊顶、梁或地面做法。",
      "confidence": "低",
      "review_note": ""
    },
    {
      "id": "H07",
      "location": "过道",
      "measure": "地面至顶面净高：该房间现状地面 → 顶面底",
      "status": "estimated",
      "value_mm": 2700,
      "method": "建模占位假设",
      "basis": "原图没有高度信息，不能从平面图推得净高；各区统一暂用2700，未扣吊顶、梁或地面做法。",
      "confidence": "低",
      "review_note": ""
    },
    {
      "id": "H08",
      "location": "客餐厅",
      "measure": "地面至顶面净高：该房间现状地面 → 顶面底",
      "status": "estimated",
      "value_mm": 2700,
      "method": "建模占位假设",
      "basis": "原图没有高度信息，不能从平面图推得净高；各区统一暂用2700，未扣吊顶、梁或地面做法。",
      "confidence": "低",
      "review_note": ""
    },
    {
      "id": "H09",
      "location": "阳台B",
      "measure": "地面至顶面净高：该房间现状地面 → 顶面底",
      "status": "estimated",
      "value_mm": 2700,
      "method": "建模占位假设",
      "basis": "原图没有高度信息，不能从平面图推得净高；各区统一暂用2700，未扣吊顶、梁或地面做法。",
      "confidence": "低",
      "review_note": ""
    }
  ],
  "files": [
    {
      "id": "measurement-basis-csv",
      "name": "原始户型尺寸 · 填报与暂估CSV",
      "url": "/assets/measurements/%E5%8E%9F%E5%A7%8B%E6%88%B7%E5%9E%8B%E5%B0%BA%E5%AF%B8.csv",
      "category": "现场资料",
      "room": "全屋",
      "date": "2026-12-09",
      "source": "用户填写原始户型尺寸；空项暂估，不自动改变酷家乐墙线"
    },
    {
      "id": "measurement-basis-diagram",
      "name": "原始户型 · 编号对照图",
      "url": "/assets/measurements/%E5%8E%9F%E5%A7%8B%E6%88%B7%E5%9E%8B%E7%BC%96%E5%8F%B7%E5%9B%BE.png",
      "category": "现场资料",
      "room": "全屋",
      "date": "2026-12-09",
      "source": "用户填写原始户型尺寸；空项暂估，不自动改变酷家乐墙线"
    }
  ],
  "originalDrawing": {
    "revision": "original-redraw-20261209-r1",
    "sourceSha256": "a355624f8f3f8212001d541fb52648e3eeec55b0b5375c37a2a49b79aedc41bb",
    "geometrySha256": "7cf5c9faf6ea48790000d9b5d93714f6876083ed90b13ae74c02ffd5df6d3701",
    "status": "暂估闭合稿，15项原填尺寸用于轮廓，4项原值待核",
    "files": [
      {
        "id": "original-redraw-png",
        "name": "原始户型图 · 按新尺寸重绘",
        "url": "/assets/original-redraw/original-floor-plan-20261209-r1.png",
        "type": "image/png",
        "category": "原始资料",
        "room": "全屋",
        "date": "2026-12-09",
        "source": "按用户原填尺寸重绘：15项用于轮廓、4项保留待核；门窗及墙厚暂估；不是改造稿或施工图。"
      },
      {
        "id": "original-redraw-svg",
        "name": "原始户型图 · 按新尺寸重绘（矢量）",
        "url": "/assets/original-redraw/original-floor-plan-20261209-r1.svg",
        "type": "image/svg+xml",
        "category": "原始资料",
        "room": "全屋",
        "date": "2026-12-09",
        "source": "按用户原填尺寸重绘：15项用于轮廓、4项保留待核；门窗及墙厚暂估；不是改造稿或施工图。"
      }
    ]
  }
};
