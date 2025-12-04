const PRODUCTS = [
  {
    id: 1,
    category: { en: "Plastic", cn: "塑料制品" },
    name: {
      en: "Prestee 16oz Clear PET Plastic Cups (400 Count)",
      cn: "Prestee 16盎司透明PET塑料杯 (400只装)"
    },
    desc: {
      en: "Crystal clear, disposable PET cups perfect for beer, cold beverages, and holiday parties. Crack-resistant design ensures durability for any event.",
      cn: "晶莹剔透的一次性PET杯，非常适合啤酒、冷饮和节日派对。防裂设计确保任何活动的耐用性。"
    },
    img: "assets/img/plastic/1.jpg",
    imgs: [
      "assets/img/plastic/1.jpg",
      "assets/img/plastic/1.1.jpg",
      "assets/img/plastic/1.2.jpg",
      "assets/img/plastic/1.3.jpg"
    ]
  },
  {
    id: 2,
    category: { en: "Plastic", cn: "塑料制品" },
    name: {
      en: "SACATR Heavy Duty Clear Plastic Spoons (1000 Count)",
      cn: "SACATR 重型透明塑料勺 (1000支装)"
    },
    desc: {
      en: "Premium heavyweight disposable spoons, BPA-free and heat resistant. Ideal for catering, parties, and everyday use without bending or breaking.",
      cn: "优质重型一次性勺子，不含BPA且耐热。非常适合餐饮、派对和日常使用，不易弯曲或折断。"
    },
    img: "assets/img/plastic/2.jpg",
    imgs: [
      "assets/img/plastic/2.jpg",
      "assets/img/plastic/2.1.jpg",
      "assets/img/plastic/2.2.jpg",
      "assets/img/plastic/2.3.jpg"
    ]
  },
  {
    id: 3,
    category: { en: "Plastic", cn: "塑料制品" },
    name: {
      en: "Self-Adhesive Clear Cellophane Bags 9x12 Inch (100 Pieces)",
      cn: "自粘透明玻璃纸包装袋 9x12英寸 (100个)"
    },
    desc: {
      en: "High-clarity self-sealing bags perfect for packaging clothing and t-shirts. Provides a professional look while protecting merchandise from dust.",
      cn: "高透明度自封袋，非常适合包装服装和T恤。在保护商品免受灰尘侵害的同时提供专业外观。"
    },
    img: "assets/img/plastic/3.jpg",
    imgs: [
      "assets/img/plastic/3.jpg",
      "assets/img/plastic/3.1.jpg",
      "assets/img/plastic/3.2.jpg",
      "assets/img/plastic/3.3.jpg"
    ]
  },
  {
    id: 4,
    category: { en: "Plastic", cn: "塑料制品" },
    name: {
      en: "Multipurpose Cleaning Storage Caddy (1.85 Gallon)",
      cn: "多功能清洁收纳手提篮 (1.85加仑)"
    },
    desc: {
      en: "Durable gray and orange plastic caddy with a comfortable handle. Large capacity for organizing cleaning supplies for home or industrial use.",
      cn: "耐用的灰橙色塑料手提篮，配有舒适手柄。大容量设计，适合家庭或工业用途的清洁用品收纳。"
    },
    img: "assets/img/plastic/4.jpg",
    imgs: [
      "assets/img/plastic/4.jpg",
      "assets/img/plastic/4.1.jpg",
      "assets/img/plastic/4.2.jpg",
      "assets/img/plastic/4.3.jpg"
    ]
  },
  {
    id: 5,
    category: { en: "Plastic", cn: "塑料制品" },
    name: {
      en: "16oz Clear Plastic Refillable Bottles (Pack of 2)",
      cn: "16盎司透明塑料可再填充瓶 (2个装)"
    },
    desc: {
      en: "Squeezable empty bottles with black disc top caps. BPA-free, perfect for shampoo, lotions, and creams. Made in USA.",
      cn: "带黑色碟盖的可挤压空瓶。不含BPA，非常适合洗发水、乳液和面霜。美国制造。"
    },
    img: "assets/img/plastic/5.jpg",
    imgs: [
      "assets/img/plastic/5.jpg",
      "assets/img/plastic/5.1.jpg",
      "assets/img/plastic/5.2.jpg",
      "assets/img/plastic/5.3.jpg"
    ]
  },
  {
    id: 6,
    category: { en: "Plastic", cn: "塑料制品" },
    name: {
      en: "Utility Clear Plastic Ice Scooper (6-ounce)",
      cn: "多用途透明塑料冰铲 (6盎司)"
    },
    desc: {
      en: "Dishwasher safe kitchen scoop suitable for weddings, bars, ice buckets, and popcorn. Durable and hygienic design.",
      cn: "可机洗厨房铲，适用于婚礼、酒吧、冰桶和爆米花。设计耐用且卫生。"
    },
    img: "assets/img/plastic/6.jpg",
    imgs: [
      "assets/img/plastic/6.jpg",
      "assets/img/plastic/6.1.jpg",
      "assets/img/plastic/6.2.jpg",
      "assets/img/plastic/6.3.jpg"
    ]
  },
  {
    id: 7,
    category: { en: "Plastic", cn: "塑料制品" },
    name: {
      en: "Heavy Duty Clear Plastic Silverware Set (400 Count)",
      cn: "重型透明塑料餐具套装 (400件)"
    },
    desc: {
      en: "Includes 160 forks, 160 spoons, and 80 knives. BPA-free and heat resistant, providing a premium dining experience for large gatherings.",
      cn: "包含160把叉子、160把勺子和80把刀。不含BPA且耐热，为大型聚会提供优质的用餐体验。"
    },
    img: "assets/img/plastic/7.jpg",
    imgs: [
      "assets/img/plastic/7.jpg",
      "assets/img/plastic/7.1.jpg",
      "assets/img/plastic/7.2.jpg",
      "assets/img/plastic/7.3.jpg"
    ]
  },
  {
    id: 8,
    category: { en: "Plastic", cn: "塑料制品" },
    name: {
      en: "Versapour Clear Plastic Pitcher (60 Ounces)",
      cn: "Versapour透明塑料水壶 (60盎司)"
    },
    desc: {
      en: "Commercial grade tall pitcher designed for restaurants and catering. Features a unique spout for controlled pouring without spills.",
      cn: "专为餐厅和餐饮设计的商业级高水壶。具有独特的壶嘴设计，可控制倾倒且不溢出。"
    },
    img: "assets/img/plastic/8.jpg",
    imgs: [
      "assets/img/plastic/8.jpg",
      "assets/img/plastic/8.1.jpg",
      "assets/img/plastic/8.2.jpg",
      "assets/img/plastic/8.3.jpg"
    ]
  },
  {
    id: 9,
    category: { en: "Plastic", cn: "塑料制品" },
    name: {
      en: "White Merchandise Bags with Die Cut Handle (100 Pack)",
      cn: "白色模切手提购物袋 (100个装)"
    },
    desc: {
      en: "9x12 inch glossy plastic bags ideal for retail, gifts, and trade shows. Strong material with reinforced handles for reliability.",
      cn: "9x12英寸光面塑料袋，是零售、礼品和贸易展览的理想选择。材料坚固，手柄加固，可靠耐用。"
    },
    img: "assets/img/plastic/9.jpg",
    imgs: [
      "assets/img/plastic/9.jpg",
      "assets/img/plastic/9.1.jpg",
      "assets/img/plastic/9.2.jpg",
      "assets/img/plastic/9.3.jpg"
    ]
  },
  {
    id: 10,
    category: { en: "Plastic", cn: "塑料制品" },
    name: {
      en: "Deluxe Carry Caddy for Delivery & Cleaning",
      cn: "豪华外卖与清洁手提篮"
    },
    desc: {
      en: "Versatile black caddy perfect for food delivery drivers (Uber Eats/Postmates) or holding cleaning products and water bottles.",
      cn: "多功能黑色手提篮，非常适合外卖司机（Uber Eats/Postmates）或放置清洁用品和水瓶。"
    },
    img: "assets/img/plastic/10.jpg",
    imgs: [
      "assets/img/plastic/10.jpg",
      "assets/img/plastic/10.1.jpg",
      "assets/img/plastic/10.2.jpg",
      "assets/img/plastic/10.3.jpg"
    ]
  },
  {
    id: 11,
    category: { en: "Plastic", cn: "塑料制品" },
    name: {
      en: "Red & Clear Plastic Silverware Set (180 Pack)",
      cn: "红透明塑料餐具套装 (180件装)"
    },
    desc: {
      en: "Colorful heavy-duty utensil set including 60 forks, 60 knives, and 60 spoons. Great for picnics, office parties, and daily use.",
      cn: "色彩鲜艳的重型餐具套装，包括60把叉子、60把刀和60把勺子。非常适合野餐、办公室派对和日常使用。"
    },
    img: "assets/img/plastic/11.jpg",
    imgs: [
      "assets/img/plastic/11.jpg",
      "assets/img/plastic/11.1.jpg",
      "assets/img/plastic/11.2.jpg",
      "assets/img/plastic/11.3.jpg"
    ]
  },
  {
    id: 12,
    category: { en: "Plastic", cn: "塑料制品" },
    name: {
      en: "Heavy-Duty Industrial Dust Pan (12.25 Inch)",
      cn: "重型工业垃圾铲 (12.25英寸)"
    },
    desc: {
      en: "Charcoal colored durable plastic dust pan. Ideal for industrial debris collection, professional workshops, and home cleaning.",
      cn: "炭灰色耐用塑料垃圾铲。非常适合工业垃圾收集、专业车间和家庭清洁。"
    },
    img: "assets/img/plastic/12.jpg",
    imgs: [
      "assets/img/plastic/12.jpg",
      "assets/img/plastic/12.1.jpg",
      "assets/img/plastic/12.2.jpg",
      "assets/img/plastic/12.3.jpg"
    ]
  },
  // --- METAL PRODUCTS (ID 13 - 25) ---
  {
    id: 13,
    category: { en: "Metal", cn: "金属制品" },
    name: {
      en: "Welded API 5L Line Steel Pipe",
      cn: "API 5L 焊接管线钢管"
    },
    desc: {
      en: "High-strength welded steel pipe meeting API 5L standards. Ideal for pipeline transportation systems in the petroleum and natural gas industries.",
      cn: "符合API 5L标准的高强度焊接钢管。非常适合石油和天然气行业的管道运输系统。"
    },
    img: "assets/img/metel/1.jpg",
    imgs: [
      "assets/img/metel/1.jpg",
      "assets/img/metel/1.1.jpg",
      "assets/img/metel/1.2.jpg",
      "assets/img/metel/1.3.jpg"
    ]
  },
  {
    id: 14,
    category: { en: "Metal", cn: "金属制品" },
    name: {
      en: "Custom DN100 Carbon Steel Pipe (Q345B/Q235)",
      cn: "定制DN100碳钢管 (Q345B/Q235)"
    },
    desc: {
      en: "Customizable carbon steel pipes available in various grades (Q195, Q235, Q345B). Durable and versatile for structural and fluid transmission applications.",
      cn: "可定制的各种等级（Q195、Q235、Q345B）碳钢管。耐用且用途广泛，适用于结构和流体传输应用。"
    },
    img: "assets/img/metel/2.jpg",
    imgs: [
      "assets/img/metel/2.jpg",
      "assets/img/metel/2.1.jpg",
      "assets/img/metel/2.2.jpg",
      "assets/img/metel/2.3.jpg"
    ]
  },
  {
    id: 15,
    category: { en: "Metal", cn: "金属制品" },
    name: {
      en: "Q345 Mild Carbon Steel Square/Rectangular Tube",
      cn: "Q345低碳钢方矩管"
    },
    desc: {
      en: "Black mild carbon steel pipes available in square and rectangular shapes. Perfect for construction frameworks, machinery parts, and structural support.",
      cn: "黑色低碳钢管，有方形和矩形可供选择。非常适合建筑框架、机械零件和结构支撑。"
    },
    img: "assets/img/metel/3.jpg",
    imgs: [
      "assets/img/metel/3.jpg",
      "assets/img/metel/3.1.jpg",
      "assets/img/metel/3.2.jpg",
      "assets/img/metel/3.3.jpg"
    ]
  },
  {
    id: 16,
    category: { en: "Metal", cn: "金属制品" },
    name: {
      en: "ASTM A53/A178C Carbon Steel Pipe",
      cn: "ASTM A53/A178C 碳钢管"
    },
    desc: {
      en: "Standard specification carbon steel pipe suitable for welding, bending, and flanging. Widely used in high-pressure applications and boiler tubes.",
      cn: "标准规格碳钢管，适合焊接、弯曲和翻边。广泛应用于高压应用和锅炉管。"
    },
    img: "assets/img/metel/4.jpg",
    imgs: [
      "assets/img/metel/4.jpg",
      "assets/img/metel/4.1.jpg",
      "assets/img/metel/4.2.jpg",
      "assets/img/metel/4.3.jpg"
    ]
  },
  {
    id: 17,
    category: { en: "Metal", cn: "金属制品" },
    name: {
      en: "Bright 304/201 Stainless Steel Wire Rods",
      cn: "光亮304/201不锈钢盘条"
    },
    desc: {
      en: "High-quality stainless steel wire rods (0.15mm-3mm). Features a bright finish and excellent corrosion resistance, suitable for weaving and welding.",
      cn: "高品质不锈钢盘条（0.15mm-3mm）。表面光亮，耐腐蚀性极佳，适用于编织和焊接。"
    },
    img: "assets/img/metel/5.jpg",
    imgs: [
      "assets/img/metel/5.jpg",
      "assets/img/metel/5.1.jpg",
      "assets/img/metel/5.2.jpg",
      "assets/img/metel/5.3.jpg"
    ]
  },
  {
    id: 18,
    category: { en: "Metal", cn: "金属制品" },
    name: {
      en: "316/310 Stainless Steel Wire for Scourers",
      cn: "用于制作清洁球的316/310不锈钢丝"
    },
    desc: {
      en: "Durable 1mm-2mm stainless steel wire designed for manufacturing kitchen scourers. Resistant to rust and wear, ensuring long-lasting cleaning performance.",
      cn: "专为制造厨房清洁球设计的耐用1mm-2mm不锈钢丝。防锈耐磨，确保持久的清洁性能。"
    },
    img: "assets/img/metel/6.jpg",
    imgs: [
      "assets/img/metel/6.jpg",
      "assets/img/metel/6.1.jpg",
      "assets/img/metel/6.2.jpg",
      "assets/img/metel/6.3.jpg"
    ]
  },
  {
    id: 19,
    category: { en: "Metal", cn: "金属制品" },
    name: {
      en: "Galvanized Mild Steel Angle Bar (L-Shape)",
      cn: "镀锌低碳钢角钢 (L型)"
    },
    desc: {
      en: "Structural L-shaped angle steel. Galvanized for enhanced rust protection, essential for construction framing, shelves, and brackets.",
      cn: "结构L型角钢。镀锌处理增强了防锈保护，是建筑框架、货架和支架的必备材料。"
    },
    img: "assets/img/metel/7.jpg",
    imgs: [
      "assets/img/metel/7.jpg",
      "assets/img/metel/7.1.jpg",
      "assets/img/metel/7.2.jpg",
      "assets/img/metel/7.3.jpg"
    ]
  },
  {
    id: 20,
    category: { en: "Metal", cn: "金属制品" },
    name: {
      en: "Q235 Alloy Construction Channel Steel",
      cn: "Q235合金建筑槽钢"
    },
    desc: {
      en: "Standard Q235 alloy steel channel bars (10#/20#/40#). Provides superior load-bearing capacity for building structures and industrial machinery.",
      cn: "标准Q235合金槽钢（10#/20#/40#）。为建筑结构和工业机械提供卓越的承重能力。"
    },
    img: "assets/img/metel/8.jpg",
    imgs: [
      "assets/img/metel/8.jpg",
      "assets/img/metel/8.1.jpg",
      "assets/img/metel/8.2.jpg",
      "assets/img/metel/8.3.jpg"
    ]
  },
  {
    id: 21,
    category: { en: "Metal", cn: "金属制品" },
    name: {
      en: "Structural Steel H-Beam (Q235B/Q345B)",
      cn: "结构钢H型钢 (Q235B/Q345B)"
    },
    desc: {
      en: "Hot rolled steel H-beams with high structural integrity. Ideal for columns, beams, and heavy construction projects requiring strong support.",
      cn: "具有高结构完整性的热轧H型钢。非常适合需要强力支撑的柱、梁和重型建筑项目。"
    },
    img: "assets/img/metel/9.jpg",
    imgs: [
      "assets/img/metel/9.jpg",
      "assets/img/metel/9.1.jpg",
      "assets/img/metel/9.2.jpg",
      "assets/img/metel/9.3.jpg"
    ]
  },
  {
    id: 22,
    category: { en: "Metal", cn: "金属制品" },
    name: {
      en: "SPCC/Q195 Cold Rolled Steel Coil",
      cn: "SPCC/Q195 冷轧钢卷"
    },
    desc: {
      en: "Smooth finish cold rolled steel coils with excellent formability. Widely used in automobile manufacturing, appliances, and precision instruments.",
      cn: "表面光滑且成型性优异的冷轧钢卷。广泛应用于汽车制造、家电和精密仪器。"
    },
    img: "assets/img/metel/10.jpg",
    imgs: [
      "assets/img/metel/10.jpg",
      "assets/img/metel/10.1.jpg",
      "assets/img/metel/10.2.jpg",
      "assets/img/metel/10.3.jpg"
    ]
  },
  {
    id: 23,
    category: { en: "Metal", cn: "金属制品" },
    name: {
      en: "DX51D Z275 Galvanized Steel Coil",
      cn: "DX51D Z275 镀锌钢卷"
    },
    desc: {
      en: "High-quality hot-dipped galvanized steel rolls with zinc coating (Z40-Z350). Offers superior corrosion resistance for roofing, walling, and automotive parts.",
      cn: "具有锌涂层（Z40-Z350）的优质热浸镀锌钢卷。为屋顶、墙壁和汽车零部件提供卓越的耐腐蚀性。"
    },
    img: "assets/img/metel/11.jpg",
    imgs: [
      "assets/img/metel/11.jpg",
      "assets/img/metel/11.1.jpg",
      "assets/img/metel/11.2.jpg",
      "assets/img/metel/11.3.jpg"
    ]
  },
  {
    id: 24,
    category: { en: "Metal", cn: "金属制品" },
    name: {
      en: "HRC Hot Rolled Carbon Steel Coil",
      cn: "HRC 热轧碳钢卷"
    },
    desc: {
      en: "Versatile hot rolled carbon steel coils (A36/Q235). Cost-effective solution for pipes, construction structures, and industrial fabrication.",
      cn: "多用途热轧碳钢卷（A36/Q235）。用于管道、建筑结构和工业制造的经济高效解决方案。"
    },
    img: "assets/img/metel/12.jpg",
    imgs: [
      "assets/img/metel/12.jpg",
      "assets/img/metel/12.1.jpg",
      "assets/img/metel/12.2.jpg",
      "assets/img/metel/12.3.jpg"
    ]
  },
  {
    id: 25,
    category: { en: "Metal", cn: "金属制品" },
    name: {
      en: "Patterned PPGI/PPGL Color Coated Coil",
      cn: "定制图案PPGI/PPGL彩涂卷"
    },
    desc: {
      en: "Prepainted galvanized iron coils with custom patterns. Combines aesthetics with durability, perfect for decorative architectural applications and roofing.",
      cn: "带有定制图案的预涂镀锌铁卷。兼具美观与耐用性，非常适合装饰性建筑应用和屋顶。"
    },
    img: "assets/img/metel/13.jpg",
    imgs: [
      "assets/img/metel/13.jpg",
      "assets/img/metel/13.1.jpg",
      "assets/img/metel/13.2.jpg",
      "assets/img/metel/13.3.jpg"
    ]
  },
  // --- CANNED FOOD PRODUCTS (ID 26 - 38) ---
  {
    id: 26,
    category: { en: "Food", cn: "食品农产" },
    name: {
      en: "Campbell’s Chunky Hearty Bean Soup With Ham",
      cn: "坎贝尔香浓火腿豆汤 (19盎司)"
    },
    desc: {
      en: "Hearty and filling bean soup with savory ham pieces. Ready to eat, perfect for a quick and satisfying meal.",
      cn: "丰盛的豆汤配以美味的火腿块。开罐即食，是快速又满足的一餐。"
    },
    img: "assets/img/food/1.jpg",
    imgs: [
      "assets/img/food/1.jpg",
      "assets/img/food/1.1.jpg",
      "assets/img/food/1.2.jpg",
      "assets/img/food/1.3.jpg"
    ]
  },
  {
    id: 27,
    category: { en: "Food", cn: "食品农产" },
    name: {
      en: "Augason Farms Emergency Bread & Roll Mix",
      cn: "Augason Farms 应急面包预拌粉"
    },
    desc: {
      en: "Emergency food supply essential. Makes 6 loaves or 72 rolls. 10-year shelf life, ideal for long-term storage and preparedness.",
      cn: "应急食品储备必备。可制作6条面包或72个卷饼。10年保质期，非常适合长期储存和备灾。"
    },
    img: "assets/img/food/2.jpg",
    imgs: [
      "assets/img/food/2.jpg",
      "assets/img/food/2.1.jpg",
      "assets/img/food/2.2.jpg",
      "assets/img/food/2.3.jpg"
    ]
  },
  {
    id: 28,
    category: { en: "Food", cn: "食品农产" },
    name: {
      en: "Del Monte Cut Blue Lake Green Beans (No Salt)",
      cn: "德尔蒙特无盐切段青豆"
    },
    desc: {
      en: "Freshly packed Blue Lake green beans with no added salt. A healthy, versatile vegetable side dish rich in flavor.",
      cn: "新鲜包装的蓝湖青豆，无添加盐。一种健康、多用途的蔬菜配菜，风味浓郁。"
    },
    img: "assets/img/food/3.jpg",
    imgs: [
      "assets/img/food/3.jpg",
      "assets/img/food/3.1.jpg",
      "assets/img/food/3.2.jpg",
      "assets/img/food/3.3.jpg"
    ]
  },
  {
    id: 29,
    category: { en: "Food", cn: "食品农产" },
    name: {
      en: "Premium Jellied Cranberry Sauce (6 Pack)",
      cn: "优质蔓越莓果冻酱 (6罐装)"
    },
    desc: {
      en: "Sweet and tangy jellied cranberry sauce. The perfect accompaniment for holiday turkey dinners and poultry dishes.",
      cn: "甜而在口的蔓越莓果冻酱。节日火鸡晚餐和家禽菜肴的完美搭配。"
    },
    img: "assets/img/food/4.jpg",
    imgs: [
      "assets/img/food/4.jpg",
      "assets/img/food/4.1.jpg",
      "assets/img/food/4.2.jpg",
      "assets/img/food/4.3.jpg"
    ]
  },
  {
    id: 30,
    category: { en: "Food", cn: "食品农产" },
    name: {
      en: "StarKist Beef Creations Taco Style Pouch",
      cn: "StarKist 塔可风味牛肉软包装"
    },
    desc: {
      en: "Seasoned beef pouch with Taco style flavor. Convenient, protein-packed snack or meal addition, no draining required.",
      cn: "塔可风味的调味牛肉包。方便、富含蛋白质的零食或佐餐，无需沥干。"
    },
    img: "assets/img/food/5.jpg",
    imgs: [
      "assets/img/food/5.jpg",
      "assets/img/food/5.1.jpg",
      "assets/img/food/5.2.jpg",
      "assets/img/food/5.3.jpg"
    ]
  },
  {
    id: 31,
    category: { en: "Food", cn: "食品农产" },
    name: {
      en: "Whole Foods Market Organic Cannellini Beans",
      cn: "365 有机白芸豆 (15.5盎司)"
    },
    desc: {
      en: "Organic Cannellini beans with a creamy texture. Perfect for soups, salads, and Italian dishes. High in fiber.",
      cn: "口感细腻的有机白芸豆。非常适合做汤、沙拉和意大利菜肴。富含纤维。"
    },
    img: "assets/img/food/6.jpg",
    imgs: [
      "assets/img/food/6.jpg",
      "assets/img/food/6.1.jpg",
      "assets/img/food/6.2.jpg",
      "assets/img/food/6.3.jpg"
    ]
  },
  {
    id: 32,
    category: { en: "Food", cn: "食品农产" },
    name: {
      en: "Cento Certified San Marzano Peeled Tomatoes",
      cn: "Cento 圣马扎诺去皮整番茄"
    },
    desc: {
      en: "Authentic San Marzano plum tomatoes from Italy in thick puree with basil. The gold standard for pasta sauces and pizza bases.",
      cn: "来自意大利的正宗圣马扎诺李形番茄，配以浓稠的罗勒果泥。意面酱和披萨底的黄金标准。"
    },
    img: "assets/img/food/7.jpg",
    imgs: [
      "assets/img/food/7.jpg",
      "assets/img/food/7.1.jpg",
      "assets/img/food/7.2.jpg",
      "assets/img/food/7.3.jpg"
    ]
  },
  {
    id: 33,
    category: { en: "Food", cn: "食品农产" },
    name: {
      en: "SPAM Maple Flavored Canned Meat",
      cn: "SPAM 枫糖味午餐肉"
    },
    desc: {
      en: "Classic SPAM luncheon meat with a sweet maple twist. Great for breakfast sandwiches or frying for a savory-sweet treat.",
      cn: "经典的SPAM午餐肉，带有甜美的枫糖风味。非常适合做早餐三明治或煎炸享用，咸甜适口。"
    },
    img: "assets/img/food/8.jpg",
    imgs: [
      "assets/img/food/8.jpg",
      "assets/img/food/8.1.jpg",
      "assets/img/food/8.2.jpg",
      "assets/img/food/8.3.jpg"
    ]
  },
  {
    id: 34,
    category: { en: "Food", cn: "食品农产" },
    name: {
      en: "Del Monte Fresh Cut Green Beans",
      cn: "德尔蒙特鲜切青豆 (甜味)"
    },
    desc: {
      en: "Sweet and tender Blue Lake green beans. Picked at the peak of ripeness to seal in nutrition and natural taste.",
      cn: "鲜甜嫩滑的蓝湖青豆。在成熟高峰期采摘，锁住营养和自然风味。"
    },
    img: "assets/img/food/9.jpg",
    imgs: [
      "assets/img/food/9.jpg",
      "assets/img/food/9.1.jpg",
      "assets/img/food/9.2.jpg",
      "assets/img/food/9.3.jpg"
    ]
  },
  {
    id: 35,
    category: { en: "Food", cn: "食品农产" },
    name: {
      en: "Quaker Instant Oatmeal Variety Pack",
      cn: "桂格即食燕麦片 (混合口味)"
    },
    desc: {
      en: "Variety pack of instant oatmeal. A warm, nutritious, and quick breakfast option containing multiple popular flavors.",
      cn: "即食燕麦片混合装。一种温暖、营养且快速的早餐选择，包含多种受欢迎的口味。"
    },
    img: "assets/img/food/10.jpg",
    imgs: [
      "assets/img/food/10.jpg",
      "assets/img/food/10.1.jpg",
      "assets/img/food/10.2.jpg",
      "assets/img/food/10.3.jpg"
    ]
  },
  {
    id: 36,
    category: { en: "Food", cn: "食品农产" },
    name: {
      en: "Del Monte Sliced Peaches in 100% Juice",
      cn: "德尔蒙特黄桃切片 (100%果汁)"
    },
    desc: {
      en: "Sliced yellow cling peaches preserved in 100% real fruit juice. A delicious, healthy snack or dessert topping without added sugar.",
      cn: "浸泡在100%纯果汁中的黄桃切片。美味健康的零食或甜点配料，无添加糖。"
    },
    img: "assets/img/food/11.jpg",
    imgs: [
      "assets/img/food/11.jpg",
      "assets/img/food/11.1.jpg",
      "assets/img/food/11.2.jpg",
      "assets/img/food/11.3.jpg"
    ]
  },
  {
    id: 37,
    category: { en: "Food", cn: "食品农产" },
    name: {
      en: "Wendy's Chili With Beans (Canned)",
      cn: "Wendy's 经典辣豆酱"
    },
    desc: {
      en: "The famous Wendy's chili recipe now in a can. Rich, hearty beef chili with beans, perfect for a comforting meal at home.",
      cn: "著名的Wendy's辣酱配方，现已推出罐装。浓郁丰盛的牛肉豆辣酱，是居家舒适餐点的完美选择。"
    },
    img: "assets/img/food/12.jpg",
    imgs: [
      "assets/img/food/12.jpg",
      "assets/img/food/12.1.jpg",
      "assets/img/food/12.2.jpg",
      "assets/img/food/12.3.jpg"
    ]
  },
  {
    id: 38,
    category: { en: "Food", cn: "食品农产" },
    name: {
      en: "Chef Boyardee Mini Ravioli & Meatballs",
      cn: "Chef Boyardee 迷你饺子配肉丸"
    },
    desc: {
      en: "Mini pasta ravioli filled with beef and served with meatballs in tomato sauce. A kid-friendly, quick microwaveable meal.",
      cn: "迷你牛肉馅饺子配肉丸和番茄酱。适合儿童的快速微波即食餐。"
    },
    img: "assets/img/food/13.jpg",
    imgs: [
      "assets/img/food/13.jpg",
      "assets/img/food/13.1.jpg",
      "assets/img/food/13.2.jpg",
      "assets/img/food/13.3.jpg"
    ]
  },
];