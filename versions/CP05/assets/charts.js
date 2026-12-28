(function() {
  var weeklyData = [
  {
    "key": "total",
    "label": "总数据",
    "event_count": 133,
    "deck_count": 864,
    "top8_count": 864,
    "top1_count": 157,
    "class_distribution": [
      {
        "name": "🐲 碧蓝幻想",
        "value": 549,
        "itemStyle": {
          "color": "#3f8fd1"
        },
        "image": "../../assets/cards/PR-643.jpg"
      },
      {
        "name": "🐉 龙族",
        "value": 84,
        "itemStyle": {
          "color": "#e67e22"
        },
        "image": "../../assets/cards/BP15-SL15.jpg"
      },
      {
        "name": "🔮 巫师",
        "value": 71,
        "itemStyle": {
          "color": "#9b59b6"
        },
        "image": "../../assets/cards/BP19-SL10.jpg"
      },
      {
        "name": "⚔️ 皇家护卫",
        "value": 55,
        "itemStyle": {
          "color": "#3498db"
        },
        "image": "../../assets/cards/BP14-022.jpg"
      },
      {
        "name": "⛪ 主教",
        "value": 45,
        "itemStyle": {
          "color": "#f1c40f"
        },
        "image": "../../assets/cards/BP15-SL24.jpg"
      },
      {
        "name": "💀 梦魇",
        "value": 33,
        "itemStyle": {
          "color": "#2c3e50"
        },
        "image": "../../assets/cards/PR-399.jpg"
      },
      {
        "name": "🍃 精灵",
        "value": 21,
        "itemStyle": {
          "color": "#27ae60"
        },
        "image": "../../assets/cards/BP16-SL01.jpg"
      },
      {
        "name": "💎 公主连结Re:Dive",
        "value": 5,
        "itemStyle": {
          "color": "#e91e63"
        },
        "image": "../../assets/cards/CP04-SP02.jpg"
      },
      {
        "name": "🏇 赛马娘",
        "value": 1,
        "itemStyle": {
          "color": "#8bd450"
        },
        "image": "../../assets/cards/ECP01-005.jpg"
      }
    ],
    "type_distribution": [
      {
        "name": "碧蓝幻想｜暗gbf",
        "value": 218,
        "link": "decktypes/decktype-99ca9d5f3c13.html",
        "image": "../../assets/cards/CP05-SL19.jpg"
      },
      {
        "name": "碧蓝幻想｜水gbf",
        "value": 107,
        "link": "decktypes/decktype-acdd830042ac.html",
        "image": "../../assets/cards/CP05-SL11.jpg"
      },
      {
        "name": "碧蓝幻想｜光gbf",
        "value": 90,
        "link": "decktypes/decktype-c8c31a762ed2.html",
        "image": "../../assets/cards/CP05-SL01.jpg"
      },
      {
        "name": "碧蓝幻想｜风gbf",
        "value": 85,
        "link": "decktypes/decktype-94d56da6fdf5.html",
        "image": "../../assets/cards/CP05-SL03.jpg"
      },
      {
        "name": "龙族｜五妹龙",
        "value": 75,
        "link": "decktypes/decktype-7e3b69cd0c30.html",
        "image": "../../assets/cards/BP15-SL15.jpg"
      },
      {
        "name": "皇家护卫｜雷维翁皇",
        "value": 44,
        "link": "decktypes/decktype-593b0d7a6099.html",
        "image": "../../assets/cards/BP21-SL08.jpg"
      },
      {
        "name": "巫师｜二妹法",
        "value": 36,
        "link": "decktypes/decktype-f04045f27752.html",
        "image": "../../assets/cards/BP15-SL11.jpg"
      },
      {
        "name": "主教｜控教",
        "value": 20,
        "link": "decktypes/decktype-da0c322184a8.html",
        "image": "../../assets/cards/BP15-SL24.jpg"
      },
      {
        "name": "主教｜守护教",
        "value": 18,
        "link": "decktypes/decktype-75396de72bcf.html",
        "image": "../../assets/cards/BP15-SL26.jpg"
      },
      {
        "name": "碧蓝幻想｜风水gbf",
        "value": 17,
        "link": "decktypes/decktype-186a790847f6.html",
        "image": "../../assets/cards/CP05-SL03.jpg"
      },
      {
        "name": "碧蓝幻想｜土gbf",
        "value": 15,
        "link": "decktypes/decktype-313c6e6a9522.html",
        "image": "../../assets/cards/CP05-091.jpg"
      },
      {
        "name": "巫师｜学院法",
        "value": 15,
        "link": "decktypes/decktype-b9263fb83a8a.html",
        "image": "../../assets/cards/BP06-SL08.jpg"
      },
      {
        "name": "梦魇｜哥布林梦",
        "value": 14,
        "link": "decktypes/decktype-f0af484e4c57.html",
        "image": "../../assets/cards/PR-310.jpg"
      },
      {
        "name": "梦魇｜永火梦",
        "value": 13,
        "link": "decktypes/decktype-71c5492994cc.html",
        "image": "../../assets/cards/BP14-SL16.jpg"
      },
      {
        "name": "巫师｜八狱法",
        "value": 12,
        "link": "decktypes/decktype-058fd7f22075.html",
        "image": "../../assets/cards/BP19-SL10.jpg"
      },
      {
        "name": "碧蓝幻想｜火gbf",
        "value": 10,
        "link": "decktypes/decktype-a5b6cb81a5c2.html",
        "image": "../../assets/cards/CP05-SL02.jpg"
      },
      {
        "name": "皇家护卫｜金币皇",
        "value": 9,
        "link": "decktypes/decktype-bab8fae9b582.html",
        "image": "../../assets/cards/BP14-022.jpg"
      },
      {
        "name": "精灵｜猎人妖",
        "value": 8,
        "link": "decktypes/decktype-44ce1ca73386.html",
        "image": "../../assets/cards/BP20-SL01.jpg"
      },
      {
        "name": "龙族｜大哥龙",
        "value": 6,
        "link": "decktypes/decktype-cd6d71f47cfb.html",
        "image": "../../assets/cards/BP16-SL15.jpg"
      },
      {
        "name": "梦魇｜nc梦",
        "value": 4,
        "link": "decktypes/decktype-bbc8f17f6035.html",
        "image": "../../assets/cards/PR-399.jpg"
      },
      {
        "name": "巫师｜超越法",
        "value": 4,
        "link": "decktypes/decktype-7459bf557907.html",
        "image": "../../assets/cards/BP01-057.jpg"
      },
      {
        "name": "碧蓝幻想｜水火gbf",
        "value": 4,
        "link": "decktypes/decktype-68652bfd1f96.html",
        "image": "../../assets/cards/CP05-SL10.jpg"
      },
      {
        "name": "公主连结Re:Dive｜法术PCR",
        "value": 4,
        "link": "decktypes/decktype-deb2d8e95565.html",
        "image": "../../assets/cards/CP04-SP02.jpg"
      },
      {
        "name": "精灵｜透京妖",
        "value": 3,
        "link": "decktypes/decktype-b839e822b2c1.html",
        "image": "../../assets/cards/BP18-SL01.jpg"
      },
      {
        "name": "巫师｜星星法",
        "value": 3,
        "link": "decktypes/decktype-87a84038db1f.html",
        "image": "../../assets/cards/BP11-035.jpg"
      },
      {
        "name": "主教｜纹章教",
        "value": 3,
        "link": "decktypes/decktype-c068a8ef6610.html",
        "image": "../../assets/cards/BP20-093.jpg"
      },
      {
        "name": "精灵｜妖精妖",
        "value": 2,
        "link": "decktypes/decktype-217b5e054fbc.html",
        "image": "../../assets/cards/BP16-SL01.jpg"
      },
      {
        "name": "碧蓝幻想｜暗风gbf",
        "value": 2,
        "link": "decktypes/decktype-1f231c2e06c0.html",
        "image": "../../assets/cards/CP05-SL19.jpg"
      },
      {
        "name": "精灵｜连击妖",
        "value": 2,
        "link": "decktypes/decktype-826de03f0f61.html",
        "image": "../../assets/cards/ECP02-SL04.jpg"
      },
      {
        "name": "精灵｜人偶妖",
        "value": 2,
        "link": "decktypes/decktype-4347111b0e67.html",
        "image": "../../assets/cards/BP19-008.jpg"
      },
      {
        "name": "精灵｜兽妖",
        "value": 2,
        "link": "decktypes/decktype-c2ac43fe870c.html",
        "image": "../../assets/cards/BP21-001.jpg"
      },
      {
        "name": "龙族｜小凤龙",
        "value": 2,
        "link": "decktypes/decktype-e966f3ffc9bd.html",
        "image": "../../assets/cards/BP16-SL15.jpg"
      },
      {
        "name": "精灵｜哥布林妖",
        "value": 2,
        "link": "decktypes/decktype-786184f4fedc.html",
        "image": "../../assets/cards/PR-310.jpg"
      },
      {
        "name": "皇家护卫｜天使皇",
        "value": 1,
        "link": "decktypes/decktype-2b0efb008539.html",
        "image": "../../assets/cards/BP09-106.jpg"
      },
      {
        "name": "碧蓝幻想｜暗水gbf",
        "value": 1,
        "link": "decktypes/decktype-dcd030fb1902.html",
        "image": "../../assets/cards/CP05-SL19.jpg"
      },
      {
        "name": "主教｜节奏教",
        "value": 1,
        "link": "decktypes/decktype-b9c3d7da07ee.html",
        "image": "../../assets/cards/PR-415.jpg"
      },
      {
        "name": "巫师｜小卖部法",
        "value": 1,
        "link": "decktypes/decktype-aa7a697c0ec2.html",
        "image": "../../assets/cards/BP09-041.jpg"
      },
      {
        "name": "主教｜护符教",
        "value": 1,
        "link": "decktypes/decktype-79c6992b28db.html",
        "image": "../../assets/cards/BP19-SL23.jpg"
      },
      {
        "name": "赛马娘｜横马",
        "value": 1,
        "link": "decktypes/decktype-5a0677b37803.html",
        "image": "../../assets/cards/ECP01-005.jpg"
      },
      {
        "name": "梦魇｜八狱梦",
        "value": 1,
        "link": "decktypes/decktype-7a481475a6b5.html",
        "image": "../../assets/cards/BP19-080.jpg"
      },
      {
        "name": "主教｜耶拉教",
        "value": 1,
        "link": "decktypes/decktype-754c9f89f7d7.html",
        "image": "../../assets/cards/BP18-100.jpg"
      },
      {
        "name": "主教｜宇宙教",
        "value": 1,
        "link": "decktypes/decktype-6bdb34ded311.html",
        "image": "../../assets/cards/PR-514.jpg"
      },
      {
        "name": "公主连结Re:Dive｜跳费PCR",
        "value": 1,
        "link": "decktypes/decktype-bfb6320cd8c6.html",
        "image": "../../assets/cards/PR-505.jpg"
      },
      {
        "name": "梦魇｜削手梦",
        "value": 1,
        "link": "decktypes/decktype-dfb30b7dc558.html",
        "image": "../../assets/cards/BP05-SL14.jpg"
      },
      {
        "name": "龙族｜武斗龙",
        "value": 1,
        "link": "decktypes/decktype-c4187e008e9c.html",
        "image": "../../assets/cards/BP18-058.jpg"
      },
      {
        "name": "皇家护卫｜铺场皇",
        "value": 1,
        "link": "decktypes/decktype-73a3a8508e82.html",
        "image": "../../assets/cards/BP06-SL05.jpg"
      }
    ],
    "top_types": [
      {
        "class": "碧蓝幻想",
        "category": "暗gbf",
        "count": 218,
        "best": "1/51",
        "link": "decktypes/decktype-99ca9d5f3c13.html",
        "image": "../../assets/cards/CP05-SL19.jpg"
      },
      {
        "class": "碧蓝幻想",
        "category": "水gbf",
        "count": 107,
        "best": "1/38",
        "link": "decktypes/decktype-acdd830042ac.html",
        "image": "../../assets/cards/CP05-SL11.jpg"
      },
      {
        "class": "碧蓝幻想",
        "category": "光gbf",
        "count": 90,
        "best": "1/38",
        "link": "decktypes/decktype-c8c31a762ed2.html",
        "image": "../../assets/cards/CP05-SL01.jpg"
      },
      {
        "class": "碧蓝幻想",
        "category": "风gbf",
        "count": 85,
        "best": "2/53",
        "link": "decktypes/decktype-94d56da6fdf5.html",
        "image": "../../assets/cards/CP05-SL03.jpg"
      },
      {
        "class": "龙族",
        "category": "五妹龙",
        "count": 75,
        "best": "1/40",
        "link": "decktypes/decktype-7e3b69cd0c30.html",
        "image": "../../assets/cards/BP15-SL15.jpg"
      },
      {
        "class": "皇家护卫",
        "category": "雷维翁皇",
        "count": 44,
        "best": "1/22",
        "link": "decktypes/decktype-593b0d7a6099.html",
        "image": "../../assets/cards/BP21-SL08.jpg"
      },
      {
        "class": "巫师",
        "category": "二妹法",
        "count": 36,
        "best": "2/51",
        "link": "decktypes/decktype-f04045f27752.html",
        "image": "../../assets/cards/BP15-SL11.jpg"
      },
      {
        "class": "主教",
        "category": "控教",
        "count": 20,
        "best": "1/25",
        "link": "decktypes/decktype-da0c322184a8.html",
        "image": "../../assets/cards/BP15-SL24.jpg"
      },
      {
        "class": "主教",
        "category": "守护教",
        "count": 18,
        "best": "3/37",
        "link": "decktypes/decktype-75396de72bcf.html",
        "image": "../../assets/cards/BP15-SL26.jpg"
      },
      {
        "class": "碧蓝幻想",
        "category": "风水gbf",
        "count": 17,
        "best": "1/53",
        "link": "decktypes/decktype-186a790847f6.html",
        "image": "../../assets/cards/CP05-SL03.jpg"
      },
      {
        "class": "碧蓝幻想",
        "category": "土gbf",
        "count": 15,
        "best": "1/18",
        "link": "decktypes/decktype-313c6e6a9522.html",
        "image": "../../assets/cards/CP05-091.jpg"
      },
      {
        "class": "巫师",
        "category": "学院法",
        "count": 15,
        "best": "1/18",
        "link": "decktypes/decktype-b9263fb83a8a.html",
        "image": "../../assets/cards/BP06-SL08.jpg"
      }
    ],
    "scope_summary": "截至本次周一早上9点的最后一次数据统计，总数据共收录133场有效赛事、864套有排名记录的卡组，其中上位卡组864套、冠军卡组157套。从上位职业分布看，碧蓝幻想549套（63.5%）、龙族84套（9.7%）构成本范围的主要出场面，冠军侧则以碧蓝幻想101套（64.3%）、龙族19套（12.1%）表现最突出。卡组类型方面，碧蓝幻想「暗gbf」218套（25.2%，最好1/51）、碧蓝幻想「水gbf」107套（12.4%，最好1/38）、碧蓝幻想「光gbf」90套（10.4%，最好1/38）位居前列，说明环境核心集中在少数成熟体系。单套成绩最佳的是碧蓝幻想「风水gbf」，由ハセガワ使用，成绩为1/53，成绩系数0.0189。整体来看，前10%成绩卡组共有320套，占全部记录37.0%；后续应继续跟踪头部卡组占比变化，以及中小众类型是否能稳定进入高顺位。"
  },
  {
    "key": "2026/12/25",
    "label": "2026/12/25-2026/12/31",
    "event_count": 22,
    "deck_count": 144,
    "top8_count": 144,
    "top1_count": 26,
    "class_distribution": [
      {
        "name": "🐲 碧蓝幻想",
        "value": 91,
        "itemStyle": {
          "color": "#3f8fd1"
        },
        "image": "../../assets/cards/PR-643.jpg"
      },
      {
        "name": "🔮 巫师",
        "value": 13,
        "itemStyle": {
          "color": "#9b59b6"
        },
        "image": "../../assets/cards/BP15-SL11.jpg"
      },
      {
        "name": "🐉 龙族",
        "value": 12,
        "itemStyle": {
          "color": "#e67e22"
        },
        "image": "../../assets/cards/BP15-SL15.jpg"
      },
      {
        "name": "⚔️ 皇家护卫",
        "value": 11,
        "itemStyle": {
          "color": "#3498db"
        },
        "image": "../../assets/cards/BP21-SL08.jpg"
      },
      {
        "name": "⛪ 主教",
        "value": 7,
        "itemStyle": {
          "color": "#f1c40f"
        },
        "image": "../../assets/cards/BP15-SL24.jpg"
      },
      {
        "name": "💀 梦魇",
        "value": 6,
        "itemStyle": {
          "color": "#2c3e50"
        },
        "image": "../../assets/cards/PR-310.jpg"
      },
      {
        "name": "🍃 精灵",
        "value": 3,
        "itemStyle": {
          "color": "#27ae60"
        },
        "image": "../../assets/cards/BP20-SL01.jpg"
      },
      {
        "name": "💎 公主连结Re:Dive",
        "value": 1,
        "itemStyle": {
          "color": "#e91e63"
        },
        "image": "../../assets/cards/CP04-SP02.jpg"
      }
    ],
    "type_distribution": [
      {
        "name": "碧蓝幻想｜暗gbf",
        "value": 43,
        "link": "decktypes/decktype-99ca9d5f3c13.html",
        "image": "../../assets/cards/CP05-SL19.jpg"
      },
      {
        "name": "碧蓝幻想｜水gbf",
        "value": 22,
        "link": "decktypes/decktype-acdd830042ac.html",
        "image": "../../assets/cards/CP05-SL11.jpg"
      },
      {
        "name": "碧蓝幻想｜光gbf",
        "value": 13,
        "link": "decktypes/decktype-c8c31a762ed2.html",
        "image": "../../assets/cards/CP05-SL01.jpg"
      },
      {
        "name": "龙族｜五妹龙",
        "value": 12,
        "link": "decktypes/decktype-7e3b69cd0c30.html",
        "image": "../../assets/cards/BP15-SL15.jpg"
      },
      {
        "name": "碧蓝幻想｜风gbf",
        "value": 10,
        "link": "decktypes/decktype-94d56da6fdf5.html",
        "image": "../../assets/cards/CP05-SL03.jpg"
      },
      {
        "name": "皇家护卫｜雷维翁皇",
        "value": 8,
        "link": "decktypes/decktype-593b0d7a6099.html",
        "image": "../../assets/cards/BP21-SL08.jpg"
      },
      {
        "name": "巫师｜二妹法",
        "value": 6,
        "link": "decktypes/decktype-f04045f27752.html",
        "image": "../../assets/cards/BP15-SL11.jpg"
      },
      {
        "name": "主教｜控教",
        "value": 5,
        "link": "decktypes/decktype-da0c322184a8.html",
        "image": "../../assets/cards/BP15-SL24.jpg"
      },
      {
        "name": "梦魇｜哥布林梦",
        "value": 3,
        "link": "decktypes/decktype-f0af484e4c57.html",
        "image": "../../assets/cards/PR-310.jpg"
      },
      {
        "name": "巫师｜学院法",
        "value": 2,
        "link": "decktypes/decktype-b9263fb83a8a.html",
        "image": "../../assets/cards/BP06-SL08.jpg"
      },
      {
        "name": "巫师｜星星法",
        "value": 2,
        "link": "decktypes/decktype-87a84038db1f.html",
        "image": "../../assets/cards/BP11-035.jpg"
      },
      {
        "name": "皇家护卫｜金币皇",
        "value": 2,
        "link": "decktypes/decktype-bab8fae9b582.html",
        "image": "../../assets/cards/BP14-022.jpg"
      },
      {
        "name": "梦魇｜永火梦",
        "value": 2,
        "link": "decktypes/decktype-71c5492994cc.html",
        "image": "../../assets/cards/BP14-SL16.jpg"
      },
      {
        "name": "精灵｜猎人妖",
        "value": 2,
        "link": "decktypes/decktype-44ce1ca73386.html",
        "image": "../../assets/cards/BP20-SL01.jpg"
      },
      {
        "name": "碧蓝幻想｜土gbf",
        "value": 2,
        "link": "decktypes/decktype-313c6e6a9522.html",
        "image": "../../assets/cards/CP05-091.jpg"
      },
      {
        "name": "碧蓝幻想｜风水gbf",
        "value": 1,
        "link": "decktypes/decktype-186a790847f6.html",
        "image": "../../assets/cards/CP05-SL03.jpg"
      },
      {
        "name": "巫师｜八狱法",
        "value": 1,
        "link": "decktypes/decktype-058fd7f22075.html",
        "image": "../../assets/cards/BP19-SL10.jpg"
      },
      {
        "name": "巫师｜超越法",
        "value": 1,
        "link": "decktypes/decktype-7459bf557907.html",
        "image": "../../assets/cards/BP01-057.jpg"
      },
      {
        "name": "梦魇｜nc梦",
        "value": 1,
        "link": "decktypes/decktype-bbc8f17f6035.html",
        "image": "../../assets/cards/PR-399.jpg"
      },
      {
        "name": "巫师｜小卖部法",
        "value": 1,
        "link": "decktypes/decktype-aa7a697c0ec2.html",
        "image": "../../assets/cards/BP09-041.jpg"
      },
      {
        "name": "主教｜护符教",
        "value": 1,
        "link": "decktypes/decktype-79c6992b28db.html",
        "image": "../../assets/cards/BP19-SL23.jpg"
      },
      {
        "name": "精灵｜兽妖",
        "value": 1,
        "link": "decktypes/decktype-c2ac43fe870c.html",
        "image": "../../assets/cards/BP21-001.jpg"
      },
      {
        "name": "公主连结Re:Dive｜法术PCR",
        "value": 1,
        "link": "decktypes/decktype-deb2d8e95565.html",
        "image": "../../assets/cards/CP04-SP02.jpg"
      },
      {
        "name": "主教｜纹章教",
        "value": 1,
        "link": "decktypes/decktype-c068a8ef6610.html",
        "image": "../../assets/cards/BP20-093.jpg"
      },
      {
        "name": "皇家护卫｜铺场皇",
        "value": 1,
        "link": "decktypes/decktype-73a3a8508e82.html",
        "image": "../../assets/cards/BP06-SL05.jpg"
      }
    ],
    "top_types": [
      {
        "class": "碧蓝幻想",
        "category": "暗gbf",
        "count": 43,
        "best": "1/51",
        "link": "decktypes/decktype-99ca9d5f3c13.html",
        "image": "../../assets/cards/CP05-SL19.jpg"
      },
      {
        "class": "碧蓝幻想",
        "category": "水gbf",
        "count": 22,
        "best": "1/25",
        "link": "decktypes/decktype-acdd830042ac.html",
        "image": "../../assets/cards/CP05-SL11.jpg"
      },
      {
        "class": "碧蓝幻想",
        "category": "光gbf",
        "count": 13,
        "best": "1/36",
        "link": "decktypes/decktype-c8c31a762ed2.html",
        "image": "../../assets/cards/CP05-SL01.jpg"
      },
      {
        "class": "龙族",
        "category": "五妹龙",
        "count": 12,
        "best": "1/29",
        "link": "decktypes/decktype-7e3b69cd0c30.html",
        "image": "../../assets/cards/BP15-SL15.jpg"
      },
      {
        "class": "碧蓝幻想",
        "category": "风gbf",
        "count": 10,
        "best": "1/16",
        "link": "decktypes/decktype-94d56da6fdf5.html",
        "image": "../../assets/cards/CP05-SL03.jpg"
      },
      {
        "class": "皇家护卫",
        "category": "雷维翁皇",
        "count": 8,
        "best": "1/12",
        "link": "decktypes/decktype-593b0d7a6099.html",
        "image": "../../assets/cards/BP21-SL08.jpg"
      },
      {
        "class": "巫师",
        "category": "二妹法",
        "count": 6,
        "best": "1/21",
        "link": "decktypes/decktype-f04045f27752.html",
        "image": "../../assets/cards/BP15-SL11.jpg"
      },
      {
        "class": "主教",
        "category": "控教",
        "count": 5,
        "best": "1/25",
        "link": "decktypes/decktype-da0c322184a8.html",
        "image": "../../assets/cards/BP15-SL24.jpg"
      },
      {
        "class": "梦魇",
        "category": "哥布林梦",
        "count": 3,
        "best": "1/8",
        "link": "decktypes/decktype-f0af484e4c57.html",
        "image": "../../assets/cards/PR-310.jpg"
      },
      {
        "class": "巫师",
        "category": "学院法",
        "count": 2,
        "best": "1/9",
        "link": "decktypes/decktype-b9263fb83a8a.html",
        "image": "../../assets/cards/BP06-SL08.jpg"
      },
      {
        "class": "巫师",
        "category": "星星法",
        "count": 2,
        "best": "3/21",
        "link": "decktypes/decktype-87a84038db1f.html",
        "image": "../../assets/cards/BP11-035.jpg"
      },
      {
        "class": "皇家护卫",
        "category": "金币皇",
        "count": 2,
        "best": "2/12",
        "link": "decktypes/decktype-bab8fae9b582.html",
        "image": "../../assets/cards/BP14-022.jpg"
      }
    ],
    "scope_summary": "本周在周一早上9点完成最后一次数据统计后，2026/12/25-2026/12/31共收录22场有效赛事、144套有排名记录的卡组，其中上位卡组144套、冠军卡组26套。从上位职业分布看，碧蓝幻想91套（63.2%）、巫师13套（9.0%）构成本范围的主要出场面，冠军侧则以碧蓝幻想16套（61.5%）、龙族4套（15.4%）表现最突出。卡组类型方面，碧蓝幻想「暗gbf」43套（29.9%，最好1/51）、碧蓝幻想「水gbf」22套（15.3%，最好1/25）、碧蓝幻想「光gbf」13套（9.0%，最好1/36）位居前列，说明环境核心集中在少数成熟体系。单套成绩最佳的是碧蓝幻想「暗gbf」，由まさ使用，成绩为1/51，成绩系数0.0196。整体来看，前10%成绩卡组共有55套，占全部记录38.2%；后续应继续跟踪头部卡组占比变化，以及中小众类型是否能稳定进入高顺位。"
  },
  {
    "key": "2026/12/18",
    "label": "2026/12/18-2026/12/24",
    "event_count": 24,
    "deck_count": 148,
    "top8_count": 148,
    "top1_count": 32,
    "class_distribution": [
      {
        "name": "🐲 碧蓝幻想",
        "value": 85,
        "itemStyle": {
          "color": "#3f8fd1"
        },
        "image": "../../assets/cards/PR-643.jpg"
      },
      {
        "name": "🐉 龙族",
        "value": 19,
        "itemStyle": {
          "color": "#e67e22"
        },
        "image": "../../assets/cards/BP15-SL15.jpg"
      },
      {
        "name": "🔮 巫师",
        "value": 13,
        "itemStyle": {
          "color": "#9b59b6"
        },
        "image": "../../assets/cards/BP15-SL11.jpg"
      },
      {
        "name": "⛪ 主教",
        "value": 11,
        "itemStyle": {
          "color": "#f1c40f"
        },
        "image": "../../assets/cards/BP15-SL24.jpg"
      },
      {
        "name": "🍃 精灵",
        "value": 7,
        "itemStyle": {
          "color": "#27ae60"
        },
        "image": "../../assets/cards/BP18-SL01.jpg"
      },
      {
        "name": "⚔️ 皇家护卫",
        "value": 7,
        "itemStyle": {
          "color": "#3498db"
        },
        "image": "../../assets/cards/BP21-SL08.jpg"
      },
      {
        "name": "💀 梦魇",
        "value": 6,
        "itemStyle": {
          "color": "#2c3e50"
        },
        "image": "../../assets/cards/PR-399.jpg"
      }
    ],
    "type_distribution": [
      {
        "name": "碧蓝幻想｜暗gbf",
        "value": 37,
        "link": "decktypes/decktype-99ca9d5f3c13.html",
        "image": "../../assets/cards/CP05-SL19.jpg"
      },
      {
        "name": "碧蓝幻想｜水gbf",
        "value": 16,
        "link": "decktypes/decktype-acdd830042ac.html",
        "image": "../../assets/cards/CP05-SL11.jpg"
      },
      {
        "name": "碧蓝幻想｜光gbf",
        "value": 14,
        "link": "decktypes/decktype-c8c31a762ed2.html",
        "image": "../../assets/cards/CP05-SL01.jpg"
      },
      {
        "name": "龙族｜五妹龙",
        "value": 14,
        "link": "decktypes/decktype-7e3b69cd0c30.html",
        "image": "../../assets/cards/BP15-SL15.jpg"
      },
      {
        "name": "碧蓝幻想｜风gbf",
        "value": 12,
        "link": "decktypes/decktype-94d56da6fdf5.html",
        "image": "../../assets/cards/CP05-SL03.jpg"
      },
      {
        "name": "主教｜控教",
        "value": 7,
        "link": "decktypes/decktype-da0c322184a8.html",
        "image": "../../assets/cards/BP15-SL24.jpg"
      },
      {
        "name": "皇家护卫｜雷维翁皇",
        "value": 7,
        "link": "decktypes/decktype-593b0d7a6099.html",
        "image": "../../assets/cards/BP21-SL08.jpg"
      },
      {
        "name": "巫师｜二妹法",
        "value": 6,
        "link": "decktypes/decktype-f04045f27752.html",
        "image": "../../assets/cards/BP15-SL11.jpg"
      },
      {
        "name": "巫师｜八狱法",
        "value": 5,
        "link": "decktypes/decktype-058fd7f22075.html",
        "image": "../../assets/cards/BP19-SL10.jpg"
      },
      {
        "name": "碧蓝幻想｜土gbf",
        "value": 4,
        "link": "decktypes/decktype-313c6e6a9522.html",
        "image": "../../assets/cards/CP05-091.jpg"
      },
      {
        "name": "龙族｜大哥龙",
        "value": 3,
        "link": "decktypes/decktype-cd6d71f47cfb.html",
        "image": "../../assets/cards/BP16-SL15.jpg"
      },
      {
        "name": "梦魇｜哥布林梦",
        "value": 3,
        "link": "decktypes/decktype-f0af484e4c57.html",
        "image": "../../assets/cards/PR-310.jpg"
      },
      {
        "name": "梦魇｜永火梦",
        "value": 2,
        "link": "decktypes/decktype-71c5492994cc.html",
        "image": "../../assets/cards/BP14-SL16.jpg"
      },
      {
        "name": "精灵｜透京妖",
        "value": 2,
        "link": "decktypes/decktype-b839e822b2c1.html",
        "image": "../../assets/cards/BP18-SL01.jpg"
      },
      {
        "name": "精灵｜猎人妖",
        "value": 2,
        "link": "decktypes/decktype-44ce1ca73386.html",
        "image": "../../assets/cards/BP20-SL01.jpg"
      },
      {
        "name": "主教｜守护教",
        "value": 2,
        "link": "decktypes/decktype-75396de72bcf.html",
        "image": "../../assets/cards/BP15-SL26.jpg"
      },
      {
        "name": "碧蓝幻想｜暗水gbf",
        "value": 1,
        "link": "decktypes/decktype-dcd030fb1902.html",
        "image": "../../assets/cards/CP05-SL19.jpg"
      },
      {
        "name": "梦魇｜nc梦",
        "value": 1,
        "link": "decktypes/decktype-bbc8f17f6035.html",
        "image": "../../assets/cards/PR-399.jpg"
      },
      {
        "name": "精灵｜兽妖",
        "value": 1,
        "link": "decktypes/decktype-c2ac43fe870c.html",
        "image": "../../assets/cards/BP21-001.jpg"
      },
      {
        "name": "巫师｜学院法",
        "value": 1,
        "link": "decktypes/decktype-b9263fb83a8a.html",
        "image": "../../assets/cards/BP06-SL08.jpg"
      },
      {
        "name": "精灵｜哥布林妖",
        "value": 1,
        "link": "decktypes/decktype-786184f4fedc.html",
        "image": "../../assets/cards/PR-310.jpg"
      },
      {
        "name": "碧蓝幻想｜火gbf",
        "value": 1,
        "link": "decktypes/decktype-a5b6cb81a5c2.html",
        "image": "../../assets/cards/CP05-SL02.jpg"
      },
      {
        "name": "精灵｜妖精妖",
        "value": 1,
        "link": "decktypes/decktype-217b5e054fbc.html",
        "image": "../../assets/cards/BP16-SL01.jpg"
      },
      {
        "name": "主教｜纹章教",
        "value": 1,
        "link": "decktypes/decktype-c068a8ef6610.html",
        "image": "../../assets/cards/BP20-093.jpg"
      },
      {
        "name": "主教｜宇宙教",
        "value": 1,
        "link": "decktypes/decktype-6bdb34ded311.html",
        "image": "../../assets/cards/PR-514.jpg"
      },
      {
        "name": "巫师｜超越法",
        "value": 1,
        "link": "decktypes/decktype-7459bf557907.html",
        "image": "../../assets/cards/BP01-057.jpg"
      },
      {
        "name": "龙族｜小凤龙",
        "value": 1,
        "link": "decktypes/decktype-e966f3ffc9bd.html",
        "image": "../../assets/cards/BP16-SL15.jpg"
      },
      {
        "name": "龙族｜武斗龙",
        "value": 1,
        "link": "decktypes/decktype-c4187e008e9c.html",
        "image": "../../assets/cards/BP18-058.jpg"
      }
    ],
    "top_types": [
      {
        "class": "碧蓝幻想",
        "category": "暗gbf",
        "count": 37,
        "best": "1/32",
        "link": "decktypes/decktype-99ca9d5f3c13.html",
        "image": "../../assets/cards/CP05-SL19.jpg"
      },
      {
        "class": "碧蓝幻想",
        "category": "水gbf",
        "count": 16,
        "best": "1/14",
        "link": "decktypes/decktype-acdd830042ac.html",
        "image": "../../assets/cards/CP05-SL11.jpg"
      },
      {
        "class": "碧蓝幻想",
        "category": "光gbf",
        "count": 14,
        "best": "1/20",
        "link": "decktypes/decktype-c8c31a762ed2.html",
        "image": "../../assets/cards/CP05-SL01.jpg"
      },
      {
        "class": "龙族",
        "category": "五妹龙",
        "count": 14,
        "best": "3/32",
        "link": "decktypes/decktype-7e3b69cd0c30.html",
        "image": "../../assets/cards/BP15-SL15.jpg"
      },
      {
        "class": "碧蓝幻想",
        "category": "风gbf",
        "count": 12,
        "best": "1/10",
        "link": "decktypes/decktype-94d56da6fdf5.html",
        "image": "../../assets/cards/CP05-SL03.jpg"
      },
      {
        "class": "主教",
        "category": "控教",
        "count": 7,
        "best": "1/11",
        "link": "decktypes/decktype-da0c322184a8.html",
        "image": "../../assets/cards/BP15-SL24.jpg"
      },
      {
        "class": "皇家护卫",
        "category": "雷维翁皇",
        "count": 7,
        "best": "1/9",
        "link": "decktypes/decktype-593b0d7a6099.html",
        "image": "../../assets/cards/BP21-SL08.jpg"
      },
      {
        "class": "巫师",
        "category": "二妹法",
        "count": 6,
        "best": "1/14",
        "link": "decktypes/decktype-f04045f27752.html",
        "image": "../../assets/cards/BP15-SL11.jpg"
      },
      {
        "class": "巫师",
        "category": "八狱法",
        "count": 5,
        "best": "2/14",
        "link": "decktypes/decktype-058fd7f22075.html",
        "image": "../../assets/cards/BP19-SL10.jpg"
      },
      {
        "class": "碧蓝幻想",
        "category": "土gbf",
        "count": 4,
        "best": "2/8",
        "link": "decktypes/decktype-313c6e6a9522.html",
        "image": "../../assets/cards/CP05-091.jpg"
      },
      {
        "class": "龙族",
        "category": "大哥龙",
        "count": 3,
        "best": "1/8",
        "link": "decktypes/decktype-cd6d71f47cfb.html",
        "image": "../../assets/cards/BP16-SL15.jpg"
      },
      {
        "class": "梦魇",
        "category": "哥布林梦",
        "count": 3,
        "best": "2/8",
        "link": "decktypes/decktype-f0af484e4c57.html",
        "image": "../../assets/cards/PR-310.jpg"
      }
    ],
    "scope_summary": "本周在周一早上9点完成最后一次数据统计后，2026/12/18-2026/12/24共收录24场有效赛事、148套有排名记录的卡组，其中上位卡组148套、冠军卡组32套。从上位职业分布看，碧蓝幻想85套（57.4%）、龙族19套（12.8%）构成本范围的主要出场面，冠军侧则以碧蓝幻想20套（62.5%）、龙族4套（12.5%）表现最突出。卡组类型方面，碧蓝幻想「暗gbf」37套（25.0%，最好1/32）、碧蓝幻想「水gbf」16套（10.8%，最好1/14）、碧蓝幻想「光gbf」14套（9.5%，最好1/20）位居前列，说明环境核心集中在少数成熟体系。单套成绩最佳的是碧蓝幻想「暗gbf」，由hikonyan使用，成绩为1/32，成绩系数0.0313。整体来看，前10%成绩卡组共有53套，占全部记录35.8%；后续应继续跟踪头部卡组占比变化，以及中小众类型是否能稳定进入高顺位。"
  },
  {
    "key": "2026/12/11",
    "label": "2026/12/11-2026/12/17",
    "event_count": 29,
    "deck_count": 204,
    "top8_count": 204,
    "top1_count": 39,
    "class_distribution": [
      {
        "name": "🐲 碧蓝幻想",
        "value": 128,
        "itemStyle": {
          "color": "#3f8fd1"
        },
        "image": "../../assets/cards/PR-643.jpg"
      },
      {
        "name": "🐉 龙族",
        "value": 25,
        "itemStyle": {
          "color": "#e67e22"
        },
        "image": "../../assets/cards/BP15-SL15.jpg"
      },
      {
        "name": "🔮 巫师",
        "value": 20,
        "itemStyle": {
          "color": "#9b59b6"
        },
        "image": "../../assets/cards/BP19-SL10.jpg"
      },
      {
        "name": "⚔️ 皇家护卫",
        "value": 12,
        "itemStyle": {
          "color": "#3498db"
        },
        "image": "../../assets/cards/BP21-SL08.jpg"
      },
      {
        "name": "💀 梦魇",
        "value": 7,
        "itemStyle": {
          "color": "#2c3e50"
        },
        "image": "../../assets/cards/PR-399.jpg"
      },
      {
        "name": "⛪ 主教",
        "value": 7,
        "itemStyle": {
          "color": "#f1c40f"
        },
        "image": "../../assets/cards/BP15-SL26.jpg"
      },
      {
        "name": "🍃 精灵",
        "value": 4,
        "itemStyle": {
          "color": "#27ae60"
        },
        "image": "../../assets/cards/ECP02-SL04.jpg"
      },
      {
        "name": "💎 公主连结Re:Dive",
        "value": 1,
        "itemStyle": {
          "color": "#e91e63"
        },
        "image": "../../assets/cards/CP04-SP02.jpg"
      }
    ],
    "type_distribution": [
      {
        "name": "碧蓝幻想｜暗gbf",
        "value": 54,
        "link": "decktypes/decktype-99ca9d5f3c13.html",
        "image": "../../assets/cards/CP05-SL19.jpg"
      },
      {
        "name": "碧蓝幻想｜水gbf",
        "value": 24,
        "link": "decktypes/decktype-acdd830042ac.html",
        "image": "../../assets/cards/CP05-SL11.jpg"
      },
      {
        "name": "碧蓝幻想｜光gbf",
        "value": 23,
        "link": "decktypes/decktype-c8c31a762ed2.html",
        "image": "../../assets/cards/CP05-SL01.jpg"
      },
      {
        "name": "龙族｜五妹龙",
        "value": 23,
        "link": "decktypes/decktype-7e3b69cd0c30.html",
        "image": "../../assets/cards/BP15-SL15.jpg"
      },
      {
        "name": "碧蓝幻想｜风gbf",
        "value": 18,
        "link": "decktypes/decktype-94d56da6fdf5.html",
        "image": "../../assets/cards/CP05-SL03.jpg"
      },
      {
        "name": "皇家护卫｜雷维翁皇",
        "value": 9,
        "link": "decktypes/decktype-593b0d7a6099.html",
        "image": "../../assets/cards/BP21-SL08.jpg"
      },
      {
        "name": "巫师｜二妹法",
        "value": 8,
        "link": "decktypes/decktype-f04045f27752.html",
        "image": "../../assets/cards/BP15-SL11.jpg"
      },
      {
        "name": "巫师｜学院法",
        "value": 6,
        "link": "decktypes/decktype-b9263fb83a8a.html",
        "image": "../../assets/cards/BP06-SL08.jpg"
      },
      {
        "name": "碧蓝幻想｜火gbf",
        "value": 5,
        "link": "decktypes/decktype-a5b6cb81a5c2.html",
        "image": "../../assets/cards/CP05-SL02.jpg"
      },
      {
        "name": "主教｜守护教",
        "value": 4,
        "link": "decktypes/decktype-75396de72bcf.html",
        "image": "../../assets/cards/BP15-SL26.jpg"
      },
      {
        "name": "巫师｜八狱法",
        "value": 3,
        "link": "decktypes/decktype-058fd7f22075.html",
        "image": "../../assets/cards/BP19-SL10.jpg"
      },
      {
        "name": "皇家护卫｜金币皇",
        "value": 3,
        "link": "decktypes/decktype-bab8fae9b582.html",
        "image": "../../assets/cards/BP14-022.jpg"
      },
      {
        "name": "梦魇｜nc梦",
        "value": 2,
        "link": "decktypes/decktype-bbc8f17f6035.html",
        "image": "../../assets/cards/PR-399.jpg"
      },
      {
        "name": "巫师｜超越法",
        "value": 2,
        "link": "decktypes/decktype-7459bf557907.html",
        "image": "../../assets/cards/BP01-057.jpg"
      },
      {
        "name": "碧蓝幻想｜风水gbf",
        "value": 2,
        "link": "decktypes/decktype-186a790847f6.html",
        "image": "../../assets/cards/CP05-SL03.jpg"
      },
      {
        "name": "主教｜控教",
        "value": 2,
        "link": "decktypes/decktype-da0c322184a8.html",
        "image": "../../assets/cards/BP15-SL24.jpg"
      },
      {
        "name": "梦魇｜永火梦",
        "value": 2,
        "link": "decktypes/decktype-71c5492994cc.html",
        "image": "../../assets/cards/BP14-SL16.jpg"
      },
      {
        "name": "梦魇｜哥布林梦",
        "value": 2,
        "link": "decktypes/decktype-f0af484e4c57.html",
        "image": "../../assets/cards/PR-310.jpg"
      },
      {
        "name": "碧蓝幻想｜土gbf",
        "value": 1,
        "link": "decktypes/decktype-313c6e6a9522.html",
        "image": "../../assets/cards/CP05-091.jpg"
      },
      {
        "name": "精灵｜连击妖",
        "value": 1,
        "link": "decktypes/decktype-826de03f0f61.html",
        "image": "../../assets/cards/ECP02-SL04.jpg"
      },
      {
        "name": "碧蓝幻想｜水火gbf",
        "value": 1,
        "link": "decktypes/decktype-68652bfd1f96.html",
        "image": "../../assets/cards/CP05-SL10.jpg"
      },
      {
        "name": "龙族｜小凤龙",
        "value": 1,
        "link": "decktypes/decktype-e966f3ffc9bd.html",
        "image": "../../assets/cards/BP16-SL15.jpg"
      },
      {
        "name": "巫师｜星星法",
        "value": 1,
        "link": "decktypes/decktype-87a84038db1f.html",
        "image": "../../assets/cards/BP11-035.jpg"
      },
      {
        "name": "精灵｜透京妖",
        "value": 1,
        "link": "decktypes/decktype-b839e822b2c1.html",
        "image": "../../assets/cards/BP18-SL01.jpg"
      },
      {
        "name": "龙族｜大哥龙",
        "value": 1,
        "link": "decktypes/decktype-cd6d71f47cfb.html",
        "image": "../../assets/cards/BP16-SL15.jpg"
      },
      {
        "name": "公主连结Re:Dive｜法术PCR",
        "value": 1,
        "link": "decktypes/decktype-deb2d8e95565.html",
        "image": "../../assets/cards/CP04-SP02.jpg"
      },
      {
        "name": "精灵｜哥布林妖",
        "value": 1,
        "link": "decktypes/decktype-786184f4fedc.html",
        "image": "../../assets/cards/PR-310.jpg"
      },
      {
        "name": "精灵｜人偶妖",
        "value": 1,
        "link": "decktypes/decktype-4347111b0e67.html",
        "image": "../../assets/cards/BP19-008.jpg"
      },
      {
        "name": "主教｜纹章教",
        "value": 1,
        "link": "decktypes/decktype-c068a8ef6610.html",
        "image": "../../assets/cards/BP20-093.jpg"
      },
      {
        "name": "梦魇｜削手梦",
        "value": 1,
        "link": "decktypes/decktype-dfb30b7dc558.html",
        "image": "../../assets/cards/BP05-SL14.jpg"
      }
    ],
    "top_types": [
      {
        "class": "碧蓝幻想",
        "category": "暗gbf",
        "count": 54,
        "best": "1/47",
        "link": "decktypes/decktype-99ca9d5f3c13.html",
        "image": "../../assets/cards/CP05-SL19.jpg"
      },
      {
        "class": "碧蓝幻想",
        "category": "水gbf",
        "count": 24,
        "best": "1/29",
        "link": "decktypes/decktype-acdd830042ac.html",
        "image": "../../assets/cards/CP05-SL11.jpg"
      },
      {
        "class": "碧蓝幻想",
        "category": "光gbf",
        "count": 23,
        "best": "1/38",
        "link": "decktypes/decktype-c8c31a762ed2.html",
        "image": "../../assets/cards/CP05-SL01.jpg"
      },
      {
        "class": "龙族",
        "category": "五妹龙",
        "count": 23,
        "best": "3/35",
        "link": "decktypes/decktype-7e3b69cd0c30.html",
        "image": "../../assets/cards/BP15-SL15.jpg"
      },
      {
        "class": "碧蓝幻想",
        "category": "风gbf",
        "count": 18,
        "best": "6/47",
        "link": "decktypes/decktype-94d56da6fdf5.html",
        "image": "../../assets/cards/CP05-SL03.jpg"
      },
      {
        "class": "皇家护卫",
        "category": "雷维翁皇",
        "count": 9,
        "best": "1/12",
        "link": "decktypes/decktype-593b0d7a6099.html",
        "image": "../../assets/cards/BP21-SL08.jpg"
      },
      {
        "class": "巫师",
        "category": "二妹法",
        "count": 8,
        "best": "1/8",
        "link": "decktypes/decktype-f04045f27752.html",
        "image": "../../assets/cards/BP15-SL11.jpg"
      },
      {
        "class": "巫师",
        "category": "学院法",
        "count": 6,
        "best": "1/14",
        "link": "decktypes/decktype-b9263fb83a8a.html",
        "image": "../../assets/cards/BP06-SL08.jpg"
      },
      {
        "class": "碧蓝幻想",
        "category": "火gbf",
        "count": 5,
        "best": "7/38",
        "link": "decktypes/decktype-a5b6cb81a5c2.html",
        "image": "../../assets/cards/CP05-SL02.jpg"
      },
      {
        "class": "主教",
        "category": "守护教",
        "count": 4,
        "best": "1/10",
        "link": "decktypes/decktype-75396de72bcf.html",
        "image": "../../assets/cards/BP15-SL26.jpg"
      },
      {
        "class": "巫师",
        "category": "八狱法",
        "count": 3,
        "best": "1/35",
        "link": "decktypes/decktype-058fd7f22075.html",
        "image": "../../assets/cards/BP19-SL10.jpg"
      },
      {
        "class": "皇家护卫",
        "category": "金币皇",
        "count": 3,
        "best": "2/10",
        "link": "decktypes/decktype-bab8fae9b582.html",
        "image": "../../assets/cards/BP14-022.jpg"
      }
    ],
    "scope_summary": "本周在周一早上9点完成最后一次数据统计后，2026/12/11-2026/12/17共收录29场有效赛事、204套有排名记录的卡组，其中上位卡组204套、冠军卡组39套。从上位职业分布看，碧蓝幻想128套（62.7%）、龙族25套（12.3%）构成本范围的主要出场面，冠军侧则以碧蓝幻想23套（59.0%）、巫师6套（15.4%）表现最突出。卡组类型方面，碧蓝幻想「暗gbf」54套（26.5%，最好1/47）、碧蓝幻想「水gbf」24套（11.8%，最好1/29）、碧蓝幻想「光gbf」23套（11.3%，最好1/38）位居前列，说明环境核心集中在少数成熟体系。单套成绩最佳的是碧蓝幻想「暗gbf」，由べるて使用，成绩为1/47，成绩系数0.0213。整体来看，前10%成绩卡组共有71套，占全部记录34.8%；后续应继续跟踪头部卡组占比变化，以及中小众类型是否能稳定进入高顺位。"
  },
  {
    "key": "2026/12/04",
    "label": "2026/12/04-2026/12/10",
    "event_count": 26,
    "deck_count": 152,
    "top8_count": 152,
    "top1_count": 26,
    "class_distribution": [
      {
        "name": "🐲 碧蓝幻想",
        "value": 108,
        "itemStyle": {
          "color": "#3f8fd1"
        },
        "image": "../../assets/cards/PR-643.jpg"
      },
      {
        "name": "🔮 巫师",
        "value": 14,
        "itemStyle": {
          "color": "#9b59b6"
        },
        "image": "../../assets/cards/BP06-SL08.jpg"
      },
      {
        "name": "⛪ 主教",
        "value": 7,
        "itemStyle": {
          "color": "#f1c40f"
        },
        "image": "../../assets/cards/BP15-SL26.jpg"
      },
      {
        "name": "🐉 龙族",
        "value": 7,
        "itemStyle": {
          "color": "#e67e22"
        },
        "image": "../../assets/cards/BP15-SL15.jpg"
      },
      {
        "name": "⚔️ 皇家护卫",
        "value": 6,
        "itemStyle": {
          "color": "#3498db"
        },
        "image": "../../assets/cards/BP21-SL08.jpg"
      },
      {
        "name": "💀 梦魇",
        "value": 6,
        "itemStyle": {
          "color": "#2c3e50"
        },
        "image": "../../assets/cards/BP14-SL16.jpg"
      },
      {
        "name": "🍃 精灵",
        "value": 2,
        "itemStyle": {
          "color": "#27ae60"
        },
        "image": "../../assets/cards/BP20-SL01.jpg"
      },
      {
        "name": "💎 公主连结Re:Dive",
        "value": 1,
        "itemStyle": {
          "color": "#e91e63"
        },
        "image": "../../assets/cards/CP04-SP02.jpg"
      },
      {
        "name": "🏇 赛马娘",
        "value": 1,
        "itemStyle": {
          "color": "#8bd450"
        },
        "image": "../../assets/cards/ECP01-005.jpg"
      }
    ],
    "type_distribution": [
      {
        "name": "碧蓝幻想｜暗gbf",
        "value": 42,
        "link": "decktypes/decktype-99ca9d5f3c13.html",
        "image": "../../assets/cards/CP05-SL19.jpg"
      },
      {
        "name": "碧蓝幻想｜水gbf",
        "value": 19,
        "link": "decktypes/decktype-acdd830042ac.html",
        "image": "../../assets/cards/CP05-SL11.jpg"
      },
      {
        "name": "碧蓝幻想｜光gbf",
        "value": 16,
        "link": "decktypes/decktype-c8c31a762ed2.html",
        "image": "../../assets/cards/CP05-SL01.jpg"
      },
      {
        "name": "碧蓝幻想｜风gbf",
        "value": 15,
        "link": "decktypes/decktype-94d56da6fdf5.html",
        "image": "../../assets/cards/CP05-SL03.jpg"
      },
      {
        "name": "巫师｜二妹法",
        "value": 11,
        "link": "decktypes/decktype-f04045f27752.html",
        "image": "../../assets/cards/BP15-SL11.jpg"
      },
      {
        "name": "碧蓝幻想｜风水gbf",
        "value": 8,
        "link": "decktypes/decktype-186a790847f6.html",
        "image": "../../assets/cards/CP05-SL03.jpg"
      },
      {
        "name": "龙族｜五妹龙",
        "value": 6,
        "link": "decktypes/decktype-7e3b69cd0c30.html",
        "image": "../../assets/cards/BP15-SL15.jpg"
      },
      {
        "name": "皇家护卫｜雷维翁皇",
        "value": 5,
        "link": "decktypes/decktype-593b0d7a6099.html",
        "image": "../../assets/cards/BP21-SL08.jpg"
      },
      {
        "name": "主教｜守护教",
        "value": 4,
        "link": "decktypes/decktype-75396de72bcf.html",
        "image": "../../assets/cards/BP15-SL26.jpg"
      },
      {
        "name": "梦魇｜永火梦",
        "value": 4,
        "link": "decktypes/decktype-71c5492994cc.html",
        "image": "../../assets/cards/BP14-SL16.jpg"
      },
      {
        "name": "巫师｜学院法",
        "value": 3,
        "link": "decktypes/decktype-b9263fb83a8a.html",
        "image": "../../assets/cards/BP06-SL08.jpg"
      },
      {
        "name": "主教｜控教",
        "value": 3,
        "link": "decktypes/decktype-da0c322184a8.html",
        "image": "../../assets/cards/BP15-SL24.jpg"
      },
      {
        "name": "碧蓝幻想｜火gbf",
        "value": 3,
        "link": "decktypes/decktype-a5b6cb81a5c2.html",
        "image": "../../assets/cards/CP05-SL02.jpg"
      },
      {
        "name": "碧蓝幻想｜暗风gbf",
        "value": 2,
        "link": "decktypes/decktype-1f231c2e06c0.html",
        "image": "../../assets/cards/CP05-SL19.jpg"
      },
      {
        "name": "精灵｜猎人妖",
        "value": 2,
        "link": "decktypes/decktype-44ce1ca73386.html",
        "image": "../../assets/cards/BP20-SL01.jpg"
      },
      {
        "name": "碧蓝幻想｜水火gbf",
        "value": 2,
        "link": "decktypes/decktype-68652bfd1f96.html",
        "image": "../../assets/cards/CP05-SL10.jpg"
      },
      {
        "name": "碧蓝幻想｜土gbf",
        "value": 1,
        "link": "decktypes/decktype-313c6e6a9522.html",
        "image": "../../assets/cards/CP05-091.jpg"
      },
      {
        "name": "皇家护卫｜金币皇",
        "value": 1,
        "link": "decktypes/decktype-bab8fae9b582.html",
        "image": "../../assets/cards/BP14-022.jpg"
      },
      {
        "name": "公主连结Re:Dive｜法术PCR",
        "value": 1,
        "link": "decktypes/decktype-deb2d8e95565.html",
        "image": "../../assets/cards/CP04-SP02.jpg"
      },
      {
        "name": "赛马娘｜横马",
        "value": 1,
        "link": "decktypes/decktype-5a0677b37803.html",
        "image": "../../assets/cards/ECP01-005.jpg"
      },
      {
        "name": "梦魇｜八狱梦",
        "value": 1,
        "link": "decktypes/decktype-7a481475a6b5.html",
        "image": "../../assets/cards/BP19-080.jpg"
      },
      {
        "name": "龙族｜大哥龙",
        "value": 1,
        "link": "decktypes/decktype-cd6d71f47cfb.html",
        "image": "../../assets/cards/BP16-SL15.jpg"
      },
      {
        "name": "梦魇｜哥布林梦",
        "value": 1,
        "link": "decktypes/decktype-f0af484e4c57.html",
        "image": "../../assets/cards/PR-310.jpg"
      }
    ],
    "top_types": [
      {
        "class": "碧蓝幻想",
        "category": "暗gbf",
        "count": 42,
        "best": "1/29",
        "link": "decktypes/decktype-99ca9d5f3c13.html",
        "image": "../../assets/cards/CP05-SL19.jpg"
      },
      {
        "class": "碧蓝幻想",
        "category": "水gbf",
        "count": 19,
        "best": "1/19",
        "link": "decktypes/decktype-acdd830042ac.html",
        "image": "../../assets/cards/CP05-SL11.jpg"
      },
      {
        "class": "碧蓝幻想",
        "category": "光gbf",
        "count": 16,
        "best": "1/37",
        "link": "decktypes/decktype-c8c31a762ed2.html",
        "image": "../../assets/cards/CP05-SL01.jpg"
      },
      {
        "class": "碧蓝幻想",
        "category": "风gbf",
        "count": 15,
        "best": "1/25",
        "link": "decktypes/decktype-94d56da6fdf5.html",
        "image": "../../assets/cards/CP05-SL03.jpg"
      },
      {
        "class": "巫师",
        "category": "二妹法",
        "count": 11,
        "best": "1/14",
        "link": "decktypes/decktype-f04045f27752.html",
        "image": "../../assets/cards/BP15-SL11.jpg"
      },
      {
        "class": "碧蓝幻想",
        "category": "风水gbf",
        "count": 8,
        "best": "1/23",
        "link": "decktypes/decktype-186a790847f6.html",
        "image": "../../assets/cards/CP05-SL03.jpg"
      },
      {
        "class": "龙族",
        "category": "五妹龙",
        "count": 6,
        "best": "1/18",
        "link": "decktypes/decktype-7e3b69cd0c30.html",
        "image": "../../assets/cards/BP15-SL15.jpg"
      },
      {
        "class": "皇家护卫",
        "category": "雷维翁皇",
        "count": 5,
        "best": "2/18",
        "link": "decktypes/decktype-593b0d7a6099.html",
        "image": "../../assets/cards/BP21-SL08.jpg"
      },
      {
        "class": "主教",
        "category": "守护教",
        "count": 4,
        "best": "3/37",
        "link": "decktypes/decktype-75396de72bcf.html",
        "image": "../../assets/cards/BP15-SL26.jpg"
      },
      {
        "class": "梦魇",
        "category": "永火梦",
        "count": 4,
        "best": "3/27",
        "link": "decktypes/decktype-71c5492994cc.html",
        "image": "../../assets/cards/BP14-SL16.jpg"
      },
      {
        "class": "巫师",
        "category": "学院法",
        "count": 3,
        "best": "1/18",
        "link": "decktypes/decktype-b9263fb83a8a.html",
        "image": "../../assets/cards/BP06-SL08.jpg"
      },
      {
        "class": "主教",
        "category": "控教",
        "count": 3,
        "best": "2/19",
        "link": "decktypes/decktype-da0c322184a8.html",
        "image": "../../assets/cards/BP15-SL24.jpg"
      }
    ],
    "scope_summary": "本周在周一早上9点完成最后一次数据统计后，2026/12/04-2026/12/10共收录26场有效赛事、152套有排名记录的卡组，其中上位卡组152套、冠军卡组26套。从上位职业分布看，碧蓝幻想108套（71.1%）、巫师14套（9.2%）构成本范围的主要出场面，冠军侧则以碧蓝幻想19套（73.1%）、龙族2套（7.7%）表现最突出。卡组类型方面，碧蓝幻想「暗gbf」42套（27.6%，最好1/29）、碧蓝幻想「水gbf」19套（12.5%，最好1/19）、碧蓝幻想「光gbf」16套（10.5%，最好1/37）位居前列，说明环境核心集中在少数成熟体系。单套成绩最佳的是碧蓝幻想「光gbf」，由ハセガワ使用，成绩为1/37，成绩系数0.0270。整体来看，前10%成绩卡组共有54套，占全部记录35.5%；后续应继续跟踪头部卡组占比变化，以及中小众类型是否能稳定进入高顺位。"
  },
  {
    "key": "2026/11/27",
    "label": "2026/11/27-2026/12/03",
    "event_count": 32,
    "deck_count": 216,
    "top8_count": 216,
    "top1_count": 34,
    "class_distribution": [
      {
        "name": "🐲 碧蓝幻想",
        "value": 137,
        "itemStyle": {
          "color": "#3f8fd1"
        },
        "image": "../../assets/cards/PR-643.jpg"
      },
      {
        "name": "🐉 龙族",
        "value": 21,
        "itemStyle": {
          "color": "#e67e22"
        },
        "image": "../../assets/cards/BP15-SL15.jpg"
      },
      {
        "name": "⚔️ 皇家护卫",
        "value": 19,
        "itemStyle": {
          "color": "#3498db"
        },
        "image": "../../assets/cards/BP14-022.jpg"
      },
      {
        "name": "⛪ 主教",
        "value": 13,
        "itemStyle": {
          "color": "#f1c40f"
        },
        "image": "../../assets/cards/BP15-SL24.jpg"
      },
      {
        "name": "🔮 巫师",
        "value": 11,
        "itemStyle": {
          "color": "#9b59b6"
        },
        "image": "../../assets/cards/BP15-SL11.jpg"
      },
      {
        "name": "💀 梦魇",
        "value": 8,
        "itemStyle": {
          "color": "#2c3e50"
        },
        "image": "../../assets/cards/BP14-SL16.jpg"
      },
      {
        "name": "🍃 精灵",
        "value": 5,
        "itemStyle": {
          "color": "#27ae60"
        },
        "image": "../../assets/cards/BP16-SL01.jpg"
      },
      {
        "name": "💎 公主连结Re:Dive",
        "value": 2,
        "itemStyle": {
          "color": "#e91e63"
        },
        "image": "../../assets/cards/CP04-SP02.jpg"
      }
    ],
    "type_distribution": [
      {
        "name": "碧蓝幻想｜暗gbf",
        "value": 42,
        "link": "decktypes/decktype-99ca9d5f3c13.html",
        "image": "../../assets/cards/CP05-SL19.jpg"
      },
      {
        "name": "碧蓝幻想｜风gbf",
        "value": 30,
        "link": "decktypes/decktype-94d56da6fdf5.html",
        "image": "../../assets/cards/CP05-SL03.jpg"
      },
      {
        "name": "碧蓝幻想｜水gbf",
        "value": 26,
        "link": "decktypes/decktype-acdd830042ac.html",
        "image": "../../assets/cards/CP05-SL11.jpg"
      },
      {
        "name": "碧蓝幻想｜光gbf",
        "value": 24,
        "link": "decktypes/decktype-c8c31a762ed2.html",
        "image": "../../assets/cards/CP05-SL01.jpg"
      },
      {
        "name": "龙族｜五妹龙",
        "value": 20,
        "link": "decktypes/decktype-7e3b69cd0c30.html",
        "image": "../../assets/cards/BP15-SL15.jpg"
      },
      {
        "name": "皇家护卫｜雷维翁皇",
        "value": 15,
        "link": "decktypes/decktype-593b0d7a6099.html",
        "image": "../../assets/cards/BP21-SL08.jpg"
      },
      {
        "name": "主教｜守护教",
        "value": 8,
        "link": "decktypes/decktype-75396de72bcf.html",
        "image": "../../assets/cards/BP15-SL26.jpg"
      },
      {
        "name": "碧蓝幻想｜土gbf",
        "value": 7,
        "link": "decktypes/decktype-313c6e6a9522.html",
        "image": "../../assets/cards/CP05-091.jpg"
      },
      {
        "name": "碧蓝幻想｜风水gbf",
        "value": 6,
        "link": "decktypes/decktype-186a790847f6.html",
        "image": "../../assets/cards/CP05-SL03.jpg"
      },
      {
        "name": "巫师｜二妹法",
        "value": 5,
        "link": "decktypes/decktype-f04045f27752.html",
        "image": "../../assets/cards/BP15-SL11.jpg"
      },
      {
        "name": "梦魇｜哥布林梦",
        "value": 5,
        "link": "decktypes/decktype-f0af484e4c57.html",
        "image": "../../assets/cards/PR-310.jpg"
      },
      {
        "name": "皇家护卫｜金币皇",
        "value": 3,
        "link": "decktypes/decktype-bab8fae9b582.html",
        "image": "../../assets/cards/BP14-022.jpg"
      },
      {
        "name": "梦魇｜永火梦",
        "value": 3,
        "link": "decktypes/decktype-71c5492994cc.html",
        "image": "../../assets/cards/BP14-SL16.jpg"
      },
      {
        "name": "巫师｜学院法",
        "value": 3,
        "link": "decktypes/decktype-b9263fb83a8a.html",
        "image": "../../assets/cards/BP06-SL08.jpg"
      },
      {
        "name": "主教｜控教",
        "value": 3,
        "link": "decktypes/decktype-da0c322184a8.html",
        "image": "../../assets/cards/BP15-SL24.jpg"
      },
      {
        "name": "巫师｜八狱法",
        "value": 3,
        "link": "decktypes/decktype-058fd7f22075.html",
        "image": "../../assets/cards/BP19-SL10.jpg"
      },
      {
        "name": "精灵｜猎人妖",
        "value": 2,
        "link": "decktypes/decktype-44ce1ca73386.html",
        "image": "../../assets/cards/BP20-SL01.jpg"
      },
      {
        "name": "精灵｜妖精妖",
        "value": 1,
        "link": "decktypes/decktype-217b5e054fbc.html",
        "image": "../../assets/cards/BP16-SL01.jpg"
      },
      {
        "name": "皇家护卫｜天使皇",
        "value": 1,
        "link": "decktypes/decktype-2b0efb008539.html",
        "image": "../../assets/cards/BP09-106.jpg"
      },
      {
        "name": "主教｜节奏教",
        "value": 1,
        "link": "decktypes/decktype-b9c3d7da07ee.html",
        "image": "../../assets/cards/PR-415.jpg"
      },
      {
        "name": "精灵｜人偶妖",
        "value": 1,
        "link": "decktypes/decktype-4347111b0e67.html",
        "image": "../../assets/cards/BP19-008.jpg"
      },
      {
        "name": "精灵｜连击妖",
        "value": 1,
        "link": "decktypes/decktype-826de03f0f61.html",
        "image": "../../assets/cards/ECP02-SL04.jpg"
      },
      {
        "name": "公主连结Re:Dive｜法术PCR",
        "value": 1,
        "link": "decktypes/decktype-deb2d8e95565.html",
        "image": "../../assets/cards/CP04-SP02.jpg"
      },
      {
        "name": "主教｜耶拉教",
        "value": 1,
        "link": "decktypes/decktype-754c9f89f7d7.html",
        "image": "../../assets/cards/BP18-100.jpg"
      },
      {
        "name": "碧蓝幻想｜火gbf",
        "value": 1,
        "link": "decktypes/decktype-a5b6cb81a5c2.html",
        "image": "../../assets/cards/CP05-SL02.jpg"
      },
      {
        "name": "龙族｜大哥龙",
        "value": 1,
        "link": "decktypes/decktype-cd6d71f47cfb.html",
        "image": "../../assets/cards/BP16-SL15.jpg"
      },
      {
        "name": "公主连结Re:Dive｜跳费PCR",
        "value": 1,
        "link": "decktypes/decktype-bfb6320cd8c6.html",
        "image": "../../assets/cards/PR-505.jpg"
      },
      {
        "name": "碧蓝幻想｜水火gbf",
        "value": 1,
        "link": "decktypes/decktype-68652bfd1f96.html",
        "image": "../../assets/cards/CP05-SL10.jpg"
      }
    ],
    "top_types": [
      {
        "class": "碧蓝幻想",
        "category": "暗gbf",
        "count": 42,
        "best": "1/51",
        "link": "decktypes/decktype-99ca9d5f3c13.html",
        "image": "../../assets/cards/CP05-SL19.jpg"
      },
      {
        "class": "碧蓝幻想",
        "category": "风gbf",
        "count": 30,
        "best": "2/53",
        "link": "decktypes/decktype-94d56da6fdf5.html",
        "image": "../../assets/cards/CP05-SL03.jpg"
      },
      {
        "class": "碧蓝幻想",
        "category": "水gbf",
        "count": 26,
        "best": "1/38",
        "link": "decktypes/decktype-acdd830042ac.html",
        "image": "../../assets/cards/CP05-SL11.jpg"
      },
      {
        "class": "碧蓝幻想",
        "category": "光gbf",
        "count": 24,
        "best": "1/19",
        "link": "decktypes/decktype-c8c31a762ed2.html",
        "image": "../../assets/cards/CP05-SL01.jpg"
      },
      {
        "class": "龙族",
        "category": "五妹龙",
        "count": 20,
        "best": "1/40",
        "link": "decktypes/decktype-7e3b69cd0c30.html",
        "image": "../../assets/cards/BP15-SL15.jpg"
      },
      {
        "class": "皇家护卫",
        "category": "雷维翁皇",
        "count": 15,
        "best": "1/22",
        "link": "decktypes/decktype-593b0d7a6099.html",
        "image": "../../assets/cards/BP21-SL08.jpg"
      },
      {
        "class": "主教",
        "category": "守护教",
        "count": 8,
        "best": "2/23",
        "link": "decktypes/decktype-75396de72bcf.html",
        "image": "../../assets/cards/BP15-SL26.jpg"
      },
      {
        "class": "碧蓝幻想",
        "category": "土gbf",
        "count": 7,
        "best": "3/27",
        "link": "decktypes/decktype-313c6e6a9522.html",
        "image": "../../assets/cards/CP05-091.jpg"
      },
      {
        "class": "碧蓝幻想",
        "category": "风水gbf",
        "count": 6,
        "best": "1/53",
        "link": "decktypes/decktype-186a790847f6.html",
        "image": "../../assets/cards/CP05-SL03.jpg"
      },
      {
        "class": "巫师",
        "category": "二妹法",
        "count": 5,
        "best": "2/51",
        "link": "decktypes/decktype-f04045f27752.html",
        "image": "../../assets/cards/BP15-SL11.jpg"
      },
      {
        "class": "梦魇",
        "category": "哥布林梦",
        "count": 5,
        "best": "2/10",
        "link": "decktypes/decktype-f0af484e4c57.html",
        "image": "../../assets/cards/PR-310.jpg"
      },
      {
        "class": "皇家护卫",
        "category": "金币皇",
        "count": 3,
        "best": "1/27",
        "link": "decktypes/decktype-bab8fae9b582.html",
        "image": "../../assets/cards/BP14-022.jpg"
      }
    ],
    "scope_summary": "本周在周一早上9点完成最后一次数据统计后，2026/11/27-2026/12/03共收录32场有效赛事、216套有排名记录的卡组，其中上位卡组216套、冠军卡组34套。从上位职业分布看，碧蓝幻想137套（63.4%）、龙族21套（9.7%）构成本范围的主要出场面，冠军侧则以碧蓝幻想23套（67.6%）、皇家护卫4套（11.8%）表现最突出。卡组类型方面，碧蓝幻想「暗gbf」42套（19.4%，最好1/51）、碧蓝幻想「风gbf」30套（13.9%，最好2/53）、碧蓝幻想「水gbf」26套（12.0%，最好1/38）位居前列，说明环境核心集中在少数成熟体系。单套成绩最佳的是碧蓝幻想「风水gbf」，由ハセガワ使用，成绩为1/53，成绩系数0.0189。整体来看，前10%成绩卡组共有87套，占全部记录40.3%；后续应继续跟踪头部卡组占比变化，以及中小众类型是否能稳定进入高顺位。"
  }
];
  var scopeData = {
  "total": {
    "key": "total",
    "label": "总数据",
    "event_count": 133,
    "deck_count": 864,
    "top8_count": 864,
    "top1_count": 157,
    "top8_class_distribution": [
      {
        "name": "🐲 碧蓝幻想",
        "value": 549,
        "itemStyle": {
          "color": "#3f8fd1"
        },
        "image": "../../assets/cards/PR-643.jpg"
      },
      {
        "name": "🐉 龙族",
        "value": 84,
        "itemStyle": {
          "color": "#e67e22"
        },
        "image": "../../assets/cards/BP15-SL15.jpg"
      },
      {
        "name": "🔮 巫师",
        "value": 71,
        "itemStyle": {
          "color": "#9b59b6"
        },
        "image": "../../assets/cards/BP19-SL10.jpg"
      },
      {
        "name": "⚔️ 皇家护卫",
        "value": 55,
        "itemStyle": {
          "color": "#3498db"
        },
        "image": "../../assets/cards/BP14-022.jpg"
      },
      {
        "name": "⛪ 主教",
        "value": 45,
        "itemStyle": {
          "color": "#f1c40f"
        },
        "image": "../../assets/cards/BP15-SL24.jpg"
      },
      {
        "name": "💀 梦魇",
        "value": 33,
        "itemStyle": {
          "color": "#2c3e50"
        },
        "image": "../../assets/cards/PR-399.jpg"
      },
      {
        "name": "🍃 精灵",
        "value": 21,
        "itemStyle": {
          "color": "#27ae60"
        },
        "image": "../../assets/cards/BP16-SL01.jpg"
      },
      {
        "name": "💎 公主连结Re:Dive",
        "value": 5,
        "itemStyle": {
          "color": "#e91e63"
        },
        "image": "../../assets/cards/CP04-SP02.jpg"
      },
      {
        "name": "🏇 赛马娘",
        "value": 1,
        "itemStyle": {
          "color": "#8bd450"
        },
        "image": "../../assets/cards/ECP01-005.jpg"
      }
    ],
    "top1_class_distribution": [
      {
        "name": "🐲 碧蓝幻想",
        "value": 101,
        "itemStyle": {
          "color": "#3f8fd1"
        },
        "image": "../../assets/cards/PR-643.jpg"
      },
      {
        "name": "🐉 龙族",
        "value": 19,
        "itemStyle": {
          "color": "#e67e22"
        },
        "image": "../../assets/cards/BP15-SL15.jpg"
      },
      {
        "name": "🔮 巫师",
        "value": 13,
        "itemStyle": {
          "color": "#9b59b6"
        },
        "image": "../../assets/cards/BP19-SL10.jpg"
      },
      {
        "name": "⚔️ 皇家护卫",
        "value": 10,
        "itemStyle": {
          "color": "#3498db"
        },
        "image": "../../assets/cards/BP14-022.jpg"
      },
      {
        "name": "⛪ 主教",
        "value": 7,
        "itemStyle": {
          "color": "#f1c40f"
        },
        "image": "../../assets/cards/BP15-SL24.jpg"
      },
      {
        "name": "💀 梦魇",
        "value": 5,
        "itemStyle": {
          "color": "#2c3e50"
        },
        "image": "../../assets/cards/PR-399.jpg"
      },
      {
        "name": "🍃 精灵",
        "value": 2,
        "itemStyle": {
          "color": "#27ae60"
        },
        "image": "../../assets/cards/BP18-SL01.jpg"
      }
    ],
    "type_distribution": [
      {
        "name": "碧蓝幻想｜暗gbf",
        "value": 218,
        "link": "decktypes/decktype-99ca9d5f3c13.html",
        "image": "../../assets/cards/CP05-SL19.jpg"
      },
      {
        "name": "碧蓝幻想｜水gbf",
        "value": 107,
        "link": "decktypes/decktype-acdd830042ac.html",
        "image": "../../assets/cards/CP05-SL11.jpg"
      },
      {
        "name": "碧蓝幻想｜光gbf",
        "value": 90,
        "link": "decktypes/decktype-c8c31a762ed2.html",
        "image": "../../assets/cards/CP05-SL01.jpg"
      },
      {
        "name": "碧蓝幻想｜风gbf",
        "value": 85,
        "link": "decktypes/decktype-94d56da6fdf5.html",
        "image": "../../assets/cards/CP05-SL03.jpg"
      },
      {
        "name": "龙族｜五妹龙",
        "value": 75,
        "link": "decktypes/decktype-7e3b69cd0c30.html",
        "image": "../../assets/cards/BP15-SL15.jpg"
      },
      {
        "name": "皇家护卫｜雷维翁皇",
        "value": 44,
        "link": "decktypes/decktype-593b0d7a6099.html",
        "image": "../../assets/cards/BP21-SL08.jpg"
      },
      {
        "name": "巫师｜二妹法",
        "value": 36,
        "link": "decktypes/decktype-f04045f27752.html",
        "image": "../../assets/cards/BP15-SL11.jpg"
      },
      {
        "name": "Others",
        "value": 209,
        "itemStyle": {
          "color": "#667085"
        }
      }
    ],
    "top1_type_distribution": [
      {
        "name": "碧蓝幻想｜暗gbf",
        "value": 50,
        "link": "decktypes/decktype-99ca9d5f3c13.html",
        "image": "../../assets/cards/CP05-SL19.jpg"
      },
      {
        "name": "碧蓝幻想｜水gbf",
        "value": 19,
        "link": "decktypes/decktype-acdd830042ac.html",
        "image": "../../assets/cards/CP05-SL11.jpg"
      },
      {
        "name": "龙族｜五妹龙",
        "value": 18,
        "link": "decktypes/decktype-7e3b69cd0c30.html",
        "image": "../../assets/cards/BP15-SL15.jpg"
      },
      {
        "name": "碧蓝幻想｜光gbf",
        "value": 14,
        "link": "decktypes/decktype-c8c31a762ed2.html",
        "image": "../../assets/cards/CP05-SL01.jpg"
      },
      {
        "name": "碧蓝幻想｜风gbf",
        "value": 13,
        "link": "decktypes/decktype-94d56da6fdf5.html",
        "image": "../../assets/cards/CP05-SL03.jpg"
      },
      {
        "name": "皇家护卫｜雷维翁皇",
        "value": 8,
        "link": "decktypes/decktype-593b0d7a6099.html",
        "image": "../../assets/cards/BP21-SL08.jpg"
      },
      {
        "name": "巫师｜二妹法",
        "value": 7,
        "link": "decktypes/decktype-f04045f27752.html",
        "image": "../../assets/cards/BP15-SL11.jpg"
      },
      {
        "name": "Others",
        "value": 28,
        "itemStyle": {
          "color": "#667085"
        }
      }
    ],
    "type_other_count": 209,
    "type_other_types": 39,
    "top1_type_other_count": 28,
    "top1_type_other_types": 17,
    "top1_type_others_html": "<a class=\"others-chip\" href=\"decktypes/decktype-b9263fb83a8a.html\"><b>巫师｜学院法</b><span>4套，最好成绩 1/18</span></a><a class=\"others-chip\" href=\"decktypes/decktype-da0c322184a8.html\"><b>主教｜控教</b><span>3套，最好成绩 1/25</span></a><a class=\"others-chip\" href=\"decktypes/decktype-75396de72bcf.html\"><b>主教｜守护教</b><span>3套，最好成绩 1/10</span></a><a class=\"others-chip\" href=\"decktypes/decktype-186a790847f6.html\"><b>碧蓝幻想｜风水gbf</b><span>2套，最好成绩 1/53</span></a><a class=\"others-chip\" href=\"decktypes/decktype-058fd7f22075.html\"><b>巫师｜八狱法</b><span>2套，最好成绩 1/35</span></a><a class=\"others-chip\" href=\"decktypes/decktype-bbc8f17f6035.html\"><b>梦魇｜nc梦</b><span>2套，最好成绩 1/23</span></a><a class=\"others-chip\" href=\"decktypes/decktype-71c5492994cc.html\"><b>梦魇｜永火梦</b><span>2套，最好成绩 1/22</span></a><a class=\"others-chip\" href=\"decktypes/decktype-bab8fae9b582.html\"><b>皇家护卫｜金币皇</b><span>1套，最好成绩 1/27</span></a><a class=\"others-chip\" href=\"decktypes/decktype-2b0efb008539.html\"><b>皇家护卫｜天使皇</b><span>1套，最好成绩 1/18</span></a><a class=\"others-chip\" href=\"decktypes/decktype-313c6e6a9522.html\"><b>碧蓝幻想｜土gbf</b><span>1套，最好成绩 1/18</span></a><a class=\"others-chip\" href=\"decktypes/decktype-1f231c2e06c0.html\"><b>碧蓝幻想｜暗风gbf</b><span>1套，最好成绩 1/17</span></a><a class=\"others-chip\" href=\"decktypes/decktype-dcd030fb1902.html\"><b>碧蓝幻想｜暗水gbf</b><span>1套，最好成绩 1/16</span></a><a class=\"others-chip\" href=\"decktypes/decktype-b9c3d7da07ee.html\"><b>主教｜节奏教</b><span>1套，最好成绩 1/11</span></a><a class=\"others-chip\" href=\"decktypes/decktype-b839e822b2c1.html\"><b>精灵｜透京妖</b><span>1套，最好成绩 1/10</span></a><a class=\"others-chip\" href=\"decktypes/decktype-44ce1ca73386.html\"><b>精灵｜猎人妖</b><span>1套，最好成绩 1/8</span></a><a class=\"others-chip\" href=\"decktypes/decktype-cd6d71f47cfb.html\"><b>龙族｜大哥龙</b><span>1套，最好成绩 1/8</span></a><a class=\"others-chip\" href=\"decktypes/decktype-f0af484e4c57.html\"><b>梦魇｜哥布林梦</b><span>1套，最好成绩 1/8</span></a>",
    "scope_summary": "截至本次周一早上9点的最后一次数据统计，总数据共收录133场有效赛事、864套有排名记录的卡组，其中上位卡组864套、冠军卡组157套。从上位职业分布看，碧蓝幻想549套（63.5%）、龙族84套（9.7%）构成本范围的主要出场面，冠军侧则以碧蓝幻想101套（64.3%）、龙族19套（12.1%）表现最突出。卡组类型方面，碧蓝幻想「暗gbf」218套（25.2%，最好1/51）、碧蓝幻想「水gbf」107套（12.4%，最好1/38）、碧蓝幻想「光gbf」90套（10.4%，最好1/38）位居前列，说明环境核心集中在少数成熟体系。单套成绩最佳的是碧蓝幻想「风水gbf」，由ハセガワ使用，成绩为1/53，成绩系数0.0189。整体来看，前10%成绩卡组共有320套，占全部记录37.0%；后续应继续跟踪头部卡组占比变化，以及中小众类型是否能稳定进入高顺位。",
    "popular_rows": "<tr data-count=\"218\" data-wr=\"55.9\" data-best=\"0.0196\"><td>碧蓝幻想</td><td><a class=\"type-link\" href=\"decktypes/decktype-99ca9d5f3c13.html\">暗gbf</a></td><td style=\"text-align:center\">218</td><td style=\"text-align:center\">213-168 (55.9%)</td><td style=\"text-align:center\">1/51 (0.0196)</td></tr><tr data-count=\"107\" data-wr=\"49.4\" data-best=\"0.0263\"><td>碧蓝幻想</td><td><a class=\"type-link\" href=\"decktypes/decktype-acdd830042ac.html\">水gbf</a></td><td style=\"text-align:center\">107</td><td style=\"text-align:center\">86-88 (49.4%)</td><td style=\"text-align:center\">1/38 (0.0263)</td></tr><tr data-count=\"90\" data-wr=\"51.0\" data-best=\"0.0263\"><td>碧蓝幻想</td><td><a class=\"type-link\" href=\"decktypes/decktype-c8c31a762ed2.html\">光gbf</a></td><td style=\"text-align:center\">90</td><td style=\"text-align:center\">79-76 (51.0%)</td><td style=\"text-align:center\">1/38 (0.0263)</td></tr><tr data-count=\"85\" data-wr=\"47.4\" data-best=\"0.0377\"><td>碧蓝幻想</td><td><a class=\"type-link\" href=\"decktypes/decktype-94d56da6fdf5.html\">风gbf</a></td><td style=\"text-align:center\">85</td><td style=\"text-align:center\">65-72 (47.4%)</td><td style=\"text-align:center\">2/53 (0.0377)</td></tr><tr data-count=\"75\" data-wr=\"54.8\" data-best=\"0.0250\"><td>龙族</td><td><a class=\"type-link\" href=\"decktypes/decktype-7e3b69cd0c30.html\">五妹龙</a></td><td style=\"text-align:center\">75</td><td style=\"text-align:center\">69-57 (54.8%)</td><td style=\"text-align:center\">1/40 (0.0250)</td></tr><tr data-count=\"44\" data-wr=\"50.7\" data-best=\"0.0455\"><td>皇家护卫</td><td><a class=\"type-link\" href=\"decktypes/decktype-593b0d7a6099.html\">雷维翁皇</a></td><td style=\"text-align:center\">44</td><td style=\"text-align:center\">37-36 (50.7%)</td><td style=\"text-align:center\">1/22 (0.0455)</td></tr><tr data-count=\"36\" data-wr=\"45.3\" data-best=\"0.0392\"><td>巫师</td><td><a class=\"type-link\" href=\"decktypes/decktype-f04045f27752.html\">二妹法</a></td><td style=\"text-align:center\">36</td><td style=\"text-align:center\">24-29 (45.3%)</td><td style=\"text-align:center\">2/51 (0.0392)</td></tr><tr data-count=\"20\" data-wr=\"50.0\" data-best=\"0.0400\"><td>主教</td><td><a class=\"type-link\" href=\"decktypes/decktype-da0c322184a8.html\">控教</a></td><td style=\"text-align:center\">20</td><td style=\"text-align:center\">17-17 (50.0%)</td><td style=\"text-align:center\">1/25 (0.0400)</td></tr><tr data-count=\"18\" data-wr=\"44.4\" data-best=\"0.0811\"><td>主教</td><td><a class=\"type-link\" href=\"decktypes/decktype-75396de72bcf.html\">守护教</a></td><td style=\"text-align:center\">18</td><td style=\"text-align:center\">12-15 (44.4%)</td><td style=\"text-align:center\">3/37 (0.0811)</td></tr><tr data-count=\"17\" data-wr=\"46.4\" data-best=\"0.0189\"><td>碧蓝幻想</td><td><a class=\"type-link\" href=\"decktypes/decktype-186a790847f6.html\">风水gbf</a></td><td style=\"text-align:center\">17</td><td style=\"text-align:center\">13-15 (46.4%)</td><td style=\"text-align:center\">1/53 (0.0189)</td></tr><tr data-count=\"15\" data-wr=\"41.7\" data-best=\"0.0556\"><td>碧蓝幻想</td><td><a class=\"type-link\" href=\"decktypes/decktype-313c6e6a9522.html\">土gbf</a></td><td style=\"text-align:center\">15</td><td style=\"text-align:center\">10-14 (41.7%)</td><td style=\"text-align:center\">1/18 (0.0556)</td></tr><tr data-count=\"15\" data-wr=\"59.3\" data-best=\"0.0556\"><td>巫师</td><td><a class=\"type-link\" href=\"decktypes/decktype-b9263fb83a8a.html\">学院法</a></td><td style=\"text-align:center\">15</td><td style=\"text-align:center\">16-11 (59.3%)</td><td style=\"text-align:center\">1/18 (0.0556)</td></tr><tr data-count=\"14\" data-wr=\"27.8\" data-best=\"0.1250\"><td>梦魇</td><td><a class=\"type-link\" href=\"decktypes/decktype-f0af484e4c57.html\">哥布林梦</a></td><td style=\"text-align:center\">14</td><td style=\"text-align:center\">5-13 (27.8%)</td><td style=\"text-align:center\">1/8 (0.1250)</td></tr><tr data-count=\"13\" data-wr=\"45.0\" data-best=\"0.0455\"><td>梦魇</td><td><a class=\"type-link\" href=\"decktypes/decktype-71c5492994cc.html\">永火梦</a></td><td style=\"text-align:center\">13</td><td style=\"text-align:center\">9-11 (45.0%)</td><td style=\"text-align:center\">1/22 (0.0455)</td></tr><tr data-count=\"12\" data-wr=\"50.0\" data-best=\"0.0286\"><td>巫师</td><td><a class=\"type-link\" href=\"decktypes/decktype-058fd7f22075.html\">八狱法</a></td><td style=\"text-align:center\">12</td><td style=\"text-align:center\">10-10 (50.0%)</td><td style=\"text-align:center\">1/35 (0.0286)</td></tr><tr data-count=\"10\" data-wr=\"9.1\" data-best=\"0.1481\"><td>碧蓝幻想</td><td><a class=\"type-link\" href=\"decktypes/decktype-a5b6cb81a5c2.html\">火gbf</a></td><td style=\"text-align:center\">10</td><td style=\"text-align:center\">1-10 (9.1%)</td><td style=\"text-align:center\">4/27 (0.1481)</td></tr><tr data-count=\"9\" data-wr=\"38.5\" data-best=\"0.0370\"><td>皇家护卫</td><td><a class=\"type-link\" href=\"decktypes/decktype-bab8fae9b582.html\">金币皇</a></td><td style=\"text-align:center\">9</td><td style=\"text-align:center\">5-8 (38.5%)</td><td style=\"text-align:center\">1/27 (0.0370)</td></tr><tr data-count=\"8\" data-wr=\"36.4\" data-best=\"0.1250\"><td>精灵</td><td><a class=\"type-link\" href=\"decktypes/decktype-44ce1ca73386.html\">猎人妖</a></td><td style=\"text-align:center\">8</td><td style=\"text-align:center\">4-7 (36.4%)</td><td style=\"text-align:center\">1/8 (0.1250)</td></tr><tr data-count=\"6\" data-wr=\"28.6\" data-best=\"0.1250\"><td>龙族</td><td><a class=\"type-link\" href=\"decktypes/decktype-cd6d71f47cfb.html\">大哥龙</a></td><td style=\"text-align:center\">6</td><td style=\"text-align:center\">2-5 (28.6%)</td><td style=\"text-align:center\">1/8 (0.1250)</td></tr><tr data-count=\"4\" data-wr=\"75.0\" data-best=\"0.0435\"><td>梦魇</td><td><a class=\"type-link\" href=\"decktypes/decktype-bbc8f17f6035.html\">nc梦</a></td><td style=\"text-align:center\">4</td><td style=\"text-align:center\">6-2 (75.0%)</td><td style=\"text-align:center\">1/23 (0.0435)</td></tr><tr data-count=\"4\" data-wr=\"33.3\" data-best=\"0.1143\"><td>巫师</td><td><a class=\"type-link\" href=\"decktypes/decktype-7459bf557907.html\">超越法</a></td><td style=\"text-align:center\">4</td><td style=\"text-align:center\">2-4 (33.3%)</td><td style=\"text-align:center\">4/35 (0.1143)</td></tr><tr data-count=\"4\" data-wr=\"20.0\" data-best=\"0.1667\"><td>碧蓝幻想</td><td><a class=\"type-link\" href=\"decktypes/decktype-68652bfd1f96.html\">水火gbf</a></td><td style=\"text-align:center\">4</td><td style=\"text-align:center\">1-4 (20.0%)</td><td style=\"text-align:center\">3/18 (0.1667)</td></tr><tr data-count=\"4\" data-wr=\"20.0\" data-best=\"0.2500\"><td>公主连结Re:Dive</td><td><a class=\"type-link\" href=\"decktypes/decktype-deb2d8e95565.html\">法术PCR</a></td><td style=\"text-align:center\">4</td><td style=\"text-align:center\">1-4 (20.0%)</td><td style=\"text-align:center\">2/8 (0.2500)</td></tr><tr data-count=\"3\" data-wr=\"60.0\" data-best=\"0.1000\"><td>精灵</td><td><a class=\"type-link\" href=\"decktypes/decktype-b839e822b2c1.html\">透京妖</a></td><td style=\"text-align:center\">3</td><td style=\"text-align:center\">3-2 (60.0%)</td><td style=\"text-align:center\">1/10 (0.1000)</td></tr><tr data-count=\"3\" data-wr=\"25.0\" data-best=\"0.1429\"><td>巫师</td><td><a class=\"type-link\" href=\"decktypes/decktype-87a84038db1f.html\">星星法</a></td><td style=\"text-align:center\">3</td><td style=\"text-align:center\">1-3 (25.0%)</td><td style=\"text-align:center\">3/21 (0.1429)</td></tr><tr data-count=\"3\" data-wr=\"0.0\" data-best=\"0.3333\"><td>主教</td><td><a class=\"type-link\" href=\"decktypes/decktype-c068a8ef6610.html\">纹章教</a></td><td style=\"text-align:center\">3</td><td style=\"text-align:center\">0-3 (0.0%)</td><td style=\"text-align:center\">3/9 (0.3333)</td></tr><tr data-count=\"2\" data-wr=\"50.0\" data-best=\"0.0500\"><td>精灵</td><td><a class=\"type-link\" href=\"decktypes/decktype-217b5e054fbc.html\">妖精妖</a></td><td style=\"text-align:center\">2</td><td style=\"text-align:center\">2-2 (50.0%)</td><td style=\"text-align:center\">2/40 (0.0500)</td></tr><tr data-count=\"2\" data-wr=\"75.0\" data-best=\"0.0588\"><td>碧蓝幻想</td><td><a class=\"type-link\" href=\"decktypes/decktype-1f231c2e06c0.html\">暗风gbf</a></td><td style=\"text-align:center\">2</td><td style=\"text-align:center\">3-1 (75.0%)</td><td style=\"text-align:center\">1/17 (0.0588)</td></tr><tr data-count=\"2\" data-wr=\"50.0\" data-best=\"0.1667\"><td>精灵</td><td><a class=\"type-link\" href=\"decktypes/decktype-826de03f0f61.html\">连击妖</a></td><td style=\"text-align:center\">2</td><td style=\"text-align:center\">2-2 (50.0%)</td><td style=\"text-align:center\">3/18 (0.1667)</td></tr><tr data-count=\"2\" data-wr=\"0.0\" data-best=\"0.1750\"><td>精灵</td><td><a class=\"type-link\" href=\"decktypes/decktype-4347111b0e67.html\">人偶妖</a></td><td style=\"text-align:center\">2</td><td style=\"text-align:center\">0-2 (0.0%)</td><td style=\"text-align:center\">7/40 (0.1750)</td></tr><tr data-count=\"2\" data-wr=\"0.0\" data-best=\"0.2143\"><td>精灵</td><td><a class=\"type-link\" href=\"decktypes/decktype-c2ac43fe870c.html\">兽妖</a></td><td style=\"text-align:center\">2</td><td style=\"text-align:center\">0-2 (0.0%)</td><td style=\"text-align:center\">3/14 (0.2143)</td></tr><tr data-count=\"2\" data-wr=\"33.3\" data-best=\"0.2222\"><td>龙族</td><td><a class=\"type-link\" href=\"decktypes/decktype-e966f3ffc9bd.html\">小凤龙</a></td><td style=\"text-align:center\">2</td><td style=\"text-align:center\">1-2 (33.3%)</td><td style=\"text-align:center\">4/18 (0.2222)</td></tr><tr data-count=\"2\" data-wr=\"33.3\" data-best=\"0.2500\"><td>精灵</td><td><a class=\"type-link\" href=\"decktypes/decktype-786184f4fedc.html\">哥布林妖</a></td><td style=\"text-align:center\">2</td><td style=\"text-align:center\">1-2 (33.3%)</td><td style=\"text-align:center\">2/8 (0.2500)</td></tr><tr data-count=\"1\" data-wr=\"100.0\" data-best=\"0.0556\"><td>皇家护卫</td><td><a class=\"type-link\" href=\"decktypes/decktype-2b0efb008539.html\">天使皇</a></td><td style=\"text-align:center\">1</td><td style=\"text-align:center\">3-0 (100.0%)</td><td style=\"text-align:center\">1/18 (0.0556)</td></tr><tr data-count=\"1\" data-wr=\"100.0\" data-best=\"0.0625\"><td>碧蓝幻想</td><td><a class=\"type-link\" href=\"decktypes/decktype-dcd030fb1902.html\">暗水gbf</a></td><td style=\"text-align:center\">1</td><td style=\"text-align:center\">2-0 (100.0%)</td><td style=\"text-align:center\">1/16 (0.0625)</td></tr><tr data-count=\"1\" data-wr=\"100.0\" data-best=\"0.0909\"><td>主教</td><td><a class=\"type-link\" href=\"decktypes/decktype-b9c3d7da07ee.html\">节奏教</a></td><td style=\"text-align:center\">1</td><td style=\"text-align:center\">2-0 (100.0%)</td><td style=\"text-align:center\">1/11 (0.0909)</td></tr><tr data-count=\"1\" data-wr=\"50.0\" data-best=\"0.2500\"><td>巫师</td><td><a class=\"type-link\" href=\"decktypes/decktype-aa7a697c0ec2.html\">小卖部法</a></td><td style=\"text-align:center\">1</td><td style=\"text-align:center\">1-1 (50.0%)</td><td style=\"text-align:center\">2/8 (0.2500)</td></tr><tr data-count=\"1\" data-wr=\"0.0\" data-best=\"0.2500\"><td>主教</td><td><a class=\"type-link\" href=\"decktypes/decktype-79c6992b28db.html\">护符教</a></td><td style=\"text-align:center\">1</td><td style=\"text-align:center\">0-1 (0.0%)</td><td style=\"text-align:center\">4/16 (0.2500)</td></tr><tr data-count=\"1\" data-wr=\"0.0\" data-best=\"0.2727\"><td>赛马娘</td><td><a class=\"type-link\" href=\"decktypes/decktype-5a0677b37803.html\">横马</a></td><td style=\"text-align:center\">1</td><td style=\"text-align:center\">0-1 (0.0%)</td><td style=\"text-align:center\">3/11 (0.2727)</td></tr><tr data-count=\"1\" data-wr=\"0.0\" data-best=\"0.2800\"><td>梦魇</td><td><a class=\"type-link\" href=\"decktypes/decktype-7a481475a6b5.html\">八狱梦</a></td><td style=\"text-align:center\">1</td><td style=\"text-align:center\">0-1 (0.0%)</td><td style=\"text-align:center\">7/25 (0.2800)</td></tr><tr data-count=\"1\" data-wr=\"0.0\" data-best=\"0.3077\"><td>主教</td><td><a class=\"type-link\" href=\"decktypes/decktype-754c9f89f7d7.html\">耶拉教</a></td><td style=\"text-align:center\">1</td><td style=\"text-align:center\">0-1 (0.0%)</td><td style=\"text-align:center\">4/13 (0.3077)</td></tr><tr data-count=\"1\" data-wr=\"0.0\" data-best=\"0.3750\"><td>主教</td><td><a class=\"type-link\" href=\"decktypes/decktype-6bdb34ded311.html\">宇宙教</a></td><td style=\"text-align:center\">1</td><td style=\"text-align:center\">0-1 (0.0%)</td><td style=\"text-align:center\">3/8 (0.3750)</td></tr><tr data-count=\"1\" data-wr=\"0.0\" data-best=\"0.4000\"><td>公主连结Re:Dive</td><td><a class=\"type-link\" href=\"decktypes/decktype-bfb6320cd8c6.html\">跳费PCR</a></td><td style=\"text-align:center\">1</td><td style=\"text-align:center\">0-1 (0.0%)</td><td style=\"text-align:center\">4/10 (0.4000)</td></tr><tr data-count=\"1\" data-wr=\"0.0\" data-best=\"0.4118\"><td>梦魇</td><td><a class=\"type-link\" href=\"decktypes/decktype-dfb30b7dc558.html\">削手梦</a></td><td style=\"text-align:center\">1</td><td style=\"text-align:center\">0-1 (0.0%)</td><td style=\"text-align:center\">7/17 (0.4118)</td></tr><tr data-count=\"1\" data-wr=\"0.0\" data-best=\"0.5000\"><td>龙族</td><td><a class=\"type-link\" href=\"decktypes/decktype-c4187e008e9c.html\">武斗龙</a></td><td style=\"text-align:center\">1</td><td style=\"text-align:center\">0-1 (0.0%)</td><td style=\"text-align:center\">4/8 (0.5000)</td></tr><tr data-count=\"1\" data-wr=\"0.0\" data-best=\"0.5000\"><td>皇家护卫</td><td><a class=\"type-link\" href=\"decktypes/decktype-73a3a8508e82.html\">铺场皇</a></td><td style=\"text-align:center\">1</td><td style=\"text-align:center\">0-1 (0.0%)</td><td style=\"text-align:center\">4/8 (0.5000)</td></tr>",
    "class_sections": "\n    <div class=\"class-section\" id=\"碧蓝幻想\">\n      <div class=\"class-header\" style=\"border-left:5px solid #3f8fd1\">\n        <h2><span class=\"class-icon\">🐲</span> 碧蓝幻想</h2>\n        <div class=\"class-stats\">\n          <span class=\"stat-pill\">549 套卡组</span>\n          <span class=\"stat-pill top10\">前10%: 216</span>\n          <span class=\"stat-pill percent\">63.5%</span>\n          <span class=\"stat-pill archetypes\">10 种卡组</span>\n          <button class=\"toggle-btn\" type=\"button\" aria-expanded=\"true\">收起</button>\n        </div>\n      </div>\n      <div class=\"class-content\">\n        <div class=\"archetype-summary\"><a class=\"archetype-tag\" href=\"decktypes/decktype-99ca9d5f3c13.html\" style=\"border-color:#3f8fd1\"><img src=\"../../assets/cards/thumbs/CP05-SL19.jpg\" alt=\"暗gbf核心卡\" loading=\"lazy\" decoding=\"async\"><span class=\"archetype-tag-body\"><b>暗gbf</b><em>218套 (39.7%)</em><span>点击查看卡组详情</span></span></a><a class=\"archetype-tag\" href=\"decktypes/decktype-acdd830042ac.html\" style=\"border-color:#3f8fd1\"><img src=\"../../assets/cards/thumbs/CP05-SL11.jpg\" alt=\"水gbf核心卡\" loading=\"lazy\" decoding=\"async\"><span class=\"archetype-tag-body\"><b>水gbf</b><em>107套 (19.5%)</em><span>点击查看卡组详情</span></span></a><a class=\"archetype-tag\" href=\"decktypes/decktype-c8c31a762ed2.html\" style=\"border-color:#3f8fd1\"><img src=\"../../assets/cards/thumbs/CP05-SL01.jpg\" alt=\"光gbf核心卡\" loading=\"lazy\" decoding=\"async\"><span class=\"archetype-tag-body\"><b>光gbf</b><em>90套 (16.4%)</em><span>点击查看卡组详情</span></span></a><a class=\"archetype-tag\" href=\"decktypes/decktype-94d56da6fdf5.html\" style=\"border-color:#3f8fd1\"><img src=\"../../assets/cards/thumbs/CP05-SL03.jpg\" alt=\"风gbf核心卡\" loading=\"lazy\" decoding=\"async\"><span class=\"archetype-tag-body\"><b>风gbf</b><em>85套 (15.5%)</em><span>点击查看卡组详情</span></span></a><a class=\"archetype-tag\" href=\"decktypes/decktype-186a790847f6.html\" style=\"border-color:#3f8fd1\"><img src=\"../../assets/cards/thumbs/CP05-SL03.jpg\" alt=\"风水gbf核心卡\" loading=\"lazy\" decoding=\"async\"><span class=\"archetype-tag-body\"><b>风水gbf</b><em>17套 (3.1%)</em><span>点击查看卡组详情</span></span></a><a class=\"archetype-tag\" href=\"decktypes/decktype-313c6e6a9522.html\" style=\"border-color:#3f8fd1\"><img src=\"../../assets/cards/thumbs/CP05-091.jpg\" alt=\"土gbf核心卡\" loading=\"lazy\" decoding=\"async\"><span class=\"archetype-tag-body\"><b>土gbf</b><em>15套 (2.7%)</em><span>点击查看卡组详情</span></span></a><a class=\"archetype-tag\" href=\"decktypes/decktype-a5b6cb81a5c2.html\" style=\"border-color:#3f8fd1\"><img src=\"../../assets/cards/thumbs/CP05-SL02.jpg\" alt=\"火gbf核心卡\" loading=\"lazy\" decoding=\"async\"><span class=\"archetype-tag-body\"><b>火gbf</b><em>10套 (1.8%)</em><span>点击查看卡组详情</span></span></a><a class=\"archetype-tag\" href=\"decktypes/decktype-68652bfd1f96.html\" style=\"border-color:#3f8fd1\"><img src=\"../../assets/cards/thumbs/CP05-SL10.jpg\" alt=\"水火gbf核心卡\" loading=\"lazy\" decoding=\"async\"><span class=\"archetype-tag-body\"><b>水火gbf</b><em>4套 (0.7%)</em><span>点击查看卡组详情</span></span></a><a class=\"archetype-tag\" href=\"decktypes/decktype-1f231c2e06c0.html\" style=\"border-color:#3f8fd1\"><img src=\"../../assets/cards/thumbs/CP05-SL19.jpg\" alt=\"暗风gbf核心卡\" loading=\"lazy\" decoding=\"async\"><span class=\"archetype-tag-body\"><b>暗风gbf</b><em>2套 (0.4%)</em><span>点击查看卡组详情</span></span></a><a class=\"archetype-tag\" href=\"decktypes/decktype-dcd030fb1902.html\" style=\"border-color:#3f8fd1\"><img src=\"../../assets/cards/thumbs/CP05-SL19.jpg\" alt=\"暗水gbf核心卡\" loading=\"lazy\" decoding=\"async\"><span class=\"archetype-tag-body\"><b>暗水gbf</b><em>1套 (0.2%)</em><span>点击查看卡组详情</span></span></a></div>\n      </div>\n    </div>\n    <div class=\"class-section is-collapsed\" id=\"龙族\">\n      <div class=\"class-header\" style=\"border-left:5px solid #e67e22\">\n        <h2><span class=\"class-icon\">🐉</span> 龙族</h2>\n        <div class=\"class-stats\">\n          <span class=\"stat-pill\">84 套卡组</span>\n          <span class=\"stat-pill top10\">前10%: 33</span>\n          <span class=\"stat-pill percent\">9.7%</span>\n          <span class=\"stat-pill archetypes\">4 种卡组</span>\n          <button class=\"toggle-btn\" type=\"button\" aria-expanded=\"false\">展开</button>\n        </div>\n      </div>\n      <div class=\"class-content\">\n        <div class=\"archetype-summary\"><a class=\"archetype-tag\" href=\"decktypes/decktype-7e3b69cd0c30.html\" style=\"border-color:#e67e22\"><img src=\"../../assets/cards/thumbs/BP15-SL15.jpg\" alt=\"五妹龙核心卡\" loading=\"lazy\" decoding=\"async\"><span class=\"archetype-tag-body\"><b>五妹龙</b><em>75套 (89.3%)</em><span>点击查看卡组详情</span></span></a><a class=\"archetype-tag\" href=\"decktypes/decktype-cd6d71f47cfb.html\" style=\"border-color:#e67e22\"><img src=\"../../assets/cards/thumbs/BP16-SL15.jpg\" alt=\"大哥龙核心卡\" loading=\"lazy\" decoding=\"async\"><span class=\"archetype-tag-body\"><b>大哥龙</b><em>6套 (7.1%)</em><span>点击查看卡组详情</span></span></a><a class=\"archetype-tag\" href=\"decktypes/decktype-e966f3ffc9bd.html\" style=\"border-color:#e67e22\"><img src=\"../../assets/cards/thumbs/BP16-SL15.jpg\" alt=\"小凤龙核心卡\" loading=\"lazy\" decoding=\"async\"><span class=\"archetype-tag-body\"><b>小凤龙</b><em>2套 (2.4%)</em><span>点击查看卡组详情</span></span></a><a class=\"archetype-tag\" href=\"decktypes/decktype-c4187e008e9c.html\" style=\"border-color:#e67e22\"><img src=\"../../assets/cards/thumbs/BP18-058.jpg\" alt=\"武斗龙核心卡\" loading=\"lazy\" decoding=\"async\"><span class=\"archetype-tag-body\"><b>武斗龙</b><em>1套 (1.2%)</em><span>点击查看卡组详情</span></span></a></div>\n      </div>\n    </div>\n    <div class=\"class-section is-collapsed\" id=\"巫师\">\n      <div class=\"class-header\" style=\"border-left:5px solid #9b59b6\">\n        <h2><span class=\"class-icon\">🔮</span> 巫师</h2>\n        <div class=\"class-stats\">\n          <span class=\"stat-pill\">71 套卡组</span>\n          <span class=\"stat-pill top10\">前10%: 28</span>\n          <span class=\"stat-pill percent\">8.2%</span>\n          <span class=\"stat-pill archetypes\">6 种卡组</span>\n          <button class=\"toggle-btn\" type=\"button\" aria-expanded=\"false\">展开</button>\n        </div>\n      </div>\n      <div class=\"class-content\">\n        <div class=\"archetype-summary\"><a class=\"archetype-tag\" href=\"decktypes/decktype-f04045f27752.html\" style=\"border-color:#9b59b6\"><img src=\"../../assets/cards/thumbs/BP15-SL11.jpg\" alt=\"二妹法核心卡\" loading=\"lazy\" decoding=\"async\"><span class=\"archetype-tag-body\"><b>二妹法</b><em>36套 (50.7%)</em><span>点击查看卡组详情</span></span></a><a class=\"archetype-tag\" href=\"decktypes/decktype-b9263fb83a8a.html\" style=\"border-color:#9b59b6\"><img src=\"../../assets/cards/thumbs/BP06-SL08.jpg\" alt=\"学院法核心卡\" loading=\"lazy\" decoding=\"async\"><span class=\"archetype-tag-body\"><b>学院法</b><em>15套 (21.1%)</em><span>点击查看卡组详情</span></span></a><a class=\"archetype-tag\" href=\"decktypes/decktype-058fd7f22075.html\" style=\"border-color:#9b59b6\"><img src=\"../../assets/cards/thumbs/BP19-SL10.jpg\" alt=\"八狱法核心卡\" loading=\"lazy\" decoding=\"async\"><span class=\"archetype-tag-body\"><b>八狱法</b><em>12套 (16.9%)</em><span>点击查看卡组详情</span></span></a><a class=\"archetype-tag\" href=\"decktypes/decktype-7459bf557907.html\" style=\"border-color:#9b59b6\"><img src=\"../../assets/cards/thumbs/BP01-057.jpg\" alt=\"超越法核心卡\" loading=\"lazy\" decoding=\"async\"><span class=\"archetype-tag-body\"><b>超越法</b><em>4套 (5.6%)</em><span>点击查看卡组详情</span></span></a><a class=\"archetype-tag\" href=\"decktypes/decktype-87a84038db1f.html\" style=\"border-color:#9b59b6\"><img src=\"../../assets/cards/thumbs/BP11-035.jpg\" alt=\"星星法核心卡\" loading=\"lazy\" decoding=\"async\"><span class=\"archetype-tag-body\"><b>星星法</b><em>3套 (4.2%)</em><span>点击查看卡组详情</span></span></a><a class=\"archetype-tag\" href=\"decktypes/decktype-aa7a697c0ec2.html\" style=\"border-color:#9b59b6\"><img src=\"../../assets/cards/thumbs/BP09-041.jpg\" alt=\"小卖部法核心卡\" loading=\"lazy\" decoding=\"async\"><span class=\"archetype-tag-body\"><b>小卖部法</b><em>1套 (1.4%)</em><span>点击查看卡组详情</span></span></a></div>\n      </div>\n    </div>\n    <div class=\"class-section is-collapsed\" id=\"皇家护卫\">\n      <div class=\"class-header\" style=\"border-left:5px solid #3498db\">\n        <h2><span class=\"class-icon\">⚔️</span> 皇家护卫</h2>\n        <div class=\"class-stats\">\n          <span class=\"stat-pill\">55 套卡组</span>\n          <span class=\"stat-pill top10\">前10%: 19</span>\n          <span class=\"stat-pill percent\">6.4%</span>\n          <span class=\"stat-pill archetypes\">4 种卡组</span>\n          <button class=\"toggle-btn\" type=\"button\" aria-expanded=\"false\">展开</button>\n        </div>\n      </div>\n      <div class=\"class-content\">\n        <div class=\"archetype-summary\"><a class=\"archetype-tag\" href=\"decktypes/decktype-593b0d7a6099.html\" style=\"border-color:#3498db\"><img src=\"../../assets/cards/thumbs/BP21-SL08.jpg\" alt=\"雷维翁皇核心卡\" loading=\"lazy\" decoding=\"async\"><span class=\"archetype-tag-body\"><b>雷维翁皇</b><em>44套 (80.0%)</em><span>点击查看卡组详情</span></span></a><a class=\"archetype-tag\" href=\"decktypes/decktype-bab8fae9b582.html\" style=\"border-color:#3498db\"><img src=\"../../assets/cards/thumbs/BP14-022.jpg\" alt=\"金币皇核心卡\" loading=\"lazy\" decoding=\"async\"><span class=\"archetype-tag-body\"><b>金币皇</b><em>9套 (16.4%)</em><span>点击查看卡组详情</span></span></a><a class=\"archetype-tag\" href=\"decktypes/decktype-2b0efb008539.html\" style=\"border-color:#3498db\"><img src=\"../../assets/cards/thumbs/BP09-106.jpg\" alt=\"天使皇核心卡\" loading=\"lazy\" decoding=\"async\"><span class=\"archetype-tag-body\"><b>天使皇</b><em>1套 (1.8%)</em><span>点击查看卡组详情</span></span></a><a class=\"archetype-tag\" href=\"decktypes/decktype-73a3a8508e82.html\" style=\"border-color:#3498db\"><img src=\"../../assets/cards/thumbs/BP06-SL05.jpg\" alt=\"铺场皇核心卡\" loading=\"lazy\" decoding=\"async\"><span class=\"archetype-tag-body\"><b>铺场皇</b><em>1套 (1.8%)</em><span>点击查看卡组详情</span></span></a></div>\n      </div>\n    </div>\n    <div class=\"class-section is-collapsed\" id=\"主教\">\n      <div class=\"class-header\" style=\"border-left:5px solid #f1c40f\">\n        <h2><span class=\"class-icon\">⛪</span> 主教</h2>\n        <div class=\"class-stats\">\n          <span class=\"stat-pill\">45 套卡组</span>\n          <span class=\"stat-pill top10\">前10%: 14</span>\n          <span class=\"stat-pill percent\">5.2%</span>\n          <span class=\"stat-pill archetypes\">7 种卡组</span>\n          <button class=\"toggle-btn\" type=\"button\" aria-expanded=\"false\">展开</button>\n        </div>\n      </div>\n      <div class=\"class-content\">\n        <div class=\"archetype-summary\"><a class=\"archetype-tag\" href=\"decktypes/decktype-da0c322184a8.html\" style=\"border-color:#f1c40f\"><img src=\"../../assets/cards/thumbs/BP15-SL24.jpg\" alt=\"控教核心卡\" loading=\"lazy\" decoding=\"async\"><span class=\"archetype-tag-body\"><b>控教</b><em>20套 (44.4%)</em><span>点击查看卡组详情</span></span></a><a class=\"archetype-tag\" href=\"decktypes/decktype-75396de72bcf.html\" style=\"border-color:#f1c40f\"><img src=\"../../assets/cards/thumbs/BP15-SL26.jpg\" alt=\"守护教核心卡\" loading=\"lazy\" decoding=\"async\"><span class=\"archetype-tag-body\"><b>守护教</b><em>18套 (40.0%)</em><span>点击查看卡组详情</span></span></a><a class=\"archetype-tag\" href=\"decktypes/decktype-c068a8ef6610.html\" style=\"border-color:#f1c40f\"><img src=\"../../assets/cards/thumbs/BP20-093.jpg\" alt=\"纹章教核心卡\" loading=\"lazy\" decoding=\"async\"><span class=\"archetype-tag-body\"><b>纹章教</b><em>3套 (6.7%)</em><span>点击查看卡组详情</span></span></a><a class=\"archetype-tag\" href=\"decktypes/decktype-b9c3d7da07ee.html\" style=\"border-color:#f1c40f\"><img src=\"../../assets/cards/thumbs/PR-415.jpg\" alt=\"节奏教核心卡\" loading=\"lazy\" decoding=\"async\"><span class=\"archetype-tag-body\"><b>节奏教</b><em>1套 (2.2%)</em><span>点击查看卡组详情</span></span></a><a class=\"archetype-tag\" href=\"decktypes/decktype-79c6992b28db.html\" style=\"border-color:#f1c40f\"><img src=\"../../assets/cards/thumbs/BP19-SL23.jpg\" alt=\"护符教核心卡\" loading=\"lazy\" decoding=\"async\"><span class=\"archetype-tag-body\"><b>护符教</b><em>1套 (2.2%)</em><span>点击查看卡组详情</span></span></a><a class=\"archetype-tag\" href=\"decktypes/decktype-754c9f89f7d7.html\" style=\"border-color:#f1c40f\"><img src=\"../../assets/cards/thumbs/BP18-100.jpg\" alt=\"耶拉教核心卡\" loading=\"lazy\" decoding=\"async\"><span class=\"archetype-tag-body\"><b>耶拉教</b><em>1套 (2.2%)</em><span>点击查看卡组详情</span></span></a><a class=\"archetype-tag\" href=\"decktypes/decktype-6bdb34ded311.html\" style=\"border-color:#f1c40f\"><img src=\"../../assets/cards/thumbs/PR-514.jpg\" alt=\"宇宙教核心卡\" loading=\"lazy\" decoding=\"async\"><span class=\"archetype-tag-body\"><b>宇宙教</b><em>1套 (2.2%)</em><span>点击查看卡组详情</span></span></a></div>\n      </div>\n    </div>\n    <div class=\"class-section is-collapsed\" id=\"梦魇\">\n      <div class=\"class-header\" style=\"border-left:5px solid #2c3e50\">\n        <h2><span class=\"class-icon\">💀</span> 梦魇</h2>\n        <div class=\"class-stats\">\n          <span class=\"stat-pill\">33 套卡组</span>\n          <span class=\"stat-pill top10\">前10%: 6</span>\n          <span class=\"stat-pill percent\">3.8%</span>\n          <span class=\"stat-pill archetypes\">5 种卡组</span>\n          <button class=\"toggle-btn\" type=\"button\" aria-expanded=\"false\">展开</button>\n        </div>\n      </div>\n      <div class=\"class-content\">\n        <div class=\"archetype-summary\"><a class=\"archetype-tag\" href=\"decktypes/decktype-f0af484e4c57.html\" style=\"border-color:#2c3e50\"><img src=\"../../assets/cards/thumbs/PR-310.jpg\" alt=\"哥布林梦核心卡\" loading=\"lazy\" decoding=\"async\"><span class=\"archetype-tag-body\"><b>哥布林梦</b><em>14套 (42.4%)</em><span>点击查看卡组详情</span></span></a><a class=\"archetype-tag\" href=\"decktypes/decktype-71c5492994cc.html\" style=\"border-color:#2c3e50\"><img src=\"../../assets/cards/thumbs/BP14-SL16.jpg\" alt=\"永火梦核心卡\" loading=\"lazy\" decoding=\"async\"><span class=\"archetype-tag-body\"><b>永火梦</b><em>13套 (39.4%)</em><span>点击查看卡组详情</span></span></a><a class=\"archetype-tag\" href=\"decktypes/decktype-bbc8f17f6035.html\" style=\"border-color:#2c3e50\"><img src=\"../../assets/cards/thumbs/PR-399.jpg\" alt=\"nc梦核心卡\" loading=\"lazy\" decoding=\"async\"><span class=\"archetype-tag-body\"><b>nc梦</b><em>4套 (12.1%)</em><span>点击查看卡组详情</span></span></a><a class=\"archetype-tag\" href=\"decktypes/decktype-7a481475a6b5.html\" style=\"border-color:#2c3e50\"><img src=\"../../assets/cards/thumbs/BP19-080.jpg\" alt=\"八狱梦核心卡\" loading=\"lazy\" decoding=\"async\"><span class=\"archetype-tag-body\"><b>八狱梦</b><em>1套 (3.0%)</em><span>点击查看卡组详情</span></span></a><a class=\"archetype-tag\" href=\"decktypes/decktype-dfb30b7dc558.html\" style=\"border-color:#2c3e50\"><img src=\"../../assets/cards/thumbs/BP05-SL14.jpg\" alt=\"削手梦核心卡\" loading=\"lazy\" decoding=\"async\"><span class=\"archetype-tag-body\"><b>削手梦</b><em>1套 (3.0%)</em><span>点击查看卡组详情</span></span></a></div>\n      </div>\n    </div>\n    <div class=\"class-section is-collapsed\" id=\"精灵\">\n      <div class=\"class-header\" style=\"border-left:5px solid #27ae60\">\n        <h2><span class=\"class-icon\">🍃</span> 精灵</h2>\n        <div class=\"class-stats\">\n          <span class=\"stat-pill\">21 套卡组</span>\n          <span class=\"stat-pill top10\">前10%: 4</span>\n          <span class=\"stat-pill percent\">2.4%</span>\n          <span class=\"stat-pill archetypes\">7 种卡组</span>\n          <button class=\"toggle-btn\" type=\"button\" aria-expanded=\"false\">展开</button>\n        </div>\n      </div>\n      <div class=\"class-content\">\n        <div class=\"archetype-summary\"><a class=\"archetype-tag\" href=\"decktypes/decktype-44ce1ca73386.html\" style=\"border-color:#27ae60\"><img src=\"../../assets/cards/thumbs/BP20-SL01.jpg\" alt=\"猎人妖核心卡\" loading=\"lazy\" decoding=\"async\"><span class=\"archetype-tag-body\"><b>猎人妖</b><em>8套 (38.1%)</em><span>点击查看卡组详情</span></span></a><a class=\"archetype-tag\" href=\"decktypes/decktype-b839e822b2c1.html\" style=\"border-color:#27ae60\"><img src=\"../../assets/cards/thumbs/BP18-SL01.jpg\" alt=\"透京妖核心卡\" loading=\"lazy\" decoding=\"async\"><span class=\"archetype-tag-body\"><b>透京妖</b><em>3套 (14.3%)</em><span>点击查看卡组详情</span></span></a><a class=\"archetype-tag\" href=\"decktypes/decktype-217b5e054fbc.html\" style=\"border-color:#27ae60\"><img src=\"../../assets/cards/thumbs/BP16-SL01.jpg\" alt=\"妖精妖核心卡\" loading=\"lazy\" decoding=\"async\"><span class=\"archetype-tag-body\"><b>妖精妖</b><em>2套 (9.5%)</em><span>点击查看卡组详情</span></span></a><a class=\"archetype-tag\" href=\"decktypes/decktype-826de03f0f61.html\" style=\"border-color:#27ae60\"><img src=\"../../assets/cards/thumbs/ECP02-SL04.jpg\" alt=\"连击妖核心卡\" loading=\"lazy\" decoding=\"async\"><span class=\"archetype-tag-body\"><b>连击妖</b><em>2套 (9.5%)</em><span>点击查看卡组详情</span></span></a><a class=\"archetype-tag\" href=\"decktypes/decktype-4347111b0e67.html\" style=\"border-color:#27ae60\"><img src=\"../../assets/cards/thumbs/BP19-008.jpg\" alt=\"人偶妖核心卡\" loading=\"lazy\" decoding=\"async\"><span class=\"archetype-tag-body\"><b>人偶妖</b><em>2套 (9.5%)</em><span>点击查看卡组详情</span></span></a><a class=\"archetype-tag\" href=\"decktypes/decktype-c2ac43fe870c.html\" style=\"border-color:#27ae60\"><img src=\"../../assets/cards/thumbs/BP21-001.jpg\" alt=\"兽妖核心卡\" loading=\"lazy\" decoding=\"async\"><span class=\"archetype-tag-body\"><b>兽妖</b><em>2套 (9.5%)</em><span>点击查看卡组详情</span></span></a><a class=\"archetype-tag\" href=\"decktypes/decktype-786184f4fedc.html\" style=\"border-color:#27ae60\"><img src=\"../../assets/cards/thumbs/PR-310.jpg\" alt=\"哥布林妖核心卡\" loading=\"lazy\" decoding=\"async\"><span class=\"archetype-tag-body\"><b>哥布林妖</b><em>2套 (9.5%)</em><span>点击查看卡组详情</span></span></a></div>\n      </div>\n    </div>\n    <div class=\"class-section is-collapsed\" id=\"公主连结ReDive\">\n      <div class=\"class-header\" style=\"border-left:5px solid #e91e63\">\n        <h2><span class=\"class-icon\">💎</span> 公主连结Re:Dive</h2>\n        <div class=\"class-stats\">\n          <span class=\"stat-pill\">5 套卡组</span>\n          <span class=\"stat-pill top10\">前10%: 0</span>\n          <span class=\"stat-pill percent\">0.6%</span>\n          <span class=\"stat-pill archetypes\">2 种卡组</span>\n          <button class=\"toggle-btn\" type=\"button\" aria-expanded=\"false\">展开</button>\n        </div>\n      </div>\n      <div class=\"class-content\">\n        <div class=\"archetype-summary\"><a class=\"archetype-tag\" href=\"decktypes/decktype-deb2d8e95565.html\" style=\"border-color:#e91e63\"><img src=\"../../assets/cards/thumbs/CP04-SP02.jpg\" alt=\"法术PCR核心卡\" loading=\"lazy\" decoding=\"async\"><span class=\"archetype-tag-body\"><b>法术PCR</b><em>4套 (80.0%)</em><span>点击查看卡组详情</span></span></a><a class=\"archetype-tag\" href=\"decktypes/decktype-bfb6320cd8c6.html\" style=\"border-color:#e91e63\"><img src=\"../../assets/cards/thumbs/PR-505.jpg\" alt=\"跳费PCR核心卡\" loading=\"lazy\" decoding=\"async\"><span class=\"archetype-tag-body\"><b>跳费PCR</b><em>1套 (20.0%)</em><span>点击查看卡组详情</span></span></a></div>\n      </div>\n    </div>\n    <div class=\"class-section is-collapsed\" id=\"赛马娘\">\n      <div class=\"class-header\" style=\"border-left:5px solid #8bd450\">\n        <h2><span class=\"class-icon\">🏇</span> 赛马娘</h2>\n        <div class=\"class-stats\">\n          <span class=\"stat-pill\">1 套卡组</span>\n          <span class=\"stat-pill top10\">前10%: 0</span>\n          <span class=\"stat-pill percent\">0.1%</span>\n          <span class=\"stat-pill archetypes\">1 种卡组</span>\n          <button class=\"toggle-btn\" type=\"button\" aria-expanded=\"false\">展开</button>\n        </div>\n      </div>\n      <div class=\"class-content\">\n        <div class=\"archetype-summary\"><a class=\"archetype-tag\" href=\"decktypes/decktype-5a0677b37803.html\" style=\"border-color:#8bd450\"><img src=\"../../assets/cards/thumbs/ECP01-005.jpg\" alt=\"横马核心卡\" loading=\"lazy\" decoding=\"async\"><span class=\"archetype-tag-body\"><b>横马</b><em>1套 (100.0%)</em><span>点击查看卡组详情</span></span></a></div>\n      </div>\n    </div>",
    "nav_links": "<a href=\"#碧蓝幻想\">🐲 碧蓝幻想</a><a href=\"#龙族\">🐉 龙族</a><a href=\"#巫师\">🔮 巫师</a><a href=\"#皇家护卫\">⚔️ 皇家护卫</a><a href=\"#主教\">⛪ 主教</a><a href=\"#梦魇\">💀 梦魇</a><a href=\"#精灵\">🍃 精灵</a><a href=\"#公主连结ReDive\">💎 公主连结Re:Dive</a><a href=\"#赛马娘\">🏇 赛马娘</a>"
  },
  "2026/12/25": {
    "key": "2026/12/25",
    "label": "2026/12/25-2026/12/31",
    "event_count": 22,
    "deck_count": 144,
    "top8_count": 144,
    "top1_count": 26,
    "top8_class_distribution": [
      {
        "name": "🐲 碧蓝幻想",
        "value": 91,
        "itemStyle": {
          "color": "#3f8fd1"
        },
        "image": "../../assets/cards/PR-643.jpg"
      },
      {
        "name": "🔮 巫师",
        "value": 13,
        "itemStyle": {
          "color": "#9b59b6"
        },
        "image": "../../assets/cards/BP15-SL11.jpg"
      },
      {
        "name": "🐉 龙族",
        "value": 12,
        "itemStyle": {
          "color": "#e67e22"
        },
        "image": "../../assets/cards/BP15-SL15.jpg"
      },
      {
        "name": "⚔️ 皇家护卫",
        "value": 11,
        "itemStyle": {
          "color": "#3498db"
        },
        "image": "../../assets/cards/BP21-SL08.jpg"
      },
      {
        "name": "⛪ 主教",
        "value": 7,
        "itemStyle": {
          "color": "#f1c40f"
        },
        "image": "../../assets/cards/BP15-SL24.jpg"
      },
      {
        "name": "💀 梦魇",
        "value": 6,
        "itemStyle": {
          "color": "#2c3e50"
        },
        "image": "../../assets/cards/PR-310.jpg"
      },
      {
        "name": "🍃 精灵",
        "value": 3,
        "itemStyle": {
          "color": "#27ae60"
        },
        "image": "../../assets/cards/BP20-SL01.jpg"
      },
      {
        "name": "💎 公主连结Re:Dive",
        "value": 1,
        "itemStyle": {
          "color": "#e91e63"
        },
        "image": "../../assets/cards/CP04-SP02.jpg"
      }
    ],
    "top1_class_distribution": [
      {
        "name": "🐲 碧蓝幻想",
        "value": 16,
        "itemStyle": {
          "color": "#3f8fd1"
        },
        "image": "../../assets/cards/PR-643.jpg"
      },
      {
        "name": "🐉 龙族",
        "value": 4,
        "itemStyle": {
          "color": "#e67e22"
        },
        "image": "../../assets/cards/BP15-SL15.jpg"
      },
      {
        "name": "🔮 巫师",
        "value": 2,
        "itemStyle": {
          "color": "#9b59b6"
        },
        "image": "../../assets/cards/BP15-SL11.jpg"
      },
      {
        "name": "⛪ 主教",
        "value": 2,
        "itemStyle": {
          "color": "#f1c40f"
        },
        "image": "../../assets/cards/BP15-SL24.jpg"
      },
      {
        "name": "⚔️ 皇家护卫",
        "value": 1,
        "itemStyle": {
          "color": "#3498db"
        },
        "image": "../../assets/cards/BP21-SL08.jpg"
      },
      {
        "name": "💀 梦魇",
        "value": 1,
        "itemStyle": {
          "color": "#2c3e50"
        },
        "image": "../../assets/cards/PR-310.jpg"
      }
    ],
    "type_distribution": [
      {
        "name": "碧蓝幻想｜暗gbf",
        "value": 43,
        "link": "decktypes/decktype-99ca9d5f3c13.html",
        "image": "../../assets/cards/CP05-SL19.jpg"
      },
      {
        "name": "碧蓝幻想｜水gbf",
        "value": 22,
        "link": "decktypes/decktype-acdd830042ac.html",
        "image": "../../assets/cards/CP05-SL11.jpg"
      },
      {
        "name": "碧蓝幻想｜光gbf",
        "value": 13,
        "link": "decktypes/decktype-c8c31a762ed2.html",
        "image": "../../assets/cards/CP05-SL01.jpg"
      },
      {
        "name": "龙族｜五妹龙",
        "value": 12,
        "link": "decktypes/decktype-7e3b69cd0c30.html",
        "image": "../../assets/cards/BP15-SL15.jpg"
      },
      {
        "name": "碧蓝幻想｜风gbf",
        "value": 10,
        "link": "decktypes/decktype-94d56da6fdf5.html",
        "image": "../../assets/cards/CP05-SL03.jpg"
      },
      {
        "name": "皇家护卫｜雷维翁皇",
        "value": 8,
        "link": "decktypes/decktype-593b0d7a6099.html",
        "image": "../../assets/cards/BP21-SL08.jpg"
      },
      {
        "name": "巫师｜二妹法",
        "value": 6,
        "link": "decktypes/decktype-f04045f27752.html",
        "image": "../../assets/cards/BP15-SL11.jpg"
      },
      {
        "name": "Others",
        "value": 30,
        "itemStyle": {
          "color": "#667085"
        }
      }
    ],
    "top1_type_distribution": [
      {
        "name": "碧蓝幻想｜暗gbf",
        "value": 8,
        "link": "decktypes/decktype-99ca9d5f3c13.html",
        "image": "../../assets/cards/CP05-SL19.jpg"
      },
      {
        "name": "龙族｜五妹龙",
        "value": 4,
        "link": "decktypes/decktype-7e3b69cd0c30.html",
        "image": "../../assets/cards/BP15-SL15.jpg"
      },
      {
        "name": "碧蓝幻想｜水gbf",
        "value": 4,
        "link": "decktypes/decktype-acdd830042ac.html",
        "image": "../../assets/cards/CP05-SL11.jpg"
      },
      {
        "name": "碧蓝幻想｜光gbf",
        "value": 2,
        "link": "decktypes/decktype-c8c31a762ed2.html",
        "image": "../../assets/cards/CP05-SL01.jpg"
      },
      {
        "name": "主教｜控教",
        "value": 2,
        "link": "decktypes/decktype-da0c322184a8.html",
        "image": "../../assets/cards/BP15-SL24.jpg"
      },
      {
        "name": "碧蓝幻想｜风gbf",
        "value": 2,
        "link": "decktypes/decktype-94d56da6fdf5.html",
        "image": "../../assets/cards/CP05-SL03.jpg"
      },
      {
        "name": "Others",
        "value": 4,
        "itemStyle": {
          "color": "#667085"
        }
      }
    ],
    "type_other_count": 30,
    "type_other_types": 18,
    "top1_type_other_count": 4,
    "top1_type_other_types": 4,
    "top1_type_others_html": "<a class=\"others-chip\" href=\"decktypes/decktype-f04045f27752.html?scope=2026%2F12%2F25\"><b>巫师｜二妹法</b><span>1套，最好成绩 1/21</span></a><a class=\"others-chip\" href=\"decktypes/decktype-593b0d7a6099.html?scope=2026%2F12%2F25\"><b>皇家护卫｜雷维翁皇</b><span>1套，最好成绩 1/12</span></a><a class=\"others-chip\" href=\"decktypes/decktype-b9263fb83a8a.html?scope=2026%2F12%2F25\"><b>巫师｜学院法</b><span>1套，最好成绩 1/9</span></a><a class=\"others-chip\" href=\"decktypes/decktype-f0af484e4c57.html?scope=2026%2F12%2F25\"><b>梦魇｜哥布林梦</b><span>1套，最好成绩 1/8</span></a>",
    "scope_summary": "本周在周一早上9点完成最后一次数据统计后，2026/12/25-2026/12/31共收录22场有效赛事、144套有排名记录的卡组，其中上位卡组144套、冠军卡组26套。从上位职业分布看，碧蓝幻想91套（63.2%）、巫师13套（9.0%）构成本范围的主要出场面，冠军侧则以碧蓝幻想16套（61.5%）、龙族4套（15.4%）表现最突出。卡组类型方面，碧蓝幻想「暗gbf」43套（29.9%，最好1/51）、碧蓝幻想「水gbf」22套（15.3%，最好1/25）、碧蓝幻想「光gbf」13套（9.0%，最好1/36）位居前列，说明环境核心集中在少数成熟体系。单套成绩最佳的是碧蓝幻想「暗gbf」，由まさ使用，成绩为1/51，成绩系数0.0196。整体来看，前10%成绩卡组共有55套，占全部记录38.2%；后续应继续跟踪头部卡组占比变化，以及中小众类型是否能稳定进入高顺位。",
    "popular_rows": "<tr data-count=\"43\" data-wr=\"53.9\" data-best=\"0.0196\"><td>碧蓝幻想</td><td><a class=\"type-link\" href=\"decktypes/decktype-99ca9d5f3c13.html?scope=2026%2F12%2F25\">暗gbf</a></td><td style=\"text-align:center\">43</td><td style=\"text-align:center\">41-35 (53.9%)</td><td style=\"text-align:center\">1/51 (0.0196)</td></tr><tr data-count=\"22\" data-wr=\"52.6\" data-best=\"0.0400\"><td>碧蓝幻想</td><td><a class=\"type-link\" href=\"decktypes/decktype-acdd830042ac.html?scope=2026%2F12%2F25\">水gbf</a></td><td style=\"text-align:center\">22</td><td style=\"text-align:center\">20-18 (52.6%)</td><td style=\"text-align:center\">1/25 (0.0400)</td></tr><tr data-count=\"13\" data-wr=\"45.0\" data-best=\"0.0278\"><td>碧蓝幻想</td><td><a class=\"type-link\" href=\"decktypes/decktype-c8c31a762ed2.html?scope=2026%2F12%2F25\">光gbf</a></td><td style=\"text-align:center\">13</td><td style=\"text-align:center\">9-11 (45.0%)</td><td style=\"text-align:center\">1/36 (0.0278)</td></tr><tr data-count=\"12\" data-wr=\"60.0\" data-best=\"0.0345\"><td>龙族</td><td><a class=\"type-link\" href=\"decktypes/decktype-7e3b69cd0c30.html?scope=2026%2F12%2F25\">五妹龙</a></td><td style=\"text-align:center\">12</td><td style=\"text-align:center\">12-8 (60.0%)</td><td style=\"text-align:center\">1/29 (0.0345)</td></tr><tr data-count=\"10\" data-wr=\"50.0\" data-best=\"0.0625\"><td>碧蓝幻想</td><td><a class=\"type-link\" href=\"decktypes/decktype-94d56da6fdf5.html?scope=2026%2F12%2F25\">风gbf</a></td><td style=\"text-align:center\">10</td><td style=\"text-align:center\">8-8 (50.0%)</td><td style=\"text-align:center\">1/16 (0.0625)</td></tr><tr data-count=\"8\" data-wr=\"46.2\" data-best=\"0.0833\"><td>皇家护卫</td><td><a class=\"type-link\" href=\"decktypes/decktype-593b0d7a6099.html?scope=2026%2F12%2F25\">雷维翁皇</a></td><td style=\"text-align:center\">8</td><td style=\"text-align:center\">6-7 (46.2%)</td><td style=\"text-align:center\">1/12 (0.0833)</td></tr><tr data-count=\"6\" data-wr=\"37.5\" data-best=\"0.0476\"><td>巫师</td><td><a class=\"type-link\" href=\"decktypes/decktype-f04045f27752.html?scope=2026%2F12%2F25\">二妹法</a></td><td style=\"text-align:center\">6</td><td style=\"text-align:center\">3-5 (37.5%)</td><td style=\"text-align:center\">1/21 (0.0476)</td></tr><tr data-count=\"5\" data-wr=\"70.0\" data-best=\"0.0400\"><td>主教</td><td><a class=\"type-link\" href=\"decktypes/decktype-da0c322184a8.html?scope=2026%2F12%2F25\">控教</a></td><td style=\"text-align:center\">5</td><td style=\"text-align:center\">7-3 (70.0%)</td><td style=\"text-align:center\">1/25 (0.0400)</td></tr><tr data-count=\"3\" data-wr=\"60.0\" data-best=\"0.1250\"><td>梦魇</td><td><a class=\"type-link\" href=\"decktypes/decktype-f0af484e4c57.html?scope=2026%2F12%2F25\">哥布林梦</a></td><td style=\"text-align:center\">3</td><td style=\"text-align:center\">3-2 (60.0%)</td><td style=\"text-align:center\">1/8 (0.1250)</td></tr><tr data-count=\"2\" data-wr=\"66.7\" data-best=\"0.1111\"><td>巫师</td><td><a class=\"type-link\" href=\"decktypes/decktype-b9263fb83a8a.html?scope=2026%2F12%2F25\">学院法</a></td><td style=\"text-align:center\">2</td><td style=\"text-align:center\">2-1 (66.7%)</td><td style=\"text-align:center\">1/9 (0.1111)</td></tr><tr data-count=\"2\" data-wr=\"33.3\" data-best=\"0.1429\"><td>巫师</td><td><a class=\"type-link\" href=\"decktypes/decktype-87a84038db1f.html?scope=2026%2F12%2F25\">星星法</a></td><td style=\"text-align:center\">2</td><td style=\"text-align:center\">1-2 (33.3%)</td><td style=\"text-align:center\">3/21 (0.1429)</td></tr><tr data-count=\"2\" data-wr=\"33.3\" data-best=\"0.1667\"><td>皇家护卫</td><td><a class=\"type-link\" href=\"decktypes/decktype-bab8fae9b582.html?scope=2026%2F12%2F25\">金币皇</a></td><td style=\"text-align:center\">2</td><td style=\"text-align:center\">1-2 (33.3%)</td><td style=\"text-align:center\">2/12 (0.1667)</td></tr><tr data-count=\"2\" data-wr=\"0.0\" data-best=\"0.2000\"><td>梦魇</td><td><a class=\"type-link\" href=\"decktypes/decktype-71c5492994cc.html?scope=2026%2F12%2F25\">永火梦</a></td><td style=\"text-align:center\">2</td><td style=\"text-align:center\">0-2 (0.0%)</td><td style=\"text-align:center\">5/25 (0.2000)</td></tr><tr data-count=\"2\" data-wr=\"33.3\" data-best=\"0.2000\"><td>精灵</td><td><a class=\"type-link\" href=\"decktypes/decktype-44ce1ca73386.html?scope=2026%2F12%2F25\">猎人妖</a></td><td style=\"text-align:center\">2</td><td style=\"text-align:center\">1-2 (33.3%)</td><td style=\"text-align:center\">2/10 (0.2000)</td></tr><tr data-count=\"2\" data-wr=\"0.0\" data-best=\"0.3810\"><td>碧蓝幻想</td><td><a class=\"type-link\" href=\"decktypes/decktype-313c6e6a9522.html?scope=2026%2F12%2F25\">土gbf</a></td><td style=\"text-align:center\">2</td><td style=\"text-align:center\">0-2 (0.0%)</td><td style=\"text-align:center\">8/21 (0.3810)</td></tr><tr data-count=\"1\" data-wr=\"50.0\" data-best=\"0.0588\"><td>碧蓝幻想</td><td><a class=\"type-link\" href=\"decktypes/decktype-186a790847f6.html?scope=2026%2F12%2F25\">风水gbf</a></td><td style=\"text-align:center\">1</td><td style=\"text-align:center\">1-1 (50.0%)</td><td style=\"text-align:center\">3/51 (0.0588)</td></tr><tr data-count=\"1\" data-wr=\"50.0\" data-best=\"0.1667\"><td>巫师</td><td><a class=\"type-link\" href=\"decktypes/decktype-058fd7f22075.html?scope=2026%2F12%2F25\">八狱法</a></td><td style=\"text-align:center\">1</td><td style=\"text-align:center\">1-1 (50.0%)</td><td style=\"text-align:center\">2/12 (0.1667)</td></tr><tr data-count=\"1\" data-wr=\"0.0\" data-best=\"0.2069\"><td>巫师</td><td><a class=\"type-link\" href=\"decktypes/decktype-7459bf557907.html?scope=2026%2F12%2F25\">超越法</a></td><td style=\"text-align:center\">1</td><td style=\"text-align:center\">0-1 (0.0%)</td><td style=\"text-align:center\">6/29 (0.2069)</td></tr><tr data-count=\"1\" data-wr=\"50.0\" data-best=\"0.2222\"><td>梦魇</td><td><a class=\"type-link\" href=\"decktypes/decktype-bbc8f17f6035.html?scope=2026%2F12%2F25\">nc梦</a></td><td style=\"text-align:center\">1</td><td style=\"text-align:center\">1-1 (50.0%)</td><td style=\"text-align:center\">2/9 (0.2222)</td></tr><tr data-count=\"1\" data-wr=\"50.0\" data-best=\"0.2500\"><td>巫师</td><td><a class=\"type-link\" href=\"decktypes/decktype-aa7a697c0ec2.html?scope=2026%2F12%2F25\">小卖部法</a></td><td style=\"text-align:center\">1</td><td style=\"text-align:center\">1-1 (50.0%)</td><td style=\"text-align:center\">2/8 (0.2500)</td></tr><tr data-count=\"1\" data-wr=\"0.0\" data-best=\"0.2500\"><td>主教</td><td><a class=\"type-link\" href=\"decktypes/decktype-79c6992b28db.html?scope=2026%2F12%2F25\">护符教</a></td><td style=\"text-align:center\">1</td><td style=\"text-align:center\">0-1 (0.0%)</td><td style=\"text-align:center\">4/16 (0.2500)</td></tr><tr data-count=\"1\" data-wr=\"0.0\" data-best=\"0.3000\"><td>精灵</td><td><a class=\"type-link\" href=\"decktypes/decktype-c2ac43fe870c.html?scope=2026%2F12%2F25\">兽妖</a></td><td style=\"text-align:center\">1</td><td style=\"text-align:center\">0-1 (0.0%)</td><td style=\"text-align:center\">3/10 (0.3000)</td></tr><tr data-count=\"1\" data-wr=\"0.0\" data-best=\"0.3750\"><td>公主连结Re:Dive</td><td><a class=\"type-link\" href=\"decktypes/decktype-deb2d8e95565.html?scope=2026%2F12%2F25\">法术PCR</a></td><td style=\"text-align:center\">1</td><td style=\"text-align:center\">0-1 (0.0%)</td><td style=\"text-align:center\">3/8 (0.3750)</td></tr><tr data-count=\"1\" data-wr=\"0.0\" data-best=\"0.4444\"><td>主教</td><td><a class=\"type-link\" href=\"decktypes/decktype-c068a8ef6610.html?scope=2026%2F12%2F25\">纹章教</a></td><td style=\"text-align:center\">1</td><td style=\"text-align:center\">0-1 (0.0%)</td><td style=\"text-align:center\">4/9 (0.4444)</td></tr><tr data-count=\"1\" data-wr=\"0.0\" data-best=\"0.5000\"><td>皇家护卫</td><td><a class=\"type-link\" href=\"decktypes/decktype-73a3a8508e82.html?scope=2026%2F12%2F25\">铺场皇</a></td><td style=\"text-align:center\">1</td><td style=\"text-align:center\">0-1 (0.0%)</td><td style=\"text-align:center\">4/8 (0.5000)</td></tr>",
    "class_sections": "\n    <div class=\"class-section\" id=\"碧蓝幻想\">\n      <div class=\"class-header\" style=\"border-left:5px solid #3f8fd1\">\n        <h2><span class=\"class-icon\">🐲</span> 碧蓝幻想</h2>\n        <div class=\"class-stats\">\n          <span class=\"stat-pill\">91 套卡组</span>\n          <span class=\"stat-pill top10\">前10%: 39</span>\n          <span class=\"stat-pill percent\">63.2%</span>\n          <span class=\"stat-pill archetypes\">6 种卡组</span>\n          <button class=\"toggle-btn\" type=\"button\" aria-expanded=\"true\">收起</button>\n        </div>\n      </div>\n      <div class=\"class-content\">\n        <div class=\"archetype-summary\"><a class=\"archetype-tag\" href=\"decktypes/decktype-99ca9d5f3c13.html?scope=2026%2F12%2F25\" style=\"border-color:#3f8fd1\"><img src=\"../../assets/cards/thumbs/CP05-SL19.jpg\" alt=\"暗gbf核心卡\" loading=\"lazy\" decoding=\"async\"><span class=\"archetype-tag-body\"><b>暗gbf</b><em>43套 (47.3%)</em><span>点击查看卡组详情</span></span></a><a class=\"archetype-tag\" href=\"decktypes/decktype-acdd830042ac.html?scope=2026%2F12%2F25\" style=\"border-color:#3f8fd1\"><img src=\"../../assets/cards/thumbs/CP05-SL11.jpg\" alt=\"水gbf核心卡\" loading=\"lazy\" decoding=\"async\"><span class=\"archetype-tag-body\"><b>水gbf</b><em>22套 (24.2%)</em><span>点击查看卡组详情</span></span></a><a class=\"archetype-tag\" href=\"decktypes/decktype-c8c31a762ed2.html?scope=2026%2F12%2F25\" style=\"border-color:#3f8fd1\"><img src=\"../../assets/cards/thumbs/CP05-SL01.jpg\" alt=\"光gbf核心卡\" loading=\"lazy\" decoding=\"async\"><span class=\"archetype-tag-body\"><b>光gbf</b><em>13套 (14.3%)</em><span>点击查看卡组详情</span></span></a><a class=\"archetype-tag\" href=\"decktypes/decktype-94d56da6fdf5.html?scope=2026%2F12%2F25\" style=\"border-color:#3f8fd1\"><img src=\"../../assets/cards/thumbs/CP05-SL03.jpg\" alt=\"风gbf核心卡\" loading=\"lazy\" decoding=\"async\"><span class=\"archetype-tag-body\"><b>风gbf</b><em>10套 (11.0%)</em><span>点击查看卡组详情</span></span></a><a class=\"archetype-tag\" href=\"decktypes/decktype-313c6e6a9522.html?scope=2026%2F12%2F25\" style=\"border-color:#3f8fd1\"><img src=\"../../assets/cards/thumbs/CP05-091.jpg\" alt=\"土gbf核心卡\" loading=\"lazy\" decoding=\"async\"><span class=\"archetype-tag-body\"><b>土gbf</b><em>2套 (2.2%)</em><span>点击查看卡组详情</span></span></a><a class=\"archetype-tag\" href=\"decktypes/decktype-186a790847f6.html?scope=2026%2F12%2F25\" style=\"border-color:#3f8fd1\"><img src=\"../../assets/cards/thumbs/CP05-SL03.jpg\" alt=\"风水gbf核心卡\" loading=\"lazy\" decoding=\"async\"><span class=\"archetype-tag-body\"><b>风水gbf</b><em>1套 (1.1%)</em><span>点击查看卡组详情</span></span></a></div>\n      </div>\n    </div>\n    <div class=\"class-section is-collapsed\" id=\"龙族\">\n      <div class=\"class-header\" style=\"border-left:5px solid #e67e22\">\n        <h2><span class=\"class-icon\">🐉</span> 龙族</h2>\n        <div class=\"class-stats\">\n          <span class=\"stat-pill\">12 套卡组</span>\n          <span class=\"stat-pill top10\">前10%: 5</span>\n          <span class=\"stat-pill percent\">8.3%</span>\n          <span class=\"stat-pill archetypes\">1 种卡组</span>\n          <button class=\"toggle-btn\" type=\"button\" aria-expanded=\"false\">展开</button>\n        </div>\n      </div>\n      <div class=\"class-content\">\n        <div class=\"archetype-summary\"><a class=\"archetype-tag\" href=\"decktypes/decktype-7e3b69cd0c30.html?scope=2026%2F12%2F25\" style=\"border-color:#e67e22\"><img src=\"../../assets/cards/thumbs/BP15-SL15.jpg\" alt=\"五妹龙核心卡\" loading=\"lazy\" decoding=\"async\"><span class=\"archetype-tag-body\"><b>五妹龙</b><em>12套 (100.0%)</em><span>点击查看卡组详情</span></span></a></div>\n      </div>\n    </div>\n    <div class=\"class-section is-collapsed\" id=\"巫师\">\n      <div class=\"class-header\" style=\"border-left:5px solid #9b59b6\">\n        <h2><span class=\"class-icon\">🔮</span> 巫师</h2>\n        <div class=\"class-stats\">\n          <span class=\"stat-pill\">13 套卡组</span>\n          <span class=\"stat-pill top10\">前10%: 4</span>\n          <span class=\"stat-pill percent\">9.0%</span>\n          <span class=\"stat-pill archetypes\">6 种卡组</span>\n          <button class=\"toggle-btn\" type=\"button\" aria-expanded=\"false\">展开</button>\n        </div>\n      </div>\n      <div class=\"class-content\">\n        <div class=\"archetype-summary\"><a class=\"archetype-tag\" href=\"decktypes/decktype-f04045f27752.html?scope=2026%2F12%2F25\" style=\"border-color:#9b59b6\"><img src=\"../../assets/cards/thumbs/BP15-SL11.jpg\" alt=\"二妹法核心卡\" loading=\"lazy\" decoding=\"async\"><span class=\"archetype-tag-body\"><b>二妹法</b><em>6套 (46.2%)</em><span>点击查看卡组详情</span></span></a><a class=\"archetype-tag\" href=\"decktypes/decktype-b9263fb83a8a.html?scope=2026%2F12%2F25\" style=\"border-color:#9b59b6\"><img src=\"../../assets/cards/thumbs/BP06-SL08.jpg\" alt=\"学院法核心卡\" loading=\"lazy\" decoding=\"async\"><span class=\"archetype-tag-body\"><b>学院法</b><em>2套 (15.4%)</em><span>点击查看卡组详情</span></span></a><a class=\"archetype-tag\" href=\"decktypes/decktype-87a84038db1f.html?scope=2026%2F12%2F25\" style=\"border-color:#9b59b6\"><img src=\"../../assets/cards/thumbs/BP11-035.jpg\" alt=\"星星法核心卡\" loading=\"lazy\" decoding=\"async\"><span class=\"archetype-tag-body\"><b>星星法</b><em>2套 (15.4%)</em><span>点击查看卡组详情</span></span></a><a class=\"archetype-tag\" href=\"decktypes/decktype-058fd7f22075.html?scope=2026%2F12%2F25\" style=\"border-color:#9b59b6\"><img src=\"../../assets/cards/thumbs/BP19-SL10.jpg\" alt=\"八狱法核心卡\" loading=\"lazy\" decoding=\"async\"><span class=\"archetype-tag-body\"><b>八狱法</b><em>1套 (7.7%)</em><span>点击查看卡组详情</span></span></a><a class=\"archetype-tag\" href=\"decktypes/decktype-7459bf557907.html?scope=2026%2F12%2F25\" style=\"border-color:#9b59b6\"><img src=\"../../assets/cards/thumbs/BP01-057.jpg\" alt=\"超越法核心卡\" loading=\"lazy\" decoding=\"async\"><span class=\"archetype-tag-body\"><b>超越法</b><em>1套 (7.7%)</em><span>点击查看卡组详情</span></span></a><a class=\"archetype-tag\" href=\"decktypes/decktype-aa7a697c0ec2.html?scope=2026%2F12%2F25\" style=\"border-color:#9b59b6\"><img src=\"../../assets/cards/thumbs/BP09-041.jpg\" alt=\"小卖部法核心卡\" loading=\"lazy\" decoding=\"async\"><span class=\"archetype-tag-body\"><b>小卖部法</b><em>1套 (7.7%)</em><span>点击查看卡组详情</span></span></a></div>\n      </div>\n    </div>\n    <div class=\"class-section is-collapsed\" id=\"皇家护卫\">\n      <div class=\"class-header\" style=\"border-left:5px solid #3498db\">\n        <h2><span class=\"class-icon\">⚔️</span> 皇家护卫</h2>\n        <div class=\"class-stats\">\n          <span class=\"stat-pill\">11 套卡组</span>\n          <span class=\"stat-pill top10\">前10%: 4</span>\n          <span class=\"stat-pill percent\">7.6%</span>\n          <span class=\"stat-pill archetypes\">3 种卡组</span>\n          <button class=\"toggle-btn\" type=\"button\" aria-expanded=\"false\">展开</button>\n        </div>\n      </div>\n      <div class=\"class-content\">\n        <div class=\"archetype-summary\"><a class=\"archetype-tag\" href=\"decktypes/decktype-593b0d7a6099.html?scope=2026%2F12%2F25\" style=\"border-color:#3498db\"><img src=\"../../assets/cards/thumbs/BP21-SL08.jpg\" alt=\"雷维翁皇核心卡\" loading=\"lazy\" decoding=\"async\"><span class=\"archetype-tag-body\"><b>雷维翁皇</b><em>8套 (72.7%)</em><span>点击查看卡组详情</span></span></a><a class=\"archetype-tag\" href=\"decktypes/decktype-bab8fae9b582.html?scope=2026%2F12%2F25\" style=\"border-color:#3498db\"><img src=\"../../assets/cards/thumbs/BP14-022.jpg\" alt=\"金币皇核心卡\" loading=\"lazy\" decoding=\"async\"><span class=\"archetype-tag-body\"><b>金币皇</b><em>2套 (18.2%)</em><span>点击查看卡组详情</span></span></a><a class=\"archetype-tag\" href=\"decktypes/decktype-73a3a8508e82.html?scope=2026%2F12%2F25\" style=\"border-color:#3498db\"><img src=\"../../assets/cards/thumbs/BP06-SL05.jpg\" alt=\"铺场皇核心卡\" loading=\"lazy\" decoding=\"async\"><span class=\"archetype-tag-body\"><b>铺场皇</b><em>1套 (9.1%)</em><span>点击查看卡组详情</span></span></a></div>\n      </div>\n    </div>\n    <div class=\"class-section is-collapsed\" id=\"主教\">\n      <div class=\"class-header\" style=\"border-left:5px solid #f1c40f\">\n        <h2><span class=\"class-icon\">⛪</span> 主教</h2>\n        <div class=\"class-stats\">\n          <span class=\"stat-pill\">7 套卡组</span>\n          <span class=\"stat-pill top10\">前10%: 2</span>\n          <span class=\"stat-pill percent\">4.9%</span>\n          <span class=\"stat-pill archetypes\">3 种卡组</span>\n          <button class=\"toggle-btn\" type=\"button\" aria-expanded=\"false\">展开</button>\n        </div>\n      </div>\n      <div class=\"class-content\">\n        <div class=\"archetype-summary\"><a class=\"archetype-tag\" href=\"decktypes/decktype-da0c322184a8.html?scope=2026%2F12%2F25\" style=\"border-color:#f1c40f\"><img src=\"../../assets/cards/thumbs/BP15-SL24.jpg\" alt=\"控教核心卡\" loading=\"lazy\" decoding=\"async\"><span class=\"archetype-tag-body\"><b>控教</b><em>5套 (71.4%)</em><span>点击查看卡组详情</span></span></a><a class=\"archetype-tag\" href=\"decktypes/decktype-79c6992b28db.html?scope=2026%2F12%2F25\" style=\"border-color:#f1c40f\"><img src=\"../../assets/cards/thumbs/BP19-SL23.jpg\" alt=\"护符教核心卡\" loading=\"lazy\" decoding=\"async\"><span class=\"archetype-tag-body\"><b>护符教</b><em>1套 (14.3%)</em><span>点击查看卡组详情</span></span></a><a class=\"archetype-tag\" href=\"decktypes/decktype-c068a8ef6610.html?scope=2026%2F12%2F25\" style=\"border-color:#f1c40f\"><img src=\"../../assets/cards/thumbs/BP20-093.jpg\" alt=\"纹章教核心卡\" loading=\"lazy\" decoding=\"async\"><span class=\"archetype-tag-body\"><b>纹章教</b><em>1套 (14.3%)</em><span>点击查看卡组详情</span></span></a></div>\n      </div>\n    </div>\n    <div class=\"class-section is-collapsed\" id=\"梦魇\">\n      <div class=\"class-header\" style=\"border-left:5px solid #2c3e50\">\n        <h2><span class=\"class-icon\">💀</span> 梦魇</h2>\n        <div class=\"class-stats\">\n          <span class=\"stat-pill\">6 套卡组</span>\n          <span class=\"stat-pill top10\">前10%: 1</span>\n          <span class=\"stat-pill percent\">4.2%</span>\n          <span class=\"stat-pill archetypes\">3 种卡组</span>\n          <button class=\"toggle-btn\" type=\"button\" aria-expanded=\"false\">展开</button>\n        </div>\n      </div>\n      <div class=\"class-content\">\n        <div class=\"archetype-summary\"><a class=\"archetype-tag\" href=\"decktypes/decktype-f0af484e4c57.html?scope=2026%2F12%2F25\" style=\"border-color:#2c3e50\"><img src=\"../../assets/cards/thumbs/PR-310.jpg\" alt=\"哥布林梦核心卡\" loading=\"lazy\" decoding=\"async\"><span class=\"archetype-tag-body\"><b>哥布林梦</b><em>3套 (50.0%)</em><span>点击查看卡组详情</span></span></a><a class=\"archetype-tag\" href=\"decktypes/decktype-71c5492994cc.html?scope=2026%2F12%2F25\" style=\"border-color:#2c3e50\"><img src=\"../../assets/cards/thumbs/BP14-SL16.jpg\" alt=\"永火梦核心卡\" loading=\"lazy\" decoding=\"async\"><span class=\"archetype-tag-body\"><b>永火梦</b><em>2套 (33.3%)</em><span>点击查看卡组详情</span></span></a><a class=\"archetype-tag\" href=\"decktypes/decktype-bbc8f17f6035.html?scope=2026%2F12%2F25\" style=\"border-color:#2c3e50\"><img src=\"../../assets/cards/thumbs/PR-399.jpg\" alt=\"nc梦核心卡\" loading=\"lazy\" decoding=\"async\"><span class=\"archetype-tag-body\"><b>nc梦</b><em>1套 (16.7%)</em><span>点击查看卡组详情</span></span></a></div>\n      </div>\n    </div>\n    <div class=\"class-section is-collapsed\" id=\"精灵\">\n      <div class=\"class-header\" style=\"border-left:5px solid #27ae60\">\n        <h2><span class=\"class-icon\">🍃</span> 精灵</h2>\n        <div class=\"class-stats\">\n          <span class=\"stat-pill\">3 套卡组</span>\n          <span class=\"stat-pill top10\">前10%: 0</span>\n          <span class=\"stat-pill percent\">2.1%</span>\n          <span class=\"stat-pill archetypes\">2 种卡组</span>\n          <button class=\"toggle-btn\" type=\"button\" aria-expanded=\"false\">展开</button>\n        </div>\n      </div>\n      <div class=\"class-content\">\n        <div class=\"archetype-summary\"><a class=\"archetype-tag\" href=\"decktypes/decktype-44ce1ca73386.html?scope=2026%2F12%2F25\" style=\"border-color:#27ae60\"><img src=\"../../assets/cards/thumbs/BP20-SL01.jpg\" alt=\"猎人妖核心卡\" loading=\"lazy\" decoding=\"async\"><span class=\"archetype-tag-body\"><b>猎人妖</b><em>2套 (66.7%)</em><span>点击查看卡组详情</span></span></a><a class=\"archetype-tag\" href=\"decktypes/decktype-c2ac43fe870c.html?scope=2026%2F12%2F25\" style=\"border-color:#27ae60\"><img src=\"../../assets/cards/thumbs/BP21-001.jpg\" alt=\"兽妖核心卡\" loading=\"lazy\" decoding=\"async\"><span class=\"archetype-tag-body\"><b>兽妖</b><em>1套 (33.3%)</em><span>点击查看卡组详情</span></span></a></div>\n      </div>\n    </div>\n    <div class=\"class-section is-collapsed\" id=\"公主连结ReDive\">\n      <div class=\"class-header\" style=\"border-left:5px solid #e91e63\">\n        <h2><span class=\"class-icon\">💎</span> 公主连结Re:Dive</h2>\n        <div class=\"class-stats\">\n          <span class=\"stat-pill\">1 套卡组</span>\n          <span class=\"stat-pill top10\">前10%: 0</span>\n          <span class=\"stat-pill percent\">0.7%</span>\n          <span class=\"stat-pill archetypes\">1 种卡组</span>\n          <button class=\"toggle-btn\" type=\"button\" aria-expanded=\"false\">展开</button>\n        </div>\n      </div>\n      <div class=\"class-content\">\n        <div class=\"archetype-summary\"><a class=\"archetype-tag\" href=\"decktypes/decktype-deb2d8e95565.html?scope=2026%2F12%2F25\" style=\"border-color:#e91e63\"><img src=\"../../assets/cards/thumbs/CP04-SP02.jpg\" alt=\"法术PCR核心卡\" loading=\"lazy\" decoding=\"async\"><span class=\"archetype-tag-body\"><b>法术PCR</b><em>1套 (100.0%)</em><span>点击查看卡组详情</span></span></a></div>\n      </div>\n    </div>",
    "nav_links": "<a href=\"#碧蓝幻想\">🐲 碧蓝幻想</a><a href=\"#龙族\">🐉 龙族</a><a href=\"#巫师\">🔮 巫师</a><a href=\"#皇家护卫\">⚔️ 皇家护卫</a><a href=\"#主教\">⛪ 主教</a><a href=\"#梦魇\">💀 梦魇</a><a href=\"#精灵\">🍃 精灵</a><a href=\"#公主连结ReDive\">💎 公主连结Re:Dive</a>"
  },
  "2026/12/18": {
    "key": "2026/12/18",
    "label": "2026/12/18-2026/12/24",
    "event_count": 24,
    "deck_count": 148,
    "top8_count": 148,
    "top1_count": 32,
    "top8_class_distribution": [
      {
        "name": "🐲 碧蓝幻想",
        "value": 85,
        "itemStyle": {
          "color": "#3f8fd1"
        },
        "image": "../../assets/cards/PR-643.jpg"
      },
      {
        "name": "🐉 龙族",
        "value": 19,
        "itemStyle": {
          "color": "#e67e22"
        },
        "image": "../../assets/cards/BP15-SL15.jpg"
      },
      {
        "name": "🔮 巫师",
        "value": 13,
        "itemStyle": {
          "color": "#9b59b6"
        },
        "image": "../../assets/cards/BP15-SL11.jpg"
      },
      {
        "name": "⛪ 主教",
        "value": 11,
        "itemStyle": {
          "color": "#f1c40f"
        },
        "image": "../../assets/cards/BP15-SL24.jpg"
      },
      {
        "name": "🍃 精灵",
        "value": 7,
        "itemStyle": {
          "color": "#27ae60"
        },
        "image": "../../assets/cards/BP18-SL01.jpg"
      },
      {
        "name": "⚔️ 皇家护卫",
        "value": 7,
        "itemStyle": {
          "color": "#3498db"
        },
        "image": "../../assets/cards/BP21-SL08.jpg"
      },
      {
        "name": "💀 梦魇",
        "value": 6,
        "itemStyle": {
          "color": "#2c3e50"
        },
        "image": "../../assets/cards/PR-399.jpg"
      }
    ],
    "top1_class_distribution": [
      {
        "name": "🐲 碧蓝幻想",
        "value": 20,
        "itemStyle": {
          "color": "#3f8fd1"
        },
        "image": "../../assets/cards/PR-643.jpg"
      },
      {
        "name": "🐉 龙族",
        "value": 4,
        "itemStyle": {
          "color": "#e67e22"
        },
        "image": "../../assets/cards/BP15-SL15.jpg"
      },
      {
        "name": "⚔️ 皇家护卫",
        "value": 2,
        "itemStyle": {
          "color": "#3498db"
        },
        "image": "../../assets/cards/BP21-SL08.jpg"
      },
      {
        "name": "🔮 巫师",
        "value": 2,
        "itemStyle": {
          "color": "#9b59b6"
        },
        "image": "../../assets/cards/BP15-SL11.jpg"
      },
      {
        "name": "💀 梦魇",
        "value": 2,
        "itemStyle": {
          "color": "#2c3e50"
        },
        "image": "../../assets/cards/PR-399.jpg"
      },
      {
        "name": "⛪ 主教",
        "value": 1,
        "itemStyle": {
          "color": "#f1c40f"
        },
        "image": "../../assets/cards/BP15-SL24.jpg"
      },
      {
        "name": "🍃 精灵",
        "value": 1,
        "itemStyle": {
          "color": "#27ae60"
        },
        "image": "../../assets/cards/BP18-SL01.jpg"
      }
    ],
    "type_distribution": [
      {
        "name": "碧蓝幻想｜暗gbf",
        "value": 37,
        "link": "decktypes/decktype-99ca9d5f3c13.html",
        "image": "../../assets/cards/CP05-SL19.jpg"
      },
      {
        "name": "碧蓝幻想｜水gbf",
        "value": 16,
        "link": "decktypes/decktype-acdd830042ac.html",
        "image": "../../assets/cards/CP05-SL11.jpg"
      },
      {
        "name": "碧蓝幻想｜光gbf",
        "value": 14,
        "link": "decktypes/decktype-c8c31a762ed2.html",
        "image": "../../assets/cards/CP05-SL01.jpg"
      },
      {
        "name": "龙族｜五妹龙",
        "value": 14,
        "link": "decktypes/decktype-7e3b69cd0c30.html",
        "image": "../../assets/cards/BP15-SL15.jpg"
      },
      {
        "name": "碧蓝幻想｜风gbf",
        "value": 12,
        "link": "decktypes/decktype-94d56da6fdf5.html",
        "image": "../../assets/cards/CP05-SL03.jpg"
      },
      {
        "name": "主教｜控教",
        "value": 7,
        "link": "decktypes/decktype-da0c322184a8.html",
        "image": "../../assets/cards/BP15-SL24.jpg"
      },
      {
        "name": "皇家护卫｜雷维翁皇",
        "value": 7,
        "link": "decktypes/decktype-593b0d7a6099.html",
        "image": "../../assets/cards/BP21-SL08.jpg"
      },
      {
        "name": "巫师｜二妹法",
        "value": 6,
        "link": "decktypes/decktype-f04045f27752.html",
        "image": "../../assets/cards/BP15-SL11.jpg"
      },
      {
        "name": "Others",
        "value": 35,
        "itemStyle": {
          "color": "#667085"
        }
      }
    ],
    "top1_type_distribution": [
      {
        "name": "碧蓝幻想｜暗gbf",
        "value": 11,
        "link": "decktypes/decktype-99ca9d5f3c13.html",
        "image": "../../assets/cards/CP05-SL19.jpg"
      },
      {
        "name": "碧蓝幻想｜水gbf",
        "value": 4,
        "link": "decktypes/decktype-acdd830042ac.html",
        "image": "../../assets/cards/CP05-SL11.jpg"
      },
      {
        "name": "龙族｜五妹龙",
        "value": 3,
        "link": "decktypes/decktype-7e3b69cd0c30.html",
        "image": "../../assets/cards/BP15-SL15.jpg"
      },
      {
        "name": "碧蓝幻想｜光gbf",
        "value": 2,
        "link": "decktypes/decktype-c8c31a762ed2.html",
        "image": "../../assets/cards/CP05-SL01.jpg"
      },
      {
        "name": "巫师｜二妹法",
        "value": 2,
        "link": "decktypes/decktype-f04045f27752.html",
        "image": "../../assets/cards/BP15-SL11.jpg"
      },
      {
        "name": "碧蓝幻想｜风gbf",
        "value": 2,
        "link": "decktypes/decktype-94d56da6fdf5.html",
        "image": "../../assets/cards/CP05-SL03.jpg"
      },
      {
        "name": "皇家护卫｜雷维翁皇",
        "value": 2,
        "link": "decktypes/decktype-593b0d7a6099.html",
        "image": "../../assets/cards/BP21-SL08.jpg"
      },
      {
        "name": "Others",
        "value": 6,
        "itemStyle": {
          "color": "#667085"
        }
      }
    ],
    "type_other_count": 35,
    "type_other_types": 20,
    "top1_type_other_count": 6,
    "top1_type_other_types": 6,
    "top1_type_others_html": "<a class=\"others-chip\" href=\"decktypes/decktype-dcd030fb1902.html?scope=2026%2F12%2F18\"><b>碧蓝幻想｜暗水gbf</b><span>1套，最好成绩 1/16</span></a><a class=\"others-chip\" href=\"decktypes/decktype-bbc8f17f6035.html?scope=2026%2F12%2F18\"><b>梦魇｜nc梦</b><span>1套，最好成绩 1/14</span></a><a class=\"others-chip\" href=\"decktypes/decktype-71c5492994cc.html?scope=2026%2F12%2F18\"><b>梦魇｜永火梦</b><span>1套，最好成绩 1/14</span></a><a class=\"others-chip\" href=\"decktypes/decktype-da0c322184a8.html?scope=2026%2F12%2F18\"><b>主教｜控教</b><span>1套，最好成绩 1/11</span></a><a class=\"others-chip\" href=\"decktypes/decktype-b839e822b2c1.html?scope=2026%2F12%2F18\"><b>精灵｜透京妖</b><span>1套，最好成绩 1/10</span></a><a class=\"others-chip\" href=\"decktypes/decktype-cd6d71f47cfb.html?scope=2026%2F12%2F18\"><b>龙族｜大哥龙</b><span>1套，最好成绩 1/8</span></a>",
    "scope_summary": "本周在周一早上9点完成最后一次数据统计后，2026/12/18-2026/12/24共收录24场有效赛事、148套有排名记录的卡组，其中上位卡组148套、冠军卡组32套。从上位职业分布看，碧蓝幻想85套（57.4%）、龙族19套（12.8%）构成本范围的主要出场面，冠军侧则以碧蓝幻想20套（62.5%）、龙族4套（12.5%）表现最突出。卡组类型方面，碧蓝幻想「暗gbf」37套（25.0%，最好1/32）、碧蓝幻想「水gbf」16套（10.8%，最好1/14）、碧蓝幻想「光gbf」14套（9.5%，最好1/20）位居前列，说明环境核心集中在少数成熟体系。单套成绩最佳的是碧蓝幻想「暗gbf」，由hikonyan使用，成绩为1/32，成绩系数0.0313。整体来看，前10%成绩卡组共有53套，占全部记录35.8%；后续应继续跟踪头部卡组占比变化，以及中小众类型是否能稳定进入高顺位。",
    "popular_rows": "<tr data-count=\"37\" data-wr=\"60.6\" data-best=\"0.0313\"><td>碧蓝幻想</td><td><a class=\"type-link\" href=\"decktypes/decktype-99ca9d5f3c13.html?scope=2026%2F12%2F18\">暗gbf</a></td><td style=\"text-align:center\">37</td><td style=\"text-align:center\">40-26 (60.6%)</td><td style=\"text-align:center\">1/32 (0.0313)</td></tr><tr data-count=\"16\" data-wr=\"55.6\" data-best=\"0.0714\"><td>碧蓝幻想</td><td><a class=\"type-link\" href=\"decktypes/decktype-acdd830042ac.html?scope=2026%2F12%2F18\">水gbf</a></td><td style=\"text-align:center\">16</td><td style=\"text-align:center\">15-12 (55.6%)</td><td style=\"text-align:center\">1/14 (0.0714)</td></tr><tr data-count=\"14\" data-wr=\"45.5\" data-best=\"0.0500\"><td>碧蓝幻想</td><td><a class=\"type-link\" href=\"decktypes/decktype-c8c31a762ed2.html?scope=2026%2F12%2F18\">光gbf</a></td><td style=\"text-align:center\">14</td><td style=\"text-align:center\">10-12 (45.5%)</td><td style=\"text-align:center\">1/20 (0.0500)</td></tr><tr data-count=\"14\" data-wr=\"47.6\" data-best=\"0.0938\"><td>龙族</td><td><a class=\"type-link\" href=\"decktypes/decktype-7e3b69cd0c30.html?scope=2026%2F12%2F18\">五妹龙</a></td><td style=\"text-align:center\">14</td><td style=\"text-align:center\">10-11 (47.6%)</td><td style=\"text-align:center\">3/32 (0.0938)</td></tr><tr data-count=\"12\" data-wr=\"41.2\" data-best=\"0.1000\"><td>碧蓝幻想</td><td><a class=\"type-link\" href=\"decktypes/decktype-94d56da6fdf5.html?scope=2026%2F12%2F18\">风gbf</a></td><td style=\"text-align:center\">12</td><td style=\"text-align:center\">7-10 (41.2%)</td><td style=\"text-align:center\">1/10 (0.1000)</td></tr><tr data-count=\"7\" data-wr=\"40.0\" data-best=\"0.0909\"><td>主教</td><td><a class=\"type-link\" href=\"decktypes/decktype-da0c322184a8.html?scope=2026%2F12%2F18\">控教</a></td><td style=\"text-align:center\">7</td><td style=\"text-align:center\">4-6 (40.0%)</td><td style=\"text-align:center\">1/11 (0.0909)</td></tr><tr data-count=\"7\" data-wr=\"50.0\" data-best=\"0.1111\"><td>皇家护卫</td><td><a class=\"type-link\" href=\"decktypes/decktype-593b0d7a6099.html?scope=2026%2F12%2F18\">雷维翁皇</a></td><td style=\"text-align:center\">7</td><td style=\"text-align:center\">5-5 (50.0%)</td><td style=\"text-align:center\">1/9 (0.1111)</td></tr><tr data-count=\"6\" data-wr=\"60.0\" data-best=\"0.0714\"><td>巫师</td><td><a class=\"type-link\" href=\"decktypes/decktype-f04045f27752.html?scope=2026%2F12%2F18\">二妹法</a></td><td style=\"text-align:center\">6</td><td style=\"text-align:center\">6-4 (60.0%)</td><td style=\"text-align:center\">1/14 (0.0714)</td></tr><tr data-count=\"5\" data-wr=\"37.5\" data-best=\"0.1429\"><td>巫师</td><td><a class=\"type-link\" href=\"decktypes/decktype-058fd7f22075.html?scope=2026%2F12%2F18\">八狱法</a></td><td style=\"text-align:center\">5</td><td style=\"text-align:center\">3-5 (37.5%)</td><td style=\"text-align:center\">2/14 (0.1429)</td></tr><tr data-count=\"4\" data-wr=\"33.3\" data-best=\"0.2500\"><td>碧蓝幻想</td><td><a class=\"type-link\" href=\"decktypes/decktype-313c6e6a9522.html?scope=2026%2F12%2F18\">土gbf</a></td><td style=\"text-align:center\">4</td><td style=\"text-align:center\">2-4 (33.3%)</td><td style=\"text-align:center\">2/8 (0.2500)</td></tr><tr data-count=\"3\" data-wr=\"50.0\" data-best=\"0.1250\"><td>龙族</td><td><a class=\"type-link\" href=\"decktypes/decktype-cd6d71f47cfb.html?scope=2026%2F12%2F18\">大哥龙</a></td><td style=\"text-align:center\">3</td><td style=\"text-align:center\">2-2 (50.0%)</td><td style=\"text-align:center\">1/8 (0.1250)</td></tr><tr data-count=\"3\" data-wr=\"25.0\" data-best=\"0.2500\"><td>梦魇</td><td><a class=\"type-link\" href=\"decktypes/decktype-f0af484e4c57.html?scope=2026%2F12%2F18\">哥布林梦</a></td><td style=\"text-align:center\">3</td><td style=\"text-align:center\">1-3 (25.0%)</td><td style=\"text-align:center\">2/8 (0.2500)</td></tr><tr data-count=\"2\" data-wr=\"75.0\" data-best=\"0.0714\"><td>梦魇</td><td><a class=\"type-link\" href=\"decktypes/decktype-71c5492994cc.html?scope=2026%2F12%2F18\">永火梦</a></td><td style=\"text-align:center\">2</td><td style=\"text-align:center\">3-1 (75.0%)</td><td style=\"text-align:center\">1/14 (0.0714)</td></tr><tr data-count=\"2\" data-wr=\"66.7\" data-best=\"0.1000\"><td>精灵</td><td><a class=\"type-link\" href=\"decktypes/decktype-b839e822b2c1.html?scope=2026%2F12%2F18\">透京妖</a></td><td style=\"text-align:center\">2</td><td style=\"text-align:center\">2-1 (66.7%)</td><td style=\"text-align:center\">1/10 (0.1000)</td></tr><tr data-count=\"2\" data-wr=\"33.3\" data-best=\"0.2222\"><td>精灵</td><td><a class=\"type-link\" href=\"decktypes/decktype-44ce1ca73386.html?scope=2026%2F12%2F18\">猎人妖</a></td><td style=\"text-align:center\">2</td><td style=\"text-align:center\">1-2 (33.3%)</td><td style=\"text-align:center\">2/9 (0.2222)</td></tr><tr data-count=\"2\" data-wr=\"0.0\" data-best=\"0.2857\"><td>主教</td><td><a class=\"type-link\" href=\"decktypes/decktype-75396de72bcf.html?scope=2026%2F12%2F18\">守护教</a></td><td style=\"text-align:center\">2</td><td style=\"text-align:center\">0-2 (0.0%)</td><td style=\"text-align:center\">4/14 (0.2857)</td></tr><tr data-count=\"1\" data-wr=\"100.0\" data-best=\"0.0625\"><td>碧蓝幻想</td><td><a class=\"type-link\" href=\"decktypes/decktype-dcd030fb1902.html?scope=2026%2F12%2F18\">暗水gbf</a></td><td style=\"text-align:center\">1</td><td style=\"text-align:center\">2-0 (100.0%)</td><td style=\"text-align:center\">1/16 (0.0625)</td></tr><tr data-count=\"1\" data-wr=\"100.0\" data-best=\"0.0714\"><td>梦魇</td><td><a class=\"type-link\" href=\"decktypes/decktype-bbc8f17f6035.html?scope=2026%2F12%2F18\">nc梦</a></td><td style=\"text-align:center\">1</td><td style=\"text-align:center\">2-0 (100.0%)</td><td style=\"text-align:center\">1/14 (0.0714)</td></tr><tr data-count=\"1\" data-wr=\"0.0\" data-best=\"0.2143\"><td>精灵</td><td><a class=\"type-link\" href=\"decktypes/decktype-c2ac43fe870c.html?scope=2026%2F12%2F18\">兽妖</a></td><td style=\"text-align:center\">1</td><td style=\"text-align:center\">0-1 (0.0%)</td><td style=\"text-align:center\">3/14 (0.2143)</td></tr><tr data-count=\"1\" data-wr=\"50.0\" data-best=\"0.2222\"><td>巫师</td><td><a class=\"type-link\" href=\"decktypes/decktype-b9263fb83a8a.html?scope=2026%2F12%2F18\">学院法</a></td><td style=\"text-align:center\">1</td><td style=\"text-align:center\">1-1 (50.0%)</td><td style=\"text-align:center\">2/9 (0.2222)</td></tr><tr data-count=\"1\" data-wr=\"50.0\" data-best=\"0.2500\"><td>精灵</td><td><a class=\"type-link\" href=\"decktypes/decktype-786184f4fedc.html?scope=2026%2F12%2F18\">哥布林妖</a></td><td style=\"text-align:center\">1</td><td style=\"text-align:center\">1-1 (50.0%)</td><td style=\"text-align:center\">2/8 (0.2500)</td></tr><tr data-count=\"1\" data-wr=\"0.0\" data-best=\"0.2500\"><td>碧蓝幻想</td><td><a class=\"type-link\" href=\"decktypes/decktype-a5b6cb81a5c2.html?scope=2026%2F12%2F18\">火gbf</a></td><td style=\"text-align:center\">1</td><td style=\"text-align:center\">0-1 (0.0%)</td><td style=\"text-align:center\">4/16 (0.2500)</td></tr><tr data-count=\"1\" data-wr=\"0.0\" data-best=\"0.3333\"><td>精灵</td><td><a class=\"type-link\" href=\"decktypes/decktype-217b5e054fbc.html?scope=2026%2F12%2F18\">妖精妖</a></td><td style=\"text-align:center\">1</td><td style=\"text-align:center\">0-1 (0.0%)</td><td style=\"text-align:center\">4/12 (0.3333)</td></tr><tr data-count=\"1\" data-wr=\"0.0\" data-best=\"0.3333\"><td>主教</td><td><a class=\"type-link\" href=\"decktypes/decktype-c068a8ef6610.html?scope=2026%2F12%2F18\">纹章教</a></td><td style=\"text-align:center\">1</td><td style=\"text-align:center\">0-1 (0.0%)</td><td style=\"text-align:center\">3/9 (0.3333)</td></tr><tr data-count=\"1\" data-wr=\"0.0\" data-best=\"0.3750\"><td>主教</td><td><a class=\"type-link\" href=\"decktypes/decktype-6bdb34ded311.html?scope=2026%2F12%2F18\">宇宙教</a></td><td style=\"text-align:center\">1</td><td style=\"text-align:center\">0-1 (0.0%)</td><td style=\"text-align:center\">3/8 (0.3750)</td></tr><tr data-count=\"1\" data-wr=\"0.0\" data-best=\"0.4000\"><td>巫师</td><td><a class=\"type-link\" href=\"decktypes/decktype-7459bf557907.html?scope=2026%2F12%2F18\">超越法</a></td><td style=\"text-align:center\">1</td><td style=\"text-align:center\">0-1 (0.0%)</td><td style=\"text-align:center\">4/10 (0.4000)</td></tr><tr data-count=\"1\" data-wr=\"0.0\" data-best=\"0.4118\"><td>龙族</td><td><a class=\"type-link\" href=\"decktypes/decktype-e966f3ffc9bd.html?scope=2026%2F12%2F18\">小凤龙</a></td><td style=\"text-align:center\">1</td><td style=\"text-align:center\">0-1 (0.0%)</td><td style=\"text-align:center\">7/17 (0.4118)</td></tr><tr data-count=\"1\" data-wr=\"0.0\" data-best=\"0.5000\"><td>龙族</td><td><a class=\"type-link\" href=\"decktypes/decktype-c4187e008e9c.html?scope=2026%2F12%2F18\">武斗龙</a></td><td style=\"text-align:center\">1</td><td style=\"text-align:center\">0-1 (0.0%)</td><td style=\"text-align:center\">4/8 (0.5000)</td></tr>",
    "class_sections": "\n    <div class=\"class-section\" id=\"碧蓝幻想\">\n      <div class=\"class-header\" style=\"border-left:5px solid #3f8fd1\">\n        <h2><span class=\"class-icon\">🐲</span> 碧蓝幻想</h2>\n        <div class=\"class-stats\">\n          <span class=\"stat-pill\">85 套卡组</span>\n          <span class=\"stat-pill top10\">前10%: 35</span>\n          <span class=\"stat-pill percent\">57.4%</span>\n          <span class=\"stat-pill archetypes\">7 种卡组</span>\n          <button class=\"toggle-btn\" type=\"button\" aria-expanded=\"true\">收起</button>\n        </div>\n      </div>\n      <div class=\"class-content\">\n        <div class=\"archetype-summary\"><a class=\"archetype-tag\" href=\"decktypes/decktype-99ca9d5f3c13.html?scope=2026%2F12%2F18\" style=\"border-color:#3f8fd1\"><img src=\"../../assets/cards/thumbs/CP05-SL19.jpg\" alt=\"暗gbf核心卡\" loading=\"lazy\" decoding=\"async\"><span class=\"archetype-tag-body\"><b>暗gbf</b><em>37套 (43.5%)</em><span>点击查看卡组详情</span></span></a><a class=\"archetype-tag\" href=\"decktypes/decktype-acdd830042ac.html?scope=2026%2F12%2F18\" style=\"border-color:#3f8fd1\"><img src=\"../../assets/cards/thumbs/CP05-SL11.jpg\" alt=\"水gbf核心卡\" loading=\"lazy\" decoding=\"async\"><span class=\"archetype-tag-body\"><b>水gbf</b><em>16套 (18.8%)</em><span>点击查看卡组详情</span></span></a><a class=\"archetype-tag\" href=\"decktypes/decktype-c8c31a762ed2.html?scope=2026%2F12%2F18\" style=\"border-color:#3f8fd1\"><img src=\"../../assets/cards/thumbs/CP05-SL01.jpg\" alt=\"光gbf核心卡\" loading=\"lazy\" decoding=\"async\"><span class=\"archetype-tag-body\"><b>光gbf</b><em>14套 (16.5%)</em><span>点击查看卡组详情</span></span></a><a class=\"archetype-tag\" href=\"decktypes/decktype-94d56da6fdf5.html?scope=2026%2F12%2F18\" style=\"border-color:#3f8fd1\"><img src=\"../../assets/cards/thumbs/CP05-SL03.jpg\" alt=\"风gbf核心卡\" loading=\"lazy\" decoding=\"async\"><span class=\"archetype-tag-body\"><b>风gbf</b><em>12套 (14.1%)</em><span>点击查看卡组详情</span></span></a><a class=\"archetype-tag\" href=\"decktypes/decktype-313c6e6a9522.html?scope=2026%2F12%2F18\" style=\"border-color:#3f8fd1\"><img src=\"../../assets/cards/thumbs/CP05-091.jpg\" alt=\"土gbf核心卡\" loading=\"lazy\" decoding=\"async\"><span class=\"archetype-tag-body\"><b>土gbf</b><em>4套 (4.7%)</em><span>点击查看卡组详情</span></span></a><a class=\"archetype-tag\" href=\"decktypes/decktype-dcd030fb1902.html?scope=2026%2F12%2F18\" style=\"border-color:#3f8fd1\"><img src=\"../../assets/cards/thumbs/CP05-SL19.jpg\" alt=\"暗水gbf核心卡\" loading=\"lazy\" decoding=\"async\"><span class=\"archetype-tag-body\"><b>暗水gbf</b><em>1套 (1.2%)</em><span>点击查看卡组详情</span></span></a><a class=\"archetype-tag\" href=\"decktypes/decktype-a5b6cb81a5c2.html?scope=2026%2F12%2F18\" style=\"border-color:#3f8fd1\"><img src=\"../../assets/cards/thumbs/CP05-SL02.jpg\" alt=\"火gbf核心卡\" loading=\"lazy\" decoding=\"async\"><span class=\"archetype-tag-body\"><b>火gbf</b><em>1套 (1.2%)</em><span>点击查看卡组详情</span></span></a></div>\n      </div>\n    </div>\n    <div class=\"class-section is-collapsed\" id=\"龙族\">\n      <div class=\"class-header\" style=\"border-left:5px solid #e67e22\">\n        <h2><span class=\"class-icon\">🐉</span> 龙族</h2>\n        <div class=\"class-stats\">\n          <span class=\"stat-pill\">19 套卡组</span>\n          <span class=\"stat-pill top10\">前10%: 6</span>\n          <span class=\"stat-pill percent\">12.8%</span>\n          <span class=\"stat-pill archetypes\">4 种卡组</span>\n          <button class=\"toggle-btn\" type=\"button\" aria-expanded=\"false\">展开</button>\n        </div>\n      </div>\n      <div class=\"class-content\">\n        <div class=\"archetype-summary\"><a class=\"archetype-tag\" href=\"decktypes/decktype-7e3b69cd0c30.html?scope=2026%2F12%2F18\" style=\"border-color:#e67e22\"><img src=\"../../assets/cards/thumbs/BP15-SL15.jpg\" alt=\"五妹龙核心卡\" loading=\"lazy\" decoding=\"async\"><span class=\"archetype-tag-body\"><b>五妹龙</b><em>14套 (73.7%)</em><span>点击查看卡组详情</span></span></a><a class=\"archetype-tag\" href=\"decktypes/decktype-cd6d71f47cfb.html?scope=2026%2F12%2F18\" style=\"border-color:#e67e22\"><img src=\"../../assets/cards/thumbs/BP16-SL15.jpg\" alt=\"大哥龙核心卡\" loading=\"lazy\" decoding=\"async\"><span class=\"archetype-tag-body\"><b>大哥龙</b><em>3套 (15.8%)</em><span>点击查看卡组详情</span></span></a><a class=\"archetype-tag\" href=\"decktypes/decktype-e966f3ffc9bd.html?scope=2026%2F12%2F18\" style=\"border-color:#e67e22\"><img src=\"../../assets/cards/thumbs/BP16-SL15.jpg\" alt=\"小凤龙核心卡\" loading=\"lazy\" decoding=\"async\"><span class=\"archetype-tag-body\"><b>小凤龙</b><em>1套 (5.3%)</em><span>点击查看卡组详情</span></span></a><a class=\"archetype-tag\" href=\"decktypes/decktype-c4187e008e9c.html?scope=2026%2F12%2F18\" style=\"border-color:#e67e22\"><img src=\"../../assets/cards/thumbs/BP18-058.jpg\" alt=\"武斗龙核心卡\" loading=\"lazy\" decoding=\"async\"><span class=\"archetype-tag-body\"><b>武斗龙</b><em>1套 (5.3%)</em><span>点击查看卡组详情</span></span></a></div>\n      </div>\n    </div>\n    <div class=\"class-section is-collapsed\" id=\"巫师\">\n      <div class=\"class-header\" style=\"border-left:5px solid #9b59b6\">\n        <h2><span class=\"class-icon\">🔮</span> 巫师</h2>\n        <div class=\"class-stats\">\n          <span class=\"stat-pill\">13 套卡组</span>\n          <span class=\"stat-pill top10\">前10%: 4</span>\n          <span class=\"stat-pill percent\">8.8%</span>\n          <span class=\"stat-pill archetypes\">4 种卡组</span>\n          <button class=\"toggle-btn\" type=\"button\" aria-expanded=\"false\">展开</button>\n        </div>\n      </div>\n      <div class=\"class-content\">\n        <div class=\"archetype-summary\"><a class=\"archetype-tag\" href=\"decktypes/decktype-f04045f27752.html?scope=2026%2F12%2F18\" style=\"border-color:#9b59b6\"><img src=\"../../assets/cards/thumbs/BP15-SL11.jpg\" alt=\"二妹法核心卡\" loading=\"lazy\" decoding=\"async\"><span class=\"archetype-tag-body\"><b>二妹法</b><em>6套 (46.2%)</em><span>点击查看卡组详情</span></span></a><a class=\"archetype-tag\" href=\"decktypes/decktype-058fd7f22075.html?scope=2026%2F12%2F18\" style=\"border-color:#9b59b6\"><img src=\"../../assets/cards/thumbs/BP19-SL10.jpg\" alt=\"八狱法核心卡\" loading=\"lazy\" decoding=\"async\"><span class=\"archetype-tag-body\"><b>八狱法</b><em>5套 (38.5%)</em><span>点击查看卡组详情</span></span></a><a class=\"archetype-tag\" href=\"decktypes/decktype-b9263fb83a8a.html?scope=2026%2F12%2F18\" style=\"border-color:#9b59b6\"><img src=\"../../assets/cards/thumbs/BP06-SL08.jpg\" alt=\"学院法核心卡\" loading=\"lazy\" decoding=\"async\"><span class=\"archetype-tag-body\"><b>学院法</b><em>1套 (7.7%)</em><span>点击查看卡组详情</span></span></a><a class=\"archetype-tag\" href=\"decktypes/decktype-7459bf557907.html?scope=2026%2F12%2F18\" style=\"border-color:#9b59b6\"><img src=\"../../assets/cards/thumbs/BP01-057.jpg\" alt=\"超越法核心卡\" loading=\"lazy\" decoding=\"async\"><span class=\"archetype-tag-body\"><b>超越法</b><em>1套 (7.7%)</em><span>点击查看卡组详情</span></span></a></div>\n      </div>\n    </div>\n    <div class=\"class-section is-collapsed\" id=\"皇家护卫\">\n      <div class=\"class-header\" style=\"border-left:5px solid #3498db\">\n        <h2><span class=\"class-icon\">⚔️</span> 皇家护卫</h2>\n        <div class=\"class-stats\">\n          <span class=\"stat-pill\">7 套卡组</span>\n          <span class=\"stat-pill top10\">前10%: 3</span>\n          <span class=\"stat-pill percent\">4.7%</span>\n          <span class=\"stat-pill archetypes\">1 种卡组</span>\n          <button class=\"toggle-btn\" type=\"button\" aria-expanded=\"false\">展开</button>\n        </div>\n      </div>\n      <div class=\"class-content\">\n        <div class=\"archetype-summary\"><a class=\"archetype-tag\" href=\"decktypes/decktype-593b0d7a6099.html?scope=2026%2F12%2F18\" style=\"border-color:#3498db\"><img src=\"../../assets/cards/thumbs/BP21-SL08.jpg\" alt=\"雷维翁皇核心卡\" loading=\"lazy\" decoding=\"async\"><span class=\"archetype-tag-body\"><b>雷维翁皇</b><em>7套 (100.0%)</em><span>点击查看卡组详情</span></span></a></div>\n      </div>\n    </div>\n    <div class=\"class-section is-collapsed\" id=\"主教\">\n      <div class=\"class-header\" style=\"border-left:5px solid #f1c40f\">\n        <h2><span class=\"class-icon\">⛪</span> 主教</h2>\n        <div class=\"class-stats\">\n          <span class=\"stat-pill\">11 套卡组</span>\n          <span class=\"stat-pill top10\">前10%: 2</span>\n          <span class=\"stat-pill percent\">7.4%</span>\n          <span class=\"stat-pill archetypes\">4 种卡组</span>\n          <button class=\"toggle-btn\" type=\"button\" aria-expanded=\"false\">展开</button>\n        </div>\n      </div>\n      <div class=\"class-content\">\n        <div class=\"archetype-summary\"><a class=\"archetype-tag\" href=\"decktypes/decktype-da0c322184a8.html?scope=2026%2F12%2F18\" style=\"border-color:#f1c40f\"><img src=\"../../assets/cards/thumbs/BP15-SL24.jpg\" alt=\"控教核心卡\" loading=\"lazy\" decoding=\"async\"><span class=\"archetype-tag-body\"><b>控教</b><em>7套 (63.6%)</em><span>点击查看卡组详情</span></span></a><a class=\"archetype-tag\" href=\"decktypes/decktype-75396de72bcf.html?scope=2026%2F12%2F18\" style=\"border-color:#f1c40f\"><img src=\"../../assets/cards/thumbs/BP15-SL26.jpg\" alt=\"守护教核心卡\" loading=\"lazy\" decoding=\"async\"><span class=\"archetype-tag-body\"><b>守护教</b><em>2套 (18.2%)</em><span>点击查看卡组详情</span></span></a><a class=\"archetype-tag\" href=\"decktypes/decktype-c068a8ef6610.html?scope=2026%2F12%2F18\" style=\"border-color:#f1c40f\"><img src=\"../../assets/cards/thumbs/BP20-093.jpg\" alt=\"纹章教核心卡\" loading=\"lazy\" decoding=\"async\"><span class=\"archetype-tag-body\"><b>纹章教</b><em>1套 (9.1%)</em><span>点击查看卡组详情</span></span></a><a class=\"archetype-tag\" href=\"decktypes/decktype-6bdb34ded311.html?scope=2026%2F12%2F18\" style=\"border-color:#f1c40f\"><img src=\"../../assets/cards/thumbs/PR-514.jpg\" alt=\"宇宙教核心卡\" loading=\"lazy\" decoding=\"async\"><span class=\"archetype-tag-body\"><b>宇宙教</b><em>1套 (9.1%)</em><span>点击查看卡组详情</span></span></a></div>\n      </div>\n    </div>\n    <div class=\"class-section is-collapsed\" id=\"梦魇\">\n      <div class=\"class-header\" style=\"border-left:5px solid #2c3e50\">\n        <h2><span class=\"class-icon\">💀</span> 梦魇</h2>\n        <div class=\"class-stats\">\n          <span class=\"stat-pill\">6 套卡组</span>\n          <span class=\"stat-pill top10\">前10%: 2</span>\n          <span class=\"stat-pill percent\">4.1%</span>\n          <span class=\"stat-pill archetypes\">3 种卡组</span>\n          <button class=\"toggle-btn\" type=\"button\" aria-expanded=\"false\">展开</button>\n        </div>\n      </div>\n      <div class=\"class-content\">\n        <div class=\"archetype-summary\"><a class=\"archetype-tag\" href=\"decktypes/decktype-f0af484e4c57.html?scope=2026%2F12%2F18\" style=\"border-color:#2c3e50\"><img src=\"../../assets/cards/thumbs/PR-310.jpg\" alt=\"哥布林梦核心卡\" loading=\"lazy\" decoding=\"async\"><span class=\"archetype-tag-body\"><b>哥布林梦</b><em>3套 (50.0%)</em><span>点击查看卡组详情</span></span></a><a class=\"archetype-tag\" href=\"decktypes/decktype-71c5492994cc.html?scope=2026%2F12%2F18\" style=\"border-color:#2c3e50\"><img src=\"../../assets/cards/thumbs/BP14-SL16.jpg\" alt=\"永火梦核心卡\" loading=\"lazy\" decoding=\"async\"><span class=\"archetype-tag-body\"><b>永火梦</b><em>2套 (33.3%)</em><span>点击查看卡组详情</span></span></a><a class=\"archetype-tag\" href=\"decktypes/decktype-bbc8f17f6035.html?scope=2026%2F12%2F18\" style=\"border-color:#2c3e50\"><img src=\"../../assets/cards/thumbs/PR-399.jpg\" alt=\"nc梦核心卡\" loading=\"lazy\" decoding=\"async\"><span class=\"archetype-tag-body\"><b>nc梦</b><em>1套 (16.7%)</em><span>点击查看卡组详情</span></span></a></div>\n      </div>\n    </div>\n    <div class=\"class-section is-collapsed\" id=\"精灵\">\n      <div class=\"class-header\" style=\"border-left:5px solid #27ae60\">\n        <h2><span class=\"class-icon\">🍃</span> 精灵</h2>\n        <div class=\"class-stats\">\n          <span class=\"stat-pill\">7 套卡组</span>\n          <span class=\"stat-pill top10\">前10%: 1</span>\n          <span class=\"stat-pill percent\">4.7%</span>\n          <span class=\"stat-pill archetypes\">5 种卡组</span>\n          <button class=\"toggle-btn\" type=\"button\" aria-expanded=\"false\">展开</button>\n        </div>\n      </div>\n      <div class=\"class-content\">\n        <div class=\"archetype-summary\"><a class=\"archetype-tag\" href=\"decktypes/decktype-b839e822b2c1.html?scope=2026%2F12%2F18\" style=\"border-color:#27ae60\"><img src=\"../../assets/cards/thumbs/BP18-SL01.jpg\" alt=\"透京妖核心卡\" loading=\"lazy\" decoding=\"async\"><span class=\"archetype-tag-body\"><b>透京妖</b><em>2套 (28.6%)</em><span>点击查看卡组详情</span></span></a><a class=\"archetype-tag\" href=\"decktypes/decktype-44ce1ca73386.html?scope=2026%2F12%2F18\" style=\"border-color:#27ae60\"><img src=\"../../assets/cards/thumbs/BP20-SL01.jpg\" alt=\"猎人妖核心卡\" loading=\"lazy\" decoding=\"async\"><span class=\"archetype-tag-body\"><b>猎人妖</b><em>2套 (28.6%)</em><span>点击查看卡组详情</span></span></a><a class=\"archetype-tag\" href=\"decktypes/decktype-c2ac43fe870c.html?scope=2026%2F12%2F18\" style=\"border-color:#27ae60\"><img src=\"../../assets/cards/thumbs/BP21-001.jpg\" alt=\"兽妖核心卡\" loading=\"lazy\" decoding=\"async\"><span class=\"archetype-tag-body\"><b>兽妖</b><em>1套 (14.3%)</em><span>点击查看卡组详情</span></span></a><a class=\"archetype-tag\" href=\"decktypes/decktype-786184f4fedc.html?scope=2026%2F12%2F18\" style=\"border-color:#27ae60\"><img src=\"../../assets/cards/thumbs/PR-310.jpg\" alt=\"哥布林妖核心卡\" loading=\"lazy\" decoding=\"async\"><span class=\"archetype-tag-body\"><b>哥布林妖</b><em>1套 (14.3%)</em><span>点击查看卡组详情</span></span></a><a class=\"archetype-tag\" href=\"decktypes/decktype-217b5e054fbc.html?scope=2026%2F12%2F18\" style=\"border-color:#27ae60\"><img src=\"../../assets/cards/thumbs/BP16-SL01.jpg\" alt=\"妖精妖核心卡\" loading=\"lazy\" decoding=\"async\"><span class=\"archetype-tag-body\"><b>妖精妖</b><em>1套 (14.3%)</em><span>点击查看卡组详情</span></span></a></div>\n      </div>\n    </div>",
    "nav_links": "<a href=\"#碧蓝幻想\">🐲 碧蓝幻想</a><a href=\"#龙族\">🐉 龙族</a><a href=\"#巫师\">🔮 巫师</a><a href=\"#皇家护卫\">⚔️ 皇家护卫</a><a href=\"#主教\">⛪ 主教</a><a href=\"#梦魇\">💀 梦魇</a><a href=\"#精灵\">🍃 精灵</a>"
  },
  "2026/12/11": {
    "key": "2026/12/11",
    "label": "2026/12/11-2026/12/17",
    "event_count": 29,
    "deck_count": 204,
    "top8_count": 204,
    "top1_count": 39,
    "top8_class_distribution": [
      {
        "name": "🐲 碧蓝幻想",
        "value": 128,
        "itemStyle": {
          "color": "#3f8fd1"
        },
        "image": "../../assets/cards/PR-643.jpg"
      },
      {
        "name": "🐉 龙族",
        "value": 25,
        "itemStyle": {
          "color": "#e67e22"
        },
        "image": "../../assets/cards/BP15-SL15.jpg"
      },
      {
        "name": "🔮 巫师",
        "value": 20,
        "itemStyle": {
          "color": "#9b59b6"
        },
        "image": "../../assets/cards/BP19-SL10.jpg"
      },
      {
        "name": "⚔️ 皇家护卫",
        "value": 12,
        "itemStyle": {
          "color": "#3498db"
        },
        "image": "../../assets/cards/BP21-SL08.jpg"
      },
      {
        "name": "💀 梦魇",
        "value": 7,
        "itemStyle": {
          "color": "#2c3e50"
        },
        "image": "../../assets/cards/PR-399.jpg"
      },
      {
        "name": "⛪ 主教",
        "value": 7,
        "itemStyle": {
          "color": "#f1c40f"
        },
        "image": "../../assets/cards/BP15-SL26.jpg"
      },
      {
        "name": "🍃 精灵",
        "value": 4,
        "itemStyle": {
          "color": "#27ae60"
        },
        "image": "../../assets/cards/ECP02-SL04.jpg"
      },
      {
        "name": "💎 公主连结Re:Dive",
        "value": 1,
        "itemStyle": {
          "color": "#e91e63"
        },
        "image": "../../assets/cards/CP04-SP02.jpg"
      }
    ],
    "top1_class_distribution": [
      {
        "name": "🐲 碧蓝幻想",
        "value": 23,
        "itemStyle": {
          "color": "#3f8fd1"
        },
        "image": "../../assets/cards/PR-643.jpg"
      },
      {
        "name": "🔮 巫师",
        "value": 6,
        "itemStyle": {
          "color": "#9b59b6"
        },
        "image": "../../assets/cards/BP19-SL10.jpg"
      },
      {
        "name": "🐉 龙族",
        "value": 5,
        "itemStyle": {
          "color": "#e67e22"
        },
        "image": "../../assets/cards/BP15-SL15.jpg"
      },
      {
        "name": "⛪ 主教",
        "value": 2,
        "itemStyle": {
          "color": "#f1c40f"
        },
        "image": "../../assets/cards/BP15-SL26.jpg"
      },
      {
        "name": "⚔️ 皇家护卫",
        "value": 2,
        "itemStyle": {
          "color": "#3498db"
        },
        "image": "../../assets/cards/BP21-SL08.jpg"
      },
      {
        "name": "💀 梦魇",
        "value": 1,
        "itemStyle": {
          "color": "#2c3e50"
        },
        "image": "../../assets/cards/PR-399.jpg"
      }
    ],
    "type_distribution": [
      {
        "name": "碧蓝幻想｜暗gbf",
        "value": 54,
        "link": "decktypes/decktype-99ca9d5f3c13.html",
        "image": "../../assets/cards/CP05-SL19.jpg"
      },
      {
        "name": "碧蓝幻想｜水gbf",
        "value": 24,
        "link": "decktypes/decktype-acdd830042ac.html",
        "image": "../../assets/cards/CP05-SL11.jpg"
      },
      {
        "name": "碧蓝幻想｜光gbf",
        "value": 23,
        "link": "decktypes/decktype-c8c31a762ed2.html",
        "image": "../../assets/cards/CP05-SL01.jpg"
      },
      {
        "name": "龙族｜五妹龙",
        "value": 23,
        "link": "decktypes/decktype-7e3b69cd0c30.html",
        "image": "../../assets/cards/BP15-SL15.jpg"
      },
      {
        "name": "碧蓝幻想｜风gbf",
        "value": 18,
        "link": "decktypes/decktype-94d56da6fdf5.html",
        "image": "../../assets/cards/CP05-SL03.jpg"
      },
      {
        "name": "皇家护卫｜雷维翁皇",
        "value": 9,
        "link": "decktypes/decktype-593b0d7a6099.html",
        "image": "../../assets/cards/BP21-SL08.jpg"
      },
      {
        "name": "Others",
        "value": 53,
        "itemStyle": {
          "color": "#667085"
        }
      }
    ],
    "top1_type_distribution": [
      {
        "name": "碧蓝幻想｜暗gbf",
        "value": 12,
        "link": "decktypes/decktype-99ca9d5f3c13.html",
        "image": "../../assets/cards/CP05-SL19.jpg"
      },
      {
        "name": "碧蓝幻想｜水gbf",
        "value": 7,
        "link": "decktypes/decktype-acdd830042ac.html",
        "image": "../../assets/cards/CP05-SL11.jpg"
      },
      {
        "name": "龙族｜五妹龙",
        "value": 5,
        "link": "decktypes/decktype-7e3b69cd0c30.html",
        "image": "../../assets/cards/BP15-SL15.jpg"
      },
      {
        "name": "碧蓝幻想｜光gbf",
        "value": 4,
        "link": "decktypes/decktype-c8c31a762ed2.html",
        "image": "../../assets/cards/CP05-SL01.jpg"
      },
      {
        "name": "巫师｜八狱法",
        "value": 2,
        "link": "decktypes/decktype-058fd7f22075.html",
        "image": "../../assets/cards/BP19-SL10.jpg"
      },
      {
        "name": "巫师｜学院法",
        "value": 2,
        "link": "decktypes/decktype-b9263fb83a8a.html",
        "image": "../../assets/cards/BP06-SL08.jpg"
      },
      {
        "name": "皇家护卫｜雷维翁皇",
        "value": 2,
        "link": "decktypes/decktype-593b0d7a6099.html",
        "image": "../../assets/cards/BP21-SL08.jpg"
      },
      {
        "name": "主教｜守护教",
        "value": 2,
        "link": "decktypes/decktype-75396de72bcf.html",
        "image": "../../assets/cards/BP15-SL26.jpg"
      },
      {
        "name": "巫师｜二妹法",
        "value": 2,
        "link": "decktypes/decktype-f04045f27752.html",
        "image": "../../assets/cards/BP15-SL11.jpg"
      },
      {
        "name": "Others",
        "value": 1,
        "itemStyle": {
          "color": "#667085"
        }
      }
    ],
    "type_other_count": 53,
    "type_other_types": 24,
    "top1_type_other_count": 1,
    "top1_type_other_types": 1,
    "top1_type_others_html": "<a class=\"others-chip\" href=\"decktypes/decktype-bbc8f17f6035.html?scope=2026%2F12%2F11\"><b>梦魇｜nc梦</b><span>1套，最好成绩 1/23</span></a>",
    "scope_summary": "本周在周一早上9点完成最后一次数据统计后，2026/12/11-2026/12/17共收录29场有效赛事、204套有排名记录的卡组，其中上位卡组204套、冠军卡组39套。从上位职业分布看，碧蓝幻想128套（62.7%）、龙族25套（12.3%）构成本范围的主要出场面，冠军侧则以碧蓝幻想23套（59.0%）、巫师6套（15.4%）表现最突出。卡组类型方面，碧蓝幻想「暗gbf」54套（26.5%，最好1/47）、碧蓝幻想「水gbf」24套（11.8%，最好1/29）、碧蓝幻想「光gbf」23套（11.3%，最好1/38）位居前列，说明环境核心集中在少数成熟体系。单套成绩最佳的是碧蓝幻想「暗gbf」，由べるて使用，成绩为1/47，成绩系数0.0213。整体来看，前10%成绩卡组共有71套，占全部记录34.8%；后续应继续跟踪头部卡组占比变化，以及中小众类型是否能稳定进入高顺位。",
    "popular_rows": "<tr data-count=\"54\" data-wr=\"55.3\" data-best=\"0.0213\"><td>碧蓝幻想</td><td><a class=\"type-link\" href=\"decktypes/decktype-99ca9d5f3c13.html?scope=2026%2F12%2F11\">暗gbf</a></td><td style=\"text-align:center\">54</td><td style=\"text-align:center\">52-42 (55.3%)</td><td style=\"text-align:center\">1/47 (0.0213)</td></tr><tr data-count=\"24\" data-wr=\"58.5\" data-best=\"0.0345\"><td>碧蓝幻想</td><td><a class=\"type-link\" href=\"decktypes/decktype-acdd830042ac.html?scope=2026%2F12%2F11\">水gbf</a></td><td style=\"text-align:center\">24</td><td style=\"text-align:center\">24-17 (58.5%)</td><td style=\"text-align:center\">1/29 (0.0345)</td></tr><tr data-count=\"23\" data-wr=\"52.5\" data-best=\"0.0263\"><td>碧蓝幻想</td><td><a class=\"type-link\" href=\"decktypes/decktype-c8c31a762ed2.html?scope=2026%2F12%2F11\">光gbf</a></td><td style=\"text-align:center\">23</td><td style=\"text-align:center\">21-19 (52.5%)</td><td style=\"text-align:center\">1/38 (0.0263)</td></tr><tr data-count=\"23\" data-wr=\"53.8\" data-best=\"0.0857\"><td>龙族</td><td><a class=\"type-link\" href=\"decktypes/decktype-7e3b69cd0c30.html?scope=2026%2F12%2F11\">五妹龙</a></td><td style=\"text-align:center\">23</td><td style=\"text-align:center\">21-18 (53.8%)</td><td style=\"text-align:center\">3/35 (0.0857)</td></tr><tr data-count=\"18\" data-wr=\"28.0\" data-best=\"0.1277\"><td>碧蓝幻想</td><td><a class=\"type-link\" href=\"decktypes/decktype-94d56da6fdf5.html?scope=2026%2F12%2F11\">风gbf</a></td><td style=\"text-align:center\">18</td><td style=\"text-align:center\">7-18 (28.0%)</td><td style=\"text-align:center\">6/47 (0.1277)</td></tr><tr data-count=\"9\" data-wr=\"53.3\" data-best=\"0.0833\"><td>皇家护卫</td><td><a class=\"type-link\" href=\"decktypes/decktype-593b0d7a6099.html?scope=2026%2F12%2F11\">雷维翁皇</a></td><td style=\"text-align:center\">9</td><td style=\"text-align:center\">8-7 (53.3%)</td><td style=\"text-align:center\">1/12 (0.0833)</td></tr><tr data-count=\"8\" data-wr=\"45.5\" data-best=\"0.1250\"><td>巫师</td><td><a class=\"type-link\" href=\"decktypes/decktype-f04045f27752.html?scope=2026%2F12%2F11\">二妹法</a></td><td style=\"text-align:center\">8</td><td style=\"text-align:center\">5-6 (45.5%)</td><td style=\"text-align:center\">1/8 (0.1250)</td></tr><tr data-count=\"6\" data-wr=\"55.6\" data-best=\"0.0714\"><td>巫师</td><td><a class=\"type-link\" href=\"decktypes/decktype-b9263fb83a8a.html?scope=2026%2F12%2F11\">学院法</a></td><td style=\"text-align:center\">6</td><td style=\"text-align:center\">5-4 (55.6%)</td><td style=\"text-align:center\">1/14 (0.0714)</td></tr><tr data-count=\"5\" data-wr=\"0.0\" data-best=\"0.1842\"><td>碧蓝幻想</td><td><a class=\"type-link\" href=\"decktypes/decktype-a5b6cb81a5c2.html?scope=2026%2F12%2F11\">火gbf</a></td><td style=\"text-align:center\">5</td><td style=\"text-align:center\">0-5 (0.0%)</td><td style=\"text-align:center\">7/38 (0.1842)</td></tr><tr data-count=\"4\" data-wr=\"66.7\" data-best=\"0.1000\"><td>主教</td><td><a class=\"type-link\" href=\"decktypes/decktype-75396de72bcf.html?scope=2026%2F12%2F11\">守护教</a></td><td style=\"text-align:center\">4</td><td style=\"text-align:center\">4-2 (66.7%)</td><td style=\"text-align:center\">1/10 (0.1000)</td></tr><tr data-count=\"3\" data-wr=\"83.3\" data-best=\"0.0286\"><td>巫师</td><td><a class=\"type-link\" href=\"decktypes/decktype-058fd7f22075.html?scope=2026%2F12%2F11\">八狱法</a></td><td style=\"text-align:center\">3</td><td style=\"text-align:center\">5-1 (83.3%)</td><td style=\"text-align:center\">1/35 (0.0286)</td></tr><tr data-count=\"3\" data-wr=\"25.0\" data-best=\"0.2000\"><td>皇家护卫</td><td><a class=\"type-link\" href=\"decktypes/decktype-bab8fae9b582.html?scope=2026%2F12%2F11\">金币皇</a></td><td style=\"text-align:center\">3</td><td style=\"text-align:center\">1-3 (25.0%)</td><td style=\"text-align:center\">2/10 (0.2000)</td></tr><tr data-count=\"2\" data-wr=\"75.0\" data-best=\"0.0435\"><td>梦魇</td><td><a class=\"type-link\" href=\"decktypes/decktype-bbc8f17f6035.html?scope=2026%2F12%2F11\">nc梦</a></td><td style=\"text-align:center\">2</td><td style=\"text-align:center\">3-1 (75.0%)</td><td style=\"text-align:center\">1/23 (0.0435)</td></tr><tr data-count=\"2\" data-wr=\"50.0\" data-best=\"0.1143\"><td>巫师</td><td><a class=\"type-link\" href=\"decktypes/decktype-7459bf557907.html?scope=2026%2F12%2F11\">超越法</a></td><td style=\"text-align:center\">2</td><td style=\"text-align:center\">2-2 (50.0%)</td><td style=\"text-align:center\">4/35 (0.1143)</td></tr><tr data-count=\"2\" data-wr=\"0.0\" data-best=\"0.1579\"><td>碧蓝幻想</td><td><a class=\"type-link\" href=\"decktypes/decktype-186a790847f6.html?scope=2026%2F12%2F11\">风水gbf</a></td><td style=\"text-align:center\">2</td><td style=\"text-align:center\">0-2 (0.0%)</td><td style=\"text-align:center\">6/38 (0.1579)</td></tr><tr data-count=\"2\" data-wr=\"33.3\" data-best=\"0.1818\"><td>主教</td><td><a class=\"type-link\" href=\"decktypes/decktype-da0c322184a8.html?scope=2026%2F12%2F11\">控教</a></td><td style=\"text-align:center\">2</td><td style=\"text-align:center\">1-2 (33.3%)</td><td style=\"text-align:center\">4/22 (0.1818)</td></tr><tr data-count=\"2\" data-wr=\"0.0\" data-best=\"0.2414\"><td>梦魇</td><td><a class=\"type-link\" href=\"decktypes/decktype-71c5492994cc.html?scope=2026%2F12%2F11\">永火梦</a></td><td style=\"text-align:center\">2</td><td style=\"text-align:center\">0-2 (0.0%)</td><td style=\"text-align:center\">7/29 (0.2414)</td></tr><tr data-count=\"2\" data-wr=\"0.0\" data-best=\"0.3636\"><td>梦魇</td><td><a class=\"type-link\" href=\"decktypes/decktype-f0af484e4c57.html?scope=2026%2F12%2F11\">哥布林梦</a></td><td style=\"text-align:center\">2</td><td style=\"text-align:center\">0-2 (0.0%)</td><td style=\"text-align:center\">4/11 (0.3636)</td></tr><tr data-count=\"1\" data-wr=\"66.7\" data-best=\"0.0571\"><td>碧蓝幻想</td><td><a class=\"type-link\" href=\"decktypes/decktype-313c6e6a9522.html?scope=2026%2F12%2F11\">土gbf</a></td><td style=\"text-align:center\">1</td><td style=\"text-align:center\">2-1 (66.7%)</td><td style=\"text-align:center\">2/35 (0.0571)</td></tr><tr data-count=\"1\" data-wr=\"50.0\" data-best=\"0.1667\"><td>精灵</td><td><a class=\"type-link\" href=\"decktypes/decktype-826de03f0f61.html?scope=2026%2F12%2F11\">连击妖</a></td><td style=\"text-align:center\">1</td><td style=\"text-align:center\">1-1 (50.0%)</td><td style=\"text-align:center\">3/18 (0.1667)</td></tr><tr data-count=\"1\" data-wr=\"50.0\" data-best=\"0.1667\"><td>碧蓝幻想</td><td><a class=\"type-link\" href=\"decktypes/decktype-68652bfd1f96.html?scope=2026%2F12%2F11\">水火gbf</a></td><td style=\"text-align:center\">1</td><td style=\"text-align:center\">1-1 (50.0%)</td><td style=\"text-align:center\">3/18 (0.1667)</td></tr><tr data-count=\"1\" data-wr=\"50.0\" data-best=\"0.2222\"><td>龙族</td><td><a class=\"type-link\" href=\"decktypes/decktype-e966f3ffc9bd.html?scope=2026%2F12%2F11\">小凤龙</a></td><td style=\"text-align:center\">1</td><td style=\"text-align:center\">1-1 (50.0%)</td><td style=\"text-align:center\">4/18 (0.2222)</td></tr><tr data-count=\"1\" data-wr=\"0.0\" data-best=\"0.2500\"><td>巫师</td><td><a class=\"type-link\" href=\"decktypes/decktype-87a84038db1f.html?scope=2026%2F12%2F11\">星星法</a></td><td style=\"text-align:center\">1</td><td style=\"text-align:center\">0-1 (0.0%)</td><td style=\"text-align:center\">3/12 (0.2500)</td></tr><tr data-count=\"1\" data-wr=\"50.0\" data-best=\"0.2500\"><td>精灵</td><td><a class=\"type-link\" href=\"decktypes/decktype-b839e822b2c1.html?scope=2026%2F12%2F11\">透京妖</a></td><td style=\"text-align:center\">1</td><td style=\"text-align:center\">1-1 (50.0%)</td><td style=\"text-align:center\">2/8 (0.2500)</td></tr><tr data-count=\"1\" data-wr=\"0.0\" data-best=\"0.2727\"><td>龙族</td><td><a class=\"type-link\" href=\"decktypes/decktype-cd6d71f47cfb.html?scope=2026%2F12%2F11\">大哥龙</a></td><td style=\"text-align:center\">1</td><td style=\"text-align:center\">0-1 (0.0%)</td><td style=\"text-align:center\">3/11 (0.2727)</td></tr><tr data-count=\"1\" data-wr=\"0.0\" data-best=\"0.2727\"><td>公主连结Re:Dive</td><td><a class=\"type-link\" href=\"decktypes/decktype-deb2d8e95565.html?scope=2026%2F12%2F11\">法术PCR</a></td><td style=\"text-align:center\">1</td><td style=\"text-align:center\">0-1 (0.0%)</td><td style=\"text-align:center\">3/11 (0.2727)</td></tr><tr data-count=\"1\" data-wr=\"0.0\" data-best=\"0.3636\"><td>精灵</td><td><a class=\"type-link\" href=\"decktypes/decktype-786184f4fedc.html?scope=2026%2F12%2F11\">哥布林妖</a></td><td style=\"text-align:center\">1</td><td style=\"text-align:center\">0-1 (0.0%)</td><td style=\"text-align:center\">4/11 (0.3636)</td></tr><tr data-count=\"1\" data-wr=\"0.0\" data-best=\"0.3750\"><td>精灵</td><td><a class=\"type-link\" href=\"decktypes/decktype-4347111b0e67.html?scope=2026%2F12%2F11\">人偶妖</a></td><td style=\"text-align:center\">1</td><td style=\"text-align:center\">0-1 (0.0%)</td><td style=\"text-align:center\">3/8 (0.3750)</td></tr><tr data-count=\"1\" data-wr=\"0.0\" data-best=\"0.4000\"><td>主教</td><td><a class=\"type-link\" href=\"decktypes/decktype-c068a8ef6610.html?scope=2026%2F12%2F11\">纹章教</a></td><td style=\"text-align:center\">1</td><td style=\"text-align:center\">0-1 (0.0%)</td><td style=\"text-align:center\">4/10 (0.4000)</td></tr><tr data-count=\"1\" data-wr=\"0.0\" data-best=\"0.4118\"><td>梦魇</td><td><a class=\"type-link\" href=\"decktypes/decktype-dfb30b7dc558.html?scope=2026%2F12%2F11\">削手梦</a></td><td style=\"text-align:center\">1</td><td style=\"text-align:center\">0-1 (0.0%)</td><td style=\"text-align:center\">7/17 (0.4118)</td></tr>",
    "class_sections": "\n    <div class=\"class-section\" id=\"碧蓝幻想\">\n      <div class=\"class-header\" style=\"border-left:5px solid #3f8fd1\">\n        <h2><span class=\"class-icon\">🐲</span> 碧蓝幻想</h2>\n        <div class=\"class-stats\">\n          <span class=\"stat-pill\">128 套卡组</span>\n          <span class=\"stat-pill top10\">前10%: 47</span>\n          <span class=\"stat-pill percent\">62.7%</span>\n          <span class=\"stat-pill archetypes\">8 种卡组</span>\n          <button class=\"toggle-btn\" type=\"button\" aria-expanded=\"true\">收起</button>\n        </div>\n      </div>\n      <div class=\"class-content\">\n        <div class=\"archetype-summary\"><a class=\"archetype-tag\" href=\"decktypes/decktype-99ca9d5f3c13.html?scope=2026%2F12%2F11\" style=\"border-color:#3f8fd1\"><img src=\"../../assets/cards/thumbs/CP05-SL19.jpg\" alt=\"暗gbf核心卡\" loading=\"lazy\" decoding=\"async\"><span class=\"archetype-tag-body\"><b>暗gbf</b><em>54套 (42.2%)</em><span>点击查看卡组详情</span></span></a><a class=\"archetype-tag\" href=\"decktypes/decktype-acdd830042ac.html?scope=2026%2F12%2F11\" style=\"border-color:#3f8fd1\"><img src=\"../../assets/cards/thumbs/CP05-SL11.jpg\" alt=\"水gbf核心卡\" loading=\"lazy\" decoding=\"async\"><span class=\"archetype-tag-body\"><b>水gbf</b><em>24套 (18.8%)</em><span>点击查看卡组详情</span></span></a><a class=\"archetype-tag\" href=\"decktypes/decktype-c8c31a762ed2.html?scope=2026%2F12%2F11\" style=\"border-color:#3f8fd1\"><img src=\"../../assets/cards/thumbs/CP05-SL01.jpg\" alt=\"光gbf核心卡\" loading=\"lazy\" decoding=\"async\"><span class=\"archetype-tag-body\"><b>光gbf</b><em>23套 (18.0%)</em><span>点击查看卡组详情</span></span></a><a class=\"archetype-tag\" href=\"decktypes/decktype-94d56da6fdf5.html?scope=2026%2F12%2F11\" style=\"border-color:#3f8fd1\"><img src=\"../../assets/cards/thumbs/CP05-SL03.jpg\" alt=\"风gbf核心卡\" loading=\"lazy\" decoding=\"async\"><span class=\"archetype-tag-body\"><b>风gbf</b><em>18套 (14.1%)</em><span>点击查看卡组详情</span></span></a><a class=\"archetype-tag\" href=\"decktypes/decktype-a5b6cb81a5c2.html?scope=2026%2F12%2F11\" style=\"border-color:#3f8fd1\"><img src=\"../../assets/cards/thumbs/CP05-SL02.jpg\" alt=\"火gbf核心卡\" loading=\"lazy\" decoding=\"async\"><span class=\"archetype-tag-body\"><b>火gbf</b><em>5套 (3.9%)</em><span>点击查看卡组详情</span></span></a><a class=\"archetype-tag\" href=\"decktypes/decktype-186a790847f6.html?scope=2026%2F12%2F11\" style=\"border-color:#3f8fd1\"><img src=\"../../assets/cards/thumbs/CP05-SL03.jpg\" alt=\"风水gbf核心卡\" loading=\"lazy\" decoding=\"async\"><span class=\"archetype-tag-body\"><b>风水gbf</b><em>2套 (1.6%)</em><span>点击查看卡组详情</span></span></a><a class=\"archetype-tag\" href=\"decktypes/decktype-313c6e6a9522.html?scope=2026%2F12%2F11\" style=\"border-color:#3f8fd1\"><img src=\"../../assets/cards/thumbs/CP05-091.jpg\" alt=\"土gbf核心卡\" loading=\"lazy\" decoding=\"async\"><span class=\"archetype-tag-body\"><b>土gbf</b><em>1套 (0.8%)</em><span>点击查看卡组详情</span></span></a><a class=\"archetype-tag\" href=\"decktypes/decktype-68652bfd1f96.html?scope=2026%2F12%2F11\" style=\"border-color:#3f8fd1\"><img src=\"../../assets/cards/thumbs/CP05-SL10.jpg\" alt=\"水火gbf核心卡\" loading=\"lazy\" decoding=\"async\"><span class=\"archetype-tag-body\"><b>水火gbf</b><em>1套 (0.8%)</em><span>点击查看卡组详情</span></span></a></div>\n      </div>\n    </div>\n    <div class=\"class-section is-collapsed\" id=\"龙族\">\n      <div class=\"class-header\" style=\"border-left:5px solid #e67e22\">\n        <h2><span class=\"class-icon\">🐉</span> 龙族</h2>\n        <div class=\"class-stats\">\n          <span class=\"stat-pill\">25 套卡组</span>\n          <span class=\"stat-pill top10\">前10%: 10</span>\n          <span class=\"stat-pill percent\">12.3%</span>\n          <span class=\"stat-pill archetypes\">3 种卡组</span>\n          <button class=\"toggle-btn\" type=\"button\" aria-expanded=\"false\">展开</button>\n        </div>\n      </div>\n      <div class=\"class-content\">\n        <div class=\"archetype-summary\"><a class=\"archetype-tag\" href=\"decktypes/decktype-7e3b69cd0c30.html?scope=2026%2F12%2F11\" style=\"border-color:#e67e22\"><img src=\"../../assets/cards/thumbs/BP15-SL15.jpg\" alt=\"五妹龙核心卡\" loading=\"lazy\" decoding=\"async\"><span class=\"archetype-tag-body\"><b>五妹龙</b><em>23套 (92.0%)</em><span>点击查看卡组详情</span></span></a><a class=\"archetype-tag\" href=\"decktypes/decktype-e966f3ffc9bd.html?scope=2026%2F12%2F11\" style=\"border-color:#e67e22\"><img src=\"../../assets/cards/thumbs/BP16-SL15.jpg\" alt=\"小凤龙核心卡\" loading=\"lazy\" decoding=\"async\"><span class=\"archetype-tag-body\"><b>小凤龙</b><em>1套 (4.0%)</em><span>点击查看卡组详情</span></span></a><a class=\"archetype-tag\" href=\"decktypes/decktype-cd6d71f47cfb.html?scope=2026%2F12%2F11\" style=\"border-color:#e67e22\"><img src=\"../../assets/cards/thumbs/BP16-SL15.jpg\" alt=\"大哥龙核心卡\" loading=\"lazy\" decoding=\"async\"><span class=\"archetype-tag-body\"><b>大哥龙</b><em>1套 (4.0%)</em><span>点击查看卡组详情</span></span></a></div>\n      </div>\n    </div>\n    <div class=\"class-section is-collapsed\" id=\"巫师\">\n      <div class=\"class-header\" style=\"border-left:5px solid #9b59b6\">\n        <h2><span class=\"class-icon\">🔮</span> 巫师</h2>\n        <div class=\"class-stats\">\n          <span class=\"stat-pill\">20 套卡组</span>\n          <span class=\"stat-pill top10\">前10%: 9</span>\n          <span class=\"stat-pill percent\">9.8%</span>\n          <span class=\"stat-pill archetypes\">5 种卡组</span>\n          <button class=\"toggle-btn\" type=\"button\" aria-expanded=\"false\">展开</button>\n        </div>\n      </div>\n      <div class=\"class-content\">\n        <div class=\"archetype-summary\"><a class=\"archetype-tag\" href=\"decktypes/decktype-f04045f27752.html?scope=2026%2F12%2F11\" style=\"border-color:#9b59b6\"><img src=\"../../assets/cards/thumbs/BP15-SL11.jpg\" alt=\"二妹法核心卡\" loading=\"lazy\" decoding=\"async\"><span class=\"archetype-tag-body\"><b>二妹法</b><em>8套 (40.0%)</em><span>点击查看卡组详情</span></span></a><a class=\"archetype-tag\" href=\"decktypes/decktype-b9263fb83a8a.html?scope=2026%2F12%2F11\" style=\"border-color:#9b59b6\"><img src=\"../../assets/cards/thumbs/BP06-SL08.jpg\" alt=\"学院法核心卡\" loading=\"lazy\" decoding=\"async\"><span class=\"archetype-tag-body\"><b>学院法</b><em>6套 (30.0%)</em><span>点击查看卡组详情</span></span></a><a class=\"archetype-tag\" href=\"decktypes/decktype-058fd7f22075.html?scope=2026%2F12%2F11\" style=\"border-color:#9b59b6\"><img src=\"../../assets/cards/thumbs/BP19-SL10.jpg\" alt=\"八狱法核心卡\" loading=\"lazy\" decoding=\"async\"><span class=\"archetype-tag-body\"><b>八狱法</b><em>3套 (15.0%)</em><span>点击查看卡组详情</span></span></a><a class=\"archetype-tag\" href=\"decktypes/decktype-7459bf557907.html?scope=2026%2F12%2F11\" style=\"border-color:#9b59b6\"><img src=\"../../assets/cards/thumbs/BP01-057.jpg\" alt=\"超越法核心卡\" loading=\"lazy\" decoding=\"async\"><span class=\"archetype-tag-body\"><b>超越法</b><em>2套 (10.0%)</em><span>点击查看卡组详情</span></span></a><a class=\"archetype-tag\" href=\"decktypes/decktype-87a84038db1f.html?scope=2026%2F12%2F11\" style=\"border-color:#9b59b6\"><img src=\"../../assets/cards/thumbs/BP11-035.jpg\" alt=\"星星法核心卡\" loading=\"lazy\" decoding=\"async\"><span class=\"archetype-tag-body\"><b>星星法</b><em>1套 (5.0%)</em><span>点击查看卡组详情</span></span></a></div>\n      </div>\n    </div>\n    <div class=\"class-section is-collapsed\" id=\"皇家护卫\">\n      <div class=\"class-header\" style=\"border-left:5px solid #3498db\">\n        <h2><span class=\"class-icon\">⚔️</span> 皇家护卫</h2>\n        <div class=\"class-stats\">\n          <span class=\"stat-pill\">12 套卡组</span>\n          <span class=\"stat-pill top10\">前10%: 2</span>\n          <span class=\"stat-pill percent\">5.9%</span>\n          <span class=\"stat-pill archetypes\">2 种卡组</span>\n          <button class=\"toggle-btn\" type=\"button\" aria-expanded=\"false\">展开</button>\n        </div>\n      </div>\n      <div class=\"class-content\">\n        <div class=\"archetype-summary\"><a class=\"archetype-tag\" href=\"decktypes/decktype-593b0d7a6099.html?scope=2026%2F12%2F11\" style=\"border-color:#3498db\"><img src=\"../../assets/cards/thumbs/BP21-SL08.jpg\" alt=\"雷维翁皇核心卡\" loading=\"lazy\" decoding=\"async\"><span class=\"archetype-tag-body\"><b>雷维翁皇</b><em>9套 (75.0%)</em><span>点击查看卡组详情</span></span></a><a class=\"archetype-tag\" href=\"decktypes/decktype-bab8fae9b582.html?scope=2026%2F12%2F11\" style=\"border-color:#3498db\"><img src=\"../../assets/cards/thumbs/BP14-022.jpg\" alt=\"金币皇核心卡\" loading=\"lazy\" decoding=\"async\"><span class=\"archetype-tag-body\"><b>金币皇</b><em>3套 (25.0%)</em><span>点击查看卡组详情</span></span></a></div>\n      </div>\n    </div>\n    <div class=\"class-section is-collapsed\" id=\"主教\">\n      <div class=\"class-header\" style=\"border-left:5px solid #f1c40f\">\n        <h2><span class=\"class-icon\">⛪</span> 主教</h2>\n        <div class=\"class-stats\">\n          <span class=\"stat-pill\">7 套卡组</span>\n          <span class=\"stat-pill top10\">前10%: 2</span>\n          <span class=\"stat-pill percent\">3.4%</span>\n          <span class=\"stat-pill archetypes\">3 种卡组</span>\n          <button class=\"toggle-btn\" type=\"button\" aria-expanded=\"false\">展开</button>\n        </div>\n      </div>\n      <div class=\"class-content\">\n        <div class=\"archetype-summary\"><a class=\"archetype-tag\" href=\"decktypes/decktype-75396de72bcf.html?scope=2026%2F12%2F11\" style=\"border-color:#f1c40f\"><img src=\"../../assets/cards/thumbs/BP15-SL26.jpg\" alt=\"守护教核心卡\" loading=\"lazy\" decoding=\"async\"><span class=\"archetype-tag-body\"><b>守护教</b><em>4套 (57.1%)</em><span>点击查看卡组详情</span></span></a><a class=\"archetype-tag\" href=\"decktypes/decktype-da0c322184a8.html?scope=2026%2F12%2F11\" style=\"border-color:#f1c40f\"><img src=\"../../assets/cards/thumbs/BP15-SL24.jpg\" alt=\"控教核心卡\" loading=\"lazy\" decoding=\"async\"><span class=\"archetype-tag-body\"><b>控教</b><em>2套 (28.6%)</em><span>点击查看卡组详情</span></span></a><a class=\"archetype-tag\" href=\"decktypes/decktype-c068a8ef6610.html?scope=2026%2F12%2F11\" style=\"border-color:#f1c40f\"><img src=\"../../assets/cards/thumbs/BP20-093.jpg\" alt=\"纹章教核心卡\" loading=\"lazy\" decoding=\"async\"><span class=\"archetype-tag-body\"><b>纹章教</b><em>1套 (14.3%)</em><span>点击查看卡组详情</span></span></a></div>\n      </div>\n    </div>\n    <div class=\"class-section is-collapsed\" id=\"梦魇\">\n      <div class=\"class-header\" style=\"border-left:5px solid #2c3e50\">\n        <h2><span class=\"class-icon\">💀</span> 梦魇</h2>\n        <div class=\"class-stats\">\n          <span class=\"stat-pill\">7 套卡组</span>\n          <span class=\"stat-pill top10\">前10%: 1</span>\n          <span class=\"stat-pill percent\">3.4%</span>\n          <span class=\"stat-pill archetypes\">4 种卡组</span>\n          <button class=\"toggle-btn\" type=\"button\" aria-expanded=\"false\">展开</button>\n        </div>\n      </div>\n      <div class=\"class-content\">\n        <div class=\"archetype-summary\"><a class=\"archetype-tag\" href=\"decktypes/decktype-bbc8f17f6035.html?scope=2026%2F12%2F11\" style=\"border-color:#2c3e50\"><img src=\"../../assets/cards/thumbs/PR-399.jpg\" alt=\"nc梦核心卡\" loading=\"lazy\" decoding=\"async\"><span class=\"archetype-tag-body\"><b>nc梦</b><em>2套 (28.6%)</em><span>点击查看卡组详情</span></span></a><a class=\"archetype-tag\" href=\"decktypes/decktype-71c5492994cc.html?scope=2026%2F12%2F11\" style=\"border-color:#2c3e50\"><img src=\"../../assets/cards/thumbs/BP14-SL16.jpg\" alt=\"永火梦核心卡\" loading=\"lazy\" decoding=\"async\"><span class=\"archetype-tag-body\"><b>永火梦</b><em>2套 (28.6%)</em><span>点击查看卡组详情</span></span></a><a class=\"archetype-tag\" href=\"decktypes/decktype-f0af484e4c57.html?scope=2026%2F12%2F11\" style=\"border-color:#2c3e50\"><img src=\"../../assets/cards/thumbs/PR-310.jpg\" alt=\"哥布林梦核心卡\" loading=\"lazy\" decoding=\"async\"><span class=\"archetype-tag-body\"><b>哥布林梦</b><em>2套 (28.6%)</em><span>点击查看卡组详情</span></span></a><a class=\"archetype-tag\" href=\"decktypes/decktype-dfb30b7dc558.html?scope=2026%2F12%2F11\" style=\"border-color:#2c3e50\"><img src=\"../../assets/cards/thumbs/BP05-SL14.jpg\" alt=\"削手梦核心卡\" loading=\"lazy\" decoding=\"async\"><span class=\"archetype-tag-body\"><b>削手梦</b><em>1套 (14.3%)</em><span>点击查看卡组详情</span></span></a></div>\n      </div>\n    </div>\n    <div class=\"class-section is-collapsed\" id=\"精灵\">\n      <div class=\"class-header\" style=\"border-left:5px solid #27ae60\">\n        <h2><span class=\"class-icon\">🍃</span> 精灵</h2>\n        <div class=\"class-stats\">\n          <span class=\"stat-pill\">4 套卡组</span>\n          <span class=\"stat-pill top10\">前10%: 0</span>\n          <span class=\"stat-pill percent\">2.0%</span>\n          <span class=\"stat-pill archetypes\">4 种卡组</span>\n          <button class=\"toggle-btn\" type=\"button\" aria-expanded=\"false\">展开</button>\n        </div>\n      </div>\n      <div class=\"class-content\">\n        <div class=\"archetype-summary\"><a class=\"archetype-tag\" href=\"decktypes/decktype-826de03f0f61.html?scope=2026%2F12%2F11\" style=\"border-color:#27ae60\"><img src=\"../../assets/cards/thumbs/ECP02-SL04.jpg\" alt=\"连击妖核心卡\" loading=\"lazy\" decoding=\"async\"><span class=\"archetype-tag-body\"><b>连击妖</b><em>1套 (25.0%)</em><span>点击查看卡组详情</span></span></a><a class=\"archetype-tag\" href=\"decktypes/decktype-b839e822b2c1.html?scope=2026%2F12%2F11\" style=\"border-color:#27ae60\"><img src=\"../../assets/cards/thumbs/BP18-SL01.jpg\" alt=\"透京妖核心卡\" loading=\"lazy\" decoding=\"async\"><span class=\"archetype-tag-body\"><b>透京妖</b><em>1套 (25.0%)</em><span>点击查看卡组详情</span></span></a><a class=\"archetype-tag\" href=\"decktypes/decktype-786184f4fedc.html?scope=2026%2F12%2F11\" style=\"border-color:#27ae60\"><img src=\"../../assets/cards/thumbs/PR-310.jpg\" alt=\"哥布林妖核心卡\" loading=\"lazy\" decoding=\"async\"><span class=\"archetype-tag-body\"><b>哥布林妖</b><em>1套 (25.0%)</em><span>点击查看卡组详情</span></span></a><a class=\"archetype-tag\" href=\"decktypes/decktype-4347111b0e67.html?scope=2026%2F12%2F11\" style=\"border-color:#27ae60\"><img src=\"../../assets/cards/thumbs/BP19-008.jpg\" alt=\"人偶妖核心卡\" loading=\"lazy\" decoding=\"async\"><span class=\"archetype-tag-body\"><b>人偶妖</b><em>1套 (25.0%)</em><span>点击查看卡组详情</span></span></a></div>\n      </div>\n    </div>\n    <div class=\"class-section is-collapsed\" id=\"公主连结ReDive\">\n      <div class=\"class-header\" style=\"border-left:5px solid #e91e63\">\n        <h2><span class=\"class-icon\">💎</span> 公主连结Re:Dive</h2>\n        <div class=\"class-stats\">\n          <span class=\"stat-pill\">1 套卡组</span>\n          <span class=\"stat-pill top10\">前10%: 0</span>\n          <span class=\"stat-pill percent\">0.5%</span>\n          <span class=\"stat-pill archetypes\">1 种卡组</span>\n          <button class=\"toggle-btn\" type=\"button\" aria-expanded=\"false\">展开</button>\n        </div>\n      </div>\n      <div class=\"class-content\">\n        <div class=\"archetype-summary\"><a class=\"archetype-tag\" href=\"decktypes/decktype-deb2d8e95565.html?scope=2026%2F12%2F11\" style=\"border-color:#e91e63\"><img src=\"../../assets/cards/thumbs/CP04-SP02.jpg\" alt=\"法术PCR核心卡\" loading=\"lazy\" decoding=\"async\"><span class=\"archetype-tag-body\"><b>法术PCR</b><em>1套 (100.0%)</em><span>点击查看卡组详情</span></span></a></div>\n      </div>\n    </div>",
    "nav_links": "<a href=\"#碧蓝幻想\">🐲 碧蓝幻想</a><a href=\"#龙族\">🐉 龙族</a><a href=\"#巫师\">🔮 巫师</a><a href=\"#皇家护卫\">⚔️ 皇家护卫</a><a href=\"#主教\">⛪ 主教</a><a href=\"#梦魇\">💀 梦魇</a><a href=\"#精灵\">🍃 精灵</a><a href=\"#公主连结ReDive\">💎 公主连结Re:Dive</a>"
  },
  "2026/12/04": {
    "key": "2026/12/04",
    "label": "2026/12/04-2026/12/10",
    "event_count": 26,
    "deck_count": 152,
    "top8_count": 152,
    "top1_count": 26,
    "top8_class_distribution": [
      {
        "name": "🐲 碧蓝幻想",
        "value": 108,
        "itemStyle": {
          "color": "#3f8fd1"
        },
        "image": "../../assets/cards/PR-643.jpg"
      },
      {
        "name": "🔮 巫师",
        "value": 14,
        "itemStyle": {
          "color": "#9b59b6"
        },
        "image": "../../assets/cards/BP06-SL08.jpg"
      },
      {
        "name": "⛪ 主教",
        "value": 7,
        "itemStyle": {
          "color": "#f1c40f"
        },
        "image": "../../assets/cards/BP15-SL26.jpg"
      },
      {
        "name": "🐉 龙族",
        "value": 7,
        "itemStyle": {
          "color": "#e67e22"
        },
        "image": "../../assets/cards/BP15-SL15.jpg"
      },
      {
        "name": "⚔️ 皇家护卫",
        "value": 6,
        "itemStyle": {
          "color": "#3498db"
        },
        "image": "../../assets/cards/BP21-SL08.jpg"
      },
      {
        "name": "💀 梦魇",
        "value": 6,
        "itemStyle": {
          "color": "#2c3e50"
        },
        "image": "../../assets/cards/BP14-SL16.jpg"
      },
      {
        "name": "🍃 精灵",
        "value": 2,
        "itemStyle": {
          "color": "#27ae60"
        },
        "image": "../../assets/cards/BP20-SL01.jpg"
      },
      {
        "name": "💎 公主连结Re:Dive",
        "value": 1,
        "itemStyle": {
          "color": "#e91e63"
        },
        "image": "../../assets/cards/CP04-SP02.jpg"
      },
      {
        "name": "🏇 赛马娘",
        "value": 1,
        "itemStyle": {
          "color": "#8bd450"
        },
        "image": "../../assets/cards/ECP01-005.jpg"
      }
    ],
    "top1_class_distribution": [
      {
        "name": "🐲 碧蓝幻想",
        "value": 19,
        "itemStyle": {
          "color": "#3f8fd1"
        },
        "image": "../../assets/cards/PR-643.jpg"
      },
      {
        "name": "🔮 巫师",
        "value": 2,
        "itemStyle": {
          "color": "#9b59b6"
        },
        "image": "../../assets/cards/BP06-SL08.jpg"
      },
      {
        "name": "🐉 龙族",
        "value": 2,
        "itemStyle": {
          "color": "#e67e22"
        },
        "image": "../../assets/cards/BP15-SL15.jpg"
      },
      {
        "name": "🍃 精灵",
        "value": 1,
        "itemStyle": {
          "color": "#27ae60"
        },
        "image": "../../assets/cards/BP20-SL01.jpg"
      },
      {
        "name": "⛪ 主教",
        "value": 1,
        "itemStyle": {
          "color": "#f1c40f"
        },
        "image": "../../assets/cards/BP15-SL26.jpg"
      },
      {
        "name": "⚔️ 皇家护卫",
        "value": 1,
        "itemStyle": {
          "color": "#3498db"
        },
        "image": "../../assets/cards/BP21-SL08.jpg"
      }
    ],
    "type_distribution": [
      {
        "name": "碧蓝幻想｜暗gbf",
        "value": 42,
        "link": "decktypes/decktype-99ca9d5f3c13.html",
        "image": "../../assets/cards/CP05-SL19.jpg"
      },
      {
        "name": "碧蓝幻想｜水gbf",
        "value": 19,
        "link": "decktypes/decktype-acdd830042ac.html",
        "image": "../../assets/cards/CP05-SL11.jpg"
      },
      {
        "name": "碧蓝幻想｜光gbf",
        "value": 16,
        "link": "decktypes/decktype-c8c31a762ed2.html",
        "image": "../../assets/cards/CP05-SL01.jpg"
      },
      {
        "name": "碧蓝幻想｜风gbf",
        "value": 15,
        "link": "decktypes/decktype-94d56da6fdf5.html",
        "image": "../../assets/cards/CP05-SL03.jpg"
      },
      {
        "name": "巫师｜二妹法",
        "value": 11,
        "link": "decktypes/decktype-f04045f27752.html",
        "image": "../../assets/cards/BP15-SL11.jpg"
      },
      {
        "name": "碧蓝幻想｜风水gbf",
        "value": 8,
        "link": "decktypes/decktype-186a790847f6.html",
        "image": "../../assets/cards/CP05-SL03.jpg"
      },
      {
        "name": "Others",
        "value": 41,
        "itemStyle": {
          "color": "#667085"
        }
      }
    ],
    "top1_type_distribution": [
      {
        "name": "碧蓝幻想｜暗gbf",
        "value": 9,
        "link": "decktypes/decktype-99ca9d5f3c13.html",
        "image": "../../assets/cards/CP05-SL19.jpg"
      },
      {
        "name": "碧蓝幻想｜光gbf",
        "value": 4,
        "link": "decktypes/decktype-c8c31a762ed2.html",
        "image": "../../assets/cards/CP05-SL01.jpg"
      },
      {
        "name": "碧蓝幻想｜风gbf",
        "value": 2,
        "link": "decktypes/decktype-94d56da6fdf5.html",
        "image": "../../assets/cards/CP05-SL03.jpg"
      },
      {
        "name": "龙族｜五妹龙",
        "value": 2,
        "link": "decktypes/decktype-7e3b69cd0c30.html",
        "image": "../../assets/cards/BP15-SL15.jpg"
      },
      {
        "name": "Others",
        "value": 9,
        "itemStyle": {
          "color": "#667085"
        }
      }
    ],
    "type_other_count": 41,
    "type_other_types": 17,
    "top1_type_other_count": 9,
    "top1_type_other_types": 9,
    "top1_type_others_html": "<a class=\"others-chip\" href=\"decktypes/decktype-186a790847f6.html?scope=2026%2F12%2F04\"><b>碧蓝幻想｜风水gbf</b><span>1套，最好成绩 1/23</span></a><a class=\"others-chip\" href=\"decktypes/decktype-acdd830042ac.html?scope=2026%2F12%2F04\"><b>碧蓝幻想｜水gbf</b><span>1套，最好成绩 1/19</span></a><a class=\"others-chip\" href=\"decktypes/decktype-b9263fb83a8a.html?scope=2026%2F12%2F04\"><b>巫师｜学院法</b><span>1套，最好成绩 1/18</span></a><a class=\"others-chip\" href=\"decktypes/decktype-313c6e6a9522.html?scope=2026%2F12%2F04\"><b>碧蓝幻想｜土gbf</b><span>1套，最好成绩 1/18</span></a><a class=\"others-chip\" href=\"decktypes/decktype-1f231c2e06c0.html?scope=2026%2F12%2F04\"><b>碧蓝幻想｜暗风gbf</b><span>1套，最好成绩 1/17</span></a><a class=\"others-chip\" href=\"decktypes/decktype-f04045f27752.html?scope=2026%2F12%2F04\"><b>巫师｜二妹法</b><span>1套，最好成绩 1/14</span></a><a class=\"others-chip\" href=\"decktypes/decktype-44ce1ca73386.html?scope=2026%2F12%2F04\"><b>精灵｜猎人妖</b><span>1套，最好成绩 1/8</span></a><a class=\"others-chip\" href=\"decktypes/decktype-75396de72bcf.html?scope=2026%2F12%2F04\"><b>主教｜守护教</b><span>1套，最好成绩 1/8</span></a><a class=\"others-chip\" href=\"decktypes/decktype-593b0d7a6099.html?scope=2026%2F12%2F04\"><b>皇家护卫｜雷维翁皇</b><span>1套，最好成绩 1/8</span></a>",
    "scope_summary": "本周在周一早上9点完成最后一次数据统计后，2026/12/04-2026/12/10共收录26场有效赛事、152套有排名记录的卡组，其中上位卡组152套、冠军卡组26套。从上位职业分布看，碧蓝幻想108套（71.1%）、巫师14套（9.2%）构成本范围的主要出场面，冠军侧则以碧蓝幻想19套（73.1%）、龙族2套（7.7%）表现最突出。卡组类型方面，碧蓝幻想「暗gbf」42套（27.6%，最好1/29）、碧蓝幻想「水gbf」19套（12.5%，最好1/19）、碧蓝幻想「光gbf」16套（10.5%，最好1/37）位居前列，说明环境核心集中在少数成熟体系。单套成绩最佳的是碧蓝幻想「光gbf」，由ハセガワ使用，成绩为1/37，成绩系数0.0270。整体来看，前10%成绩卡组共有54套，占全部记录35.5%；后续应继续跟踪头部卡组占比变化，以及中小众类型是否能稳定进入高顺位。",
    "popular_rows": "<tr data-count=\"42\" data-wr=\"50.7\" data-best=\"0.0345\"><td>碧蓝幻想</td><td><a class=\"type-link\" href=\"decktypes/decktype-99ca9d5f3c13.html?scope=2026%2F12%2F04\">暗gbf</a></td><td style=\"text-align:center\">42</td><td style=\"text-align:center\">34-33 (50.7%)</td><td style=\"text-align:center\">1/29 (0.0345)</td></tr><tr data-count=\"19\" data-wr=\"35.7\" data-best=\"0.0526\"><td>碧蓝幻想</td><td><a class=\"type-link\" href=\"decktypes/decktype-acdd830042ac.html?scope=2026%2F12%2F04\">水gbf</a></td><td style=\"text-align:center\">19</td><td style=\"text-align:center\">10-18 (35.7%)</td><td style=\"text-align:center\">1/19 (0.0526)</td></tr><tr data-count=\"16\" data-wr=\"63.6\" data-best=\"0.0270\"><td>碧蓝幻想</td><td><a class=\"type-link\" href=\"decktypes/decktype-c8c31a762ed2.html?scope=2026%2F12%2F04\">光gbf</a></td><td style=\"text-align:center\">16</td><td style=\"text-align:center\">21-12 (63.6%)</td><td style=\"text-align:center\">1/37 (0.0270)</td></tr><tr data-count=\"15\" data-wr=\"45.8\" data-best=\"0.0400\"><td>碧蓝幻想</td><td><a class=\"type-link\" href=\"decktypes/decktype-94d56da6fdf5.html?scope=2026%2F12%2F04\">风gbf</a></td><td style=\"text-align:center\">15</td><td style=\"text-align:center\">11-13 (45.8%)</td><td style=\"text-align:center\">1/25 (0.0400)</td></tr><tr data-count=\"11\" data-wr=\"33.3\" data-best=\"0.0714\"><td>巫师</td><td><a class=\"type-link\" href=\"decktypes/decktype-f04045f27752.html?scope=2026%2F12%2F04\">二妹法</a></td><td style=\"text-align:center\">11</td><td style=\"text-align:center\">5-10 (33.3%)</td><td style=\"text-align:center\">1/14 (0.0714)</td></tr><tr data-count=\"8\" data-wr=\"46.2\" data-best=\"0.0435\"><td>碧蓝幻想</td><td><a class=\"type-link\" href=\"decktypes/decktype-186a790847f6.html?scope=2026%2F12%2F04\">风水gbf</a></td><td style=\"text-align:center\">8</td><td style=\"text-align:center\">6-7 (46.2%)</td><td style=\"text-align:center\">1/23 (0.0435)</td></tr><tr data-count=\"6\" data-wr=\"66.7\" data-best=\"0.0556\"><td>龙族</td><td><a class=\"type-link\" href=\"decktypes/decktype-7e3b69cd0c30.html?scope=2026%2F12%2F04\">五妹龙</a></td><td style=\"text-align:center\">6</td><td style=\"text-align:center\">8-4 (66.7%)</td><td style=\"text-align:center\">1/18 (0.0556)</td></tr><tr data-count=\"5\" data-wr=\"55.6\" data-best=\"0.1111\"><td>皇家护卫</td><td><a class=\"type-link\" href=\"decktypes/decktype-593b0d7a6099.html?scope=2026%2F12%2F04\">雷维翁皇</a></td><td style=\"text-align:center\">5</td><td style=\"text-align:center\">5-4 (55.6%)</td><td style=\"text-align:center\">2/18 (0.1111)</td></tr><tr data-count=\"4\" data-wr=\"57.1\" data-best=\"0.0811\"><td>主教</td><td><a class=\"type-link\" href=\"decktypes/decktype-75396de72bcf.html?scope=2026%2F12%2F04\">守护教</a></td><td style=\"text-align:center\">4</td><td style=\"text-align:center\">4-3 (57.1%)</td><td style=\"text-align:center\">3/37 (0.0811)</td></tr><tr data-count=\"4\" data-wr=\"33.3\" data-best=\"0.1111\"><td>梦魇</td><td><a class=\"type-link\" href=\"decktypes/decktype-71c5492994cc.html?scope=2026%2F12%2F04\">永火梦</a></td><td style=\"text-align:center\">4</td><td style=\"text-align:center\">2-4 (33.3%)</td><td style=\"text-align:center\">3/27 (0.1111)</td></tr><tr data-count=\"3\" data-wr=\"75.0\" data-best=\"0.0556\"><td>巫师</td><td><a class=\"type-link\" href=\"decktypes/decktype-b9263fb83a8a.html?scope=2026%2F12%2F04\">学院法</a></td><td style=\"text-align:center\">3</td><td style=\"text-align:center\">6-2 (75.0%)</td><td style=\"text-align:center\">1/18 (0.0556)</td></tr><tr data-count=\"3\" data-wr=\"57.1\" data-best=\"0.1053\"><td>主教</td><td><a class=\"type-link\" href=\"decktypes/decktype-da0c322184a8.html?scope=2026%2F12%2F04\">控教</a></td><td style=\"text-align:center\">3</td><td style=\"text-align:center\">4-3 (57.1%)</td><td style=\"text-align:center\">2/19 (0.1053)</td></tr><tr data-count=\"3\" data-wr=\"25.0\" data-best=\"0.1481\"><td>碧蓝幻想</td><td><a class=\"type-link\" href=\"decktypes/decktype-a5b6cb81a5c2.html?scope=2026%2F12%2F04\">火gbf</a></td><td style=\"text-align:center\">3</td><td style=\"text-align:center\">1-3 (25.0%)</td><td style=\"text-align:center\">4/27 (0.1481)</td></tr><tr data-count=\"2\" data-wr=\"75.0\" data-best=\"0.0588\"><td>碧蓝幻想</td><td><a class=\"type-link\" href=\"decktypes/decktype-1f231c2e06c0.html?scope=2026%2F12%2F04\">暗风gbf</a></td><td style=\"text-align:center\">2</td><td style=\"text-align:center\">3-1 (75.0%)</td><td style=\"text-align:center\">1/17 (0.0588)</td></tr><tr data-count=\"2\" data-wr=\"66.7\" data-best=\"0.1250\"><td>精灵</td><td><a class=\"type-link\" href=\"decktypes/decktype-44ce1ca73386.html?scope=2026%2F12%2F04\">猎人妖</a></td><td style=\"text-align:center\">2</td><td style=\"text-align:center\">2-1 (66.7%)</td><td style=\"text-align:center\">1/8 (0.1250)</td></tr><tr data-count=\"2\" data-wr=\"0.0\" data-best=\"0.4444\"><td>碧蓝幻想</td><td><a class=\"type-link\" href=\"decktypes/decktype-68652bfd1f96.html?scope=2026%2F12%2F04\">水火gbf</a></td><td style=\"text-align:center\">2</td><td style=\"text-align:center\">0-2 (0.0%)</td><td style=\"text-align:center\">8/18 (0.4444)</td></tr><tr data-count=\"1\" data-wr=\"100.0\" data-best=\"0.0556\"><td>碧蓝幻想</td><td><a class=\"type-link\" href=\"decktypes/decktype-313c6e6a9522.html?scope=2026%2F12%2F04\">土gbf</a></td><td style=\"text-align:center\">1</td><td style=\"text-align:center\">3-0 (100.0%)</td><td style=\"text-align:center\">1/18 (0.0556)</td></tr><tr data-count=\"1\" data-wr=\"0.0\" data-best=\"0.2174\"><td>皇家护卫</td><td><a class=\"type-link\" href=\"decktypes/decktype-bab8fae9b582.html?scope=2026%2F12%2F04\">金币皇</a></td><td style=\"text-align:center\">1</td><td style=\"text-align:center\">0-1 (0.0%)</td><td style=\"text-align:center\">5/23 (0.2174)</td></tr><tr data-count=\"1\" data-wr=\"50.0\" data-best=\"0.2500\"><td>公主连结Re:Dive</td><td><a class=\"type-link\" href=\"decktypes/decktype-deb2d8e95565.html?scope=2026%2F12%2F04\">法术PCR</a></td><td style=\"text-align:center\">1</td><td style=\"text-align:center\">1-1 (50.0%)</td><td style=\"text-align:center\">2/8 (0.2500)</td></tr><tr data-count=\"1\" data-wr=\"0.0\" data-best=\"0.2727\"><td>赛马娘</td><td><a class=\"type-link\" href=\"decktypes/decktype-5a0677b37803.html?scope=2026%2F12%2F04\">横马</a></td><td style=\"text-align:center\">1</td><td style=\"text-align:center\">0-1 (0.0%)</td><td style=\"text-align:center\">3/11 (0.2727)</td></tr><tr data-count=\"1\" data-wr=\"0.0\" data-best=\"0.2800\"><td>梦魇</td><td><a class=\"type-link\" href=\"decktypes/decktype-7a481475a6b5.html?scope=2026%2F12%2F04\">八狱梦</a></td><td style=\"text-align:center\">1</td><td style=\"text-align:center\">0-1 (0.0%)</td><td style=\"text-align:center\">7/25 (0.2800)</td></tr><tr data-count=\"1\" data-wr=\"0.0\" data-best=\"0.3043\"><td>龙族</td><td><a class=\"type-link\" href=\"decktypes/decktype-cd6d71f47cfb.html?scope=2026%2F12%2F04\">大哥龙</a></td><td style=\"text-align:center\">1</td><td style=\"text-align:center\">0-1 (0.0%)</td><td style=\"text-align:center\">7/23 (0.3043)</td></tr><tr data-count=\"1\" data-wr=\"0.0\" data-best=\"0.3200\"><td>梦魇</td><td><a class=\"type-link\" href=\"decktypes/decktype-f0af484e4c57.html?scope=2026%2F12%2F04\">哥布林梦</a></td><td style=\"text-align:center\">1</td><td style=\"text-align:center\">0-1 (0.0%)</td><td style=\"text-align:center\">8/25 (0.3200)</td></tr>",
    "class_sections": "\n    <div class=\"class-section\" id=\"碧蓝幻想\">\n      <div class=\"class-header\" style=\"border-left:5px solid #3f8fd1\">\n        <h2><span class=\"class-icon\">🐲</span> 碧蓝幻想</h2>\n        <div class=\"class-stats\">\n          <span class=\"stat-pill\">108 套卡组</span>\n          <span class=\"stat-pill top10\">前10%: 36</span>\n          <span class=\"stat-pill percent\">71.1%</span>\n          <span class=\"stat-pill archetypes\">9 种卡组</span>\n          <button class=\"toggle-btn\" type=\"button\" aria-expanded=\"true\">收起</button>\n        </div>\n      </div>\n      <div class=\"class-content\">\n        <div class=\"archetype-summary\"><a class=\"archetype-tag\" href=\"decktypes/decktype-99ca9d5f3c13.html?scope=2026%2F12%2F04\" style=\"border-color:#3f8fd1\"><img src=\"../../assets/cards/thumbs/CP05-SL19.jpg\" alt=\"暗gbf核心卡\" loading=\"lazy\" decoding=\"async\"><span class=\"archetype-tag-body\"><b>暗gbf</b><em>42套 (38.9%)</em><span>点击查看卡组详情</span></span></a><a class=\"archetype-tag\" href=\"decktypes/decktype-acdd830042ac.html?scope=2026%2F12%2F04\" style=\"border-color:#3f8fd1\"><img src=\"../../assets/cards/thumbs/CP05-SL11.jpg\" alt=\"水gbf核心卡\" loading=\"lazy\" decoding=\"async\"><span class=\"archetype-tag-body\"><b>水gbf</b><em>19套 (17.6%)</em><span>点击查看卡组详情</span></span></a><a class=\"archetype-tag\" href=\"decktypes/decktype-c8c31a762ed2.html?scope=2026%2F12%2F04\" style=\"border-color:#3f8fd1\"><img src=\"../../assets/cards/thumbs/CP05-SL01.jpg\" alt=\"光gbf核心卡\" loading=\"lazy\" decoding=\"async\"><span class=\"archetype-tag-body\"><b>光gbf</b><em>16套 (14.8%)</em><span>点击查看卡组详情</span></span></a><a class=\"archetype-tag\" href=\"decktypes/decktype-94d56da6fdf5.html?scope=2026%2F12%2F04\" style=\"border-color:#3f8fd1\"><img src=\"../../assets/cards/thumbs/CP05-SL03.jpg\" alt=\"风gbf核心卡\" loading=\"lazy\" decoding=\"async\"><span class=\"archetype-tag-body\"><b>风gbf</b><em>15套 (13.9%)</em><span>点击查看卡组详情</span></span></a><a class=\"archetype-tag\" href=\"decktypes/decktype-186a790847f6.html?scope=2026%2F12%2F04\" style=\"border-color:#3f8fd1\"><img src=\"../../assets/cards/thumbs/CP05-SL03.jpg\" alt=\"风水gbf核心卡\" loading=\"lazy\" decoding=\"async\"><span class=\"archetype-tag-body\"><b>风水gbf</b><em>8套 (7.4%)</em><span>点击查看卡组详情</span></span></a><a class=\"archetype-tag\" href=\"decktypes/decktype-a5b6cb81a5c2.html?scope=2026%2F12%2F04\" style=\"border-color:#3f8fd1\"><img src=\"../../assets/cards/thumbs/CP05-SL02.jpg\" alt=\"火gbf核心卡\" loading=\"lazy\" decoding=\"async\"><span class=\"archetype-tag-body\"><b>火gbf</b><em>3套 (2.8%)</em><span>点击查看卡组详情</span></span></a><a class=\"archetype-tag\" href=\"decktypes/decktype-1f231c2e06c0.html?scope=2026%2F12%2F04\" style=\"border-color:#3f8fd1\"><img src=\"../../assets/cards/thumbs/CP05-SL19.jpg\" alt=\"暗风gbf核心卡\" loading=\"lazy\" decoding=\"async\"><span class=\"archetype-tag-body\"><b>暗风gbf</b><em>2套 (1.9%)</em><span>点击查看卡组详情</span></span></a><a class=\"archetype-tag\" href=\"decktypes/decktype-68652bfd1f96.html?scope=2026%2F12%2F04\" style=\"border-color:#3f8fd1\"><img src=\"../../assets/cards/thumbs/CP05-SL10.jpg\" alt=\"水火gbf核心卡\" loading=\"lazy\" decoding=\"async\"><span class=\"archetype-tag-body\"><b>水火gbf</b><em>2套 (1.9%)</em><span>点击查看卡组详情</span></span></a><a class=\"archetype-tag\" href=\"decktypes/decktype-313c6e6a9522.html?scope=2026%2F12%2F04\" style=\"border-color:#3f8fd1\"><img src=\"../../assets/cards/thumbs/CP05-091.jpg\" alt=\"土gbf核心卡\" loading=\"lazy\" decoding=\"async\"><span class=\"archetype-tag-body\"><b>土gbf</b><em>1套 (0.9%)</em><span>点击查看卡组详情</span></span></a></div>\n      </div>\n    </div>\n    <div class=\"class-section is-collapsed\" id=\"龙族\">\n      <div class=\"class-header\" style=\"border-left:5px solid #e67e22\">\n        <h2><span class=\"class-icon\">🐉</span> 龙族</h2>\n        <div class=\"class-stats\">\n          <span class=\"stat-pill\">7 套卡组</span>\n          <span class=\"stat-pill top10\">前10%: 4</span>\n          <span class=\"stat-pill percent\">4.6%</span>\n          <span class=\"stat-pill archetypes\">2 种卡组</span>\n          <button class=\"toggle-btn\" type=\"button\" aria-expanded=\"false\">展开</button>\n        </div>\n      </div>\n      <div class=\"class-content\">\n        <div class=\"archetype-summary\"><a class=\"archetype-tag\" href=\"decktypes/decktype-7e3b69cd0c30.html?scope=2026%2F12%2F04\" style=\"border-color:#e67e22\"><img src=\"../../assets/cards/thumbs/BP15-SL15.jpg\" alt=\"五妹龙核心卡\" loading=\"lazy\" decoding=\"async\"><span class=\"archetype-tag-body\"><b>五妹龙</b><em>6套 (85.7%)</em><span>点击查看卡组详情</span></span></a><a class=\"archetype-tag\" href=\"decktypes/decktype-cd6d71f47cfb.html?scope=2026%2F12%2F04\" style=\"border-color:#e67e22\"><img src=\"../../assets/cards/thumbs/BP16-SL15.jpg\" alt=\"大哥龙核心卡\" loading=\"lazy\" decoding=\"async\"><span class=\"archetype-tag-body\"><b>大哥龙</b><em>1套 (14.3%)</em><span>点击查看卡组详情</span></span></a></div>\n      </div>\n    </div>\n    <div class=\"class-section is-collapsed\" id=\"巫师\">\n      <div class=\"class-header\" style=\"border-left:5px solid #9b59b6\">\n        <h2><span class=\"class-icon\">🔮</span> 巫师</h2>\n        <div class=\"class-stats\">\n          <span class=\"stat-pill\">14 套卡组</span>\n          <span class=\"stat-pill top10\">前10%: 6</span>\n          <span class=\"stat-pill percent\">9.2%</span>\n          <span class=\"stat-pill archetypes\">2 种卡组</span>\n          <button class=\"toggle-btn\" type=\"button\" aria-expanded=\"false\">展开</button>\n        </div>\n      </div>\n      <div class=\"class-content\">\n        <div class=\"archetype-summary\"><a class=\"archetype-tag\" href=\"decktypes/decktype-f04045f27752.html?scope=2026%2F12%2F04\" style=\"border-color:#9b59b6\"><img src=\"../../assets/cards/thumbs/BP15-SL11.jpg\" alt=\"二妹法核心卡\" loading=\"lazy\" decoding=\"async\"><span class=\"archetype-tag-body\"><b>二妹法</b><em>11套 (78.6%)</em><span>点击查看卡组详情</span></span></a><a class=\"archetype-tag\" href=\"decktypes/decktype-b9263fb83a8a.html?scope=2026%2F12%2F04\" style=\"border-color:#9b59b6\"><img src=\"../../assets/cards/thumbs/BP06-SL08.jpg\" alt=\"学院法核心卡\" loading=\"lazy\" decoding=\"async\"><span class=\"archetype-tag-body\"><b>学院法</b><em>3套 (21.4%)</em><span>点击查看卡组详情</span></span></a></div>\n      </div>\n    </div>\n    <div class=\"class-section is-collapsed\" id=\"皇家护卫\">\n      <div class=\"class-header\" style=\"border-left:5px solid #3498db\">\n        <h2><span class=\"class-icon\">⚔️</span> 皇家护卫</h2>\n        <div class=\"class-stats\">\n          <span class=\"stat-pill\">6 套卡组</span>\n          <span class=\"stat-pill top10\">前10%: 2</span>\n          <span class=\"stat-pill percent\">3.9%</span>\n          <span class=\"stat-pill archetypes\">2 种卡组</span>\n          <button class=\"toggle-btn\" type=\"button\" aria-expanded=\"false\">展开</button>\n        </div>\n      </div>\n      <div class=\"class-content\">\n        <div class=\"archetype-summary\"><a class=\"archetype-tag\" href=\"decktypes/decktype-593b0d7a6099.html?scope=2026%2F12%2F04\" style=\"border-color:#3498db\"><img src=\"../../assets/cards/thumbs/BP21-SL08.jpg\" alt=\"雷维翁皇核心卡\" loading=\"lazy\" decoding=\"async\"><span class=\"archetype-tag-body\"><b>雷维翁皇</b><em>5套 (83.3%)</em><span>点击查看卡组详情</span></span></a><a class=\"archetype-tag\" href=\"decktypes/decktype-bab8fae9b582.html?scope=2026%2F12%2F04\" style=\"border-color:#3498db\"><img src=\"../../assets/cards/thumbs/BP14-022.jpg\" alt=\"金币皇核心卡\" loading=\"lazy\" decoding=\"async\"><span class=\"archetype-tag-body\"><b>金币皇</b><em>1套 (16.7%)</em><span>点击查看卡组详情</span></span></a></div>\n      </div>\n    </div>\n    <div class=\"class-section is-collapsed\" id=\"主教\">\n      <div class=\"class-header\" style=\"border-left:5px solid #f1c40f\">\n        <h2><span class=\"class-icon\">⛪</span> 主教</h2>\n        <div class=\"class-stats\">\n          <span class=\"stat-pill\">7 套卡组</span>\n          <span class=\"stat-pill top10\">前10%: 4</span>\n          <span class=\"stat-pill percent\">4.6%</span>\n          <span class=\"stat-pill archetypes\">2 种卡组</span>\n          <button class=\"toggle-btn\" type=\"button\" aria-expanded=\"false\">展开</button>\n        </div>\n      </div>\n      <div class=\"class-content\">\n        <div class=\"archetype-summary\"><a class=\"archetype-tag\" href=\"decktypes/decktype-75396de72bcf.html?scope=2026%2F12%2F04\" style=\"border-color:#f1c40f\"><img src=\"../../assets/cards/thumbs/BP15-SL26.jpg\" alt=\"守护教核心卡\" loading=\"lazy\" decoding=\"async\"><span class=\"archetype-tag-body\"><b>守护教</b><em>4套 (57.1%)</em><span>点击查看卡组详情</span></span></a><a class=\"archetype-tag\" href=\"decktypes/decktype-da0c322184a8.html?scope=2026%2F12%2F04\" style=\"border-color:#f1c40f\"><img src=\"../../assets/cards/thumbs/BP15-SL24.jpg\" alt=\"控教核心卡\" loading=\"lazy\" decoding=\"async\"><span class=\"archetype-tag-body\"><b>控教</b><em>3套 (42.9%)</em><span>点击查看卡组详情</span></span></a></div>\n      </div>\n    </div>\n    <div class=\"class-section is-collapsed\" id=\"梦魇\">\n      <div class=\"class-header\" style=\"border-left:5px solid #2c3e50\">\n        <h2><span class=\"class-icon\">💀</span> 梦魇</h2>\n        <div class=\"class-stats\">\n          <span class=\"stat-pill\">6 套卡组</span>\n          <span class=\"stat-pill top10\">前10%: 1</span>\n          <span class=\"stat-pill percent\">3.9%</span>\n          <span class=\"stat-pill archetypes\">3 种卡组</span>\n          <button class=\"toggle-btn\" type=\"button\" aria-expanded=\"false\">展开</button>\n        </div>\n      </div>\n      <div class=\"class-content\">\n        <div class=\"archetype-summary\"><a class=\"archetype-tag\" href=\"decktypes/decktype-71c5492994cc.html?scope=2026%2F12%2F04\" style=\"border-color:#2c3e50\"><img src=\"../../assets/cards/thumbs/BP14-SL16.jpg\" alt=\"永火梦核心卡\" loading=\"lazy\" decoding=\"async\"><span class=\"archetype-tag-body\"><b>永火梦</b><em>4套 (66.7%)</em><span>点击查看卡组详情</span></span></a><a class=\"archetype-tag\" href=\"decktypes/decktype-7a481475a6b5.html?scope=2026%2F12%2F04\" style=\"border-color:#2c3e50\"><img src=\"../../assets/cards/thumbs/BP19-080.jpg\" alt=\"八狱梦核心卡\" loading=\"lazy\" decoding=\"async\"><span class=\"archetype-tag-body\"><b>八狱梦</b><em>1套 (16.7%)</em><span>点击查看卡组详情</span></span></a><a class=\"archetype-tag\" href=\"decktypes/decktype-f0af484e4c57.html?scope=2026%2F12%2F04\" style=\"border-color:#2c3e50\"><img src=\"../../assets/cards/thumbs/PR-310.jpg\" alt=\"哥布林梦核心卡\" loading=\"lazy\" decoding=\"async\"><span class=\"archetype-tag-body\"><b>哥布林梦</b><em>1套 (16.7%)</em><span>点击查看卡组详情</span></span></a></div>\n      </div>\n    </div>\n    <div class=\"class-section is-collapsed\" id=\"精灵\">\n      <div class=\"class-header\" style=\"border-left:5px solid #27ae60\">\n        <h2><span class=\"class-icon\">🍃</span> 精灵</h2>\n        <div class=\"class-stats\">\n          <span class=\"stat-pill\">2 套卡组</span>\n          <span class=\"stat-pill top10\">前10%: 1</span>\n          <span class=\"stat-pill percent\">1.3%</span>\n          <span class=\"stat-pill archetypes\">1 种卡组</span>\n          <button class=\"toggle-btn\" type=\"button\" aria-expanded=\"false\">展开</button>\n        </div>\n      </div>\n      <div class=\"class-content\">\n        <div class=\"archetype-summary\"><a class=\"archetype-tag\" href=\"decktypes/decktype-44ce1ca73386.html?scope=2026%2F12%2F04\" style=\"border-color:#27ae60\"><img src=\"../../assets/cards/thumbs/BP20-SL01.jpg\" alt=\"猎人妖核心卡\" loading=\"lazy\" decoding=\"async\"><span class=\"archetype-tag-body\"><b>猎人妖</b><em>2套 (100.0%)</em><span>点击查看卡组详情</span></span></a></div>\n      </div>\n    </div>\n    <div class=\"class-section is-collapsed\" id=\"公主连结ReDive\">\n      <div class=\"class-header\" style=\"border-left:5px solid #e91e63\">\n        <h2><span class=\"class-icon\">💎</span> 公主连结Re:Dive</h2>\n        <div class=\"class-stats\">\n          <span class=\"stat-pill\">1 套卡组</span>\n          <span class=\"stat-pill top10\">前10%: 0</span>\n          <span class=\"stat-pill percent\">0.7%</span>\n          <span class=\"stat-pill archetypes\">1 种卡组</span>\n          <button class=\"toggle-btn\" type=\"button\" aria-expanded=\"false\">展开</button>\n        </div>\n      </div>\n      <div class=\"class-content\">\n        <div class=\"archetype-summary\"><a class=\"archetype-tag\" href=\"decktypes/decktype-deb2d8e95565.html?scope=2026%2F12%2F04\" style=\"border-color:#e91e63\"><img src=\"../../assets/cards/thumbs/CP04-SP02.jpg\" alt=\"法术PCR核心卡\" loading=\"lazy\" decoding=\"async\"><span class=\"archetype-tag-body\"><b>法术PCR</b><em>1套 (100.0%)</em><span>点击查看卡组详情</span></span></a></div>\n      </div>\n    </div>\n    <div class=\"class-section is-collapsed\" id=\"赛马娘\">\n      <div class=\"class-header\" style=\"border-left:5px solid #8bd450\">\n        <h2><span class=\"class-icon\">🏇</span> 赛马娘</h2>\n        <div class=\"class-stats\">\n          <span class=\"stat-pill\">1 套卡组</span>\n          <span class=\"stat-pill top10\">前10%: 0</span>\n          <span class=\"stat-pill percent\">0.7%</span>\n          <span class=\"stat-pill archetypes\">1 种卡组</span>\n          <button class=\"toggle-btn\" type=\"button\" aria-expanded=\"false\">展开</button>\n        </div>\n      </div>\n      <div class=\"class-content\">\n        <div class=\"archetype-summary\"><a class=\"archetype-tag\" href=\"decktypes/decktype-5a0677b37803.html?scope=2026%2F12%2F04\" style=\"border-color:#8bd450\"><img src=\"../../assets/cards/thumbs/ECP01-005.jpg\" alt=\"横马核心卡\" loading=\"lazy\" decoding=\"async\"><span class=\"archetype-tag-body\"><b>横马</b><em>1套 (100.0%)</em><span>点击查看卡组详情</span></span></a></div>\n      </div>\n    </div>",
    "nav_links": "<a href=\"#碧蓝幻想\">🐲 碧蓝幻想</a><a href=\"#龙族\">🐉 龙族</a><a href=\"#巫师\">🔮 巫师</a><a href=\"#皇家护卫\">⚔️ 皇家护卫</a><a href=\"#主教\">⛪ 主教</a><a href=\"#梦魇\">💀 梦魇</a><a href=\"#精灵\">🍃 精灵</a><a href=\"#公主连结ReDive\">💎 公主连结Re:Dive</a><a href=\"#赛马娘\">🏇 赛马娘</a>"
  },
  "2026/11/27": {
    "key": "2026/11/27",
    "label": "2026/11/27-2026/12/03",
    "event_count": 32,
    "deck_count": 216,
    "top8_count": 216,
    "top1_count": 34,
    "top8_class_distribution": [
      {
        "name": "🐲 碧蓝幻想",
        "value": 137,
        "itemStyle": {
          "color": "#3f8fd1"
        },
        "image": "../../assets/cards/PR-643.jpg"
      },
      {
        "name": "🐉 龙族",
        "value": 21,
        "itemStyle": {
          "color": "#e67e22"
        },
        "image": "../../assets/cards/BP15-SL15.jpg"
      },
      {
        "name": "⚔️ 皇家护卫",
        "value": 19,
        "itemStyle": {
          "color": "#3498db"
        },
        "image": "../../assets/cards/BP14-022.jpg"
      },
      {
        "name": "⛪ 主教",
        "value": 13,
        "itemStyle": {
          "color": "#f1c40f"
        },
        "image": "../../assets/cards/BP15-SL24.jpg"
      },
      {
        "name": "🔮 巫师",
        "value": 11,
        "itemStyle": {
          "color": "#9b59b6"
        },
        "image": "../../assets/cards/BP15-SL11.jpg"
      },
      {
        "name": "💀 梦魇",
        "value": 8,
        "itemStyle": {
          "color": "#2c3e50"
        },
        "image": "../../assets/cards/BP14-SL16.jpg"
      },
      {
        "name": "🍃 精灵",
        "value": 5,
        "itemStyle": {
          "color": "#27ae60"
        },
        "image": "../../assets/cards/BP16-SL01.jpg"
      },
      {
        "name": "💎 公主连结Re:Dive",
        "value": 2,
        "itemStyle": {
          "color": "#e91e63"
        },
        "image": "../../assets/cards/CP04-SP02.jpg"
      }
    ],
    "top1_class_distribution": [
      {
        "name": "🐲 碧蓝幻想",
        "value": 23,
        "itemStyle": {
          "color": "#3f8fd1"
        },
        "image": "../../assets/cards/PR-643.jpg"
      },
      {
        "name": "⚔️ 皇家护卫",
        "value": 4,
        "itemStyle": {
          "color": "#3498db"
        },
        "image": "../../assets/cards/BP14-022.jpg"
      },
      {
        "name": "🐉 龙族",
        "value": 4,
        "itemStyle": {
          "color": "#e67e22"
        },
        "image": "../../assets/cards/BP15-SL15.jpg"
      },
      {
        "name": "⛪ 主教",
        "value": 1,
        "itemStyle": {
          "color": "#f1c40f"
        },
        "image": "../../assets/cards/PR-415.jpg"
      },
      {
        "name": "💀 梦魇",
        "value": 1,
        "itemStyle": {
          "color": "#2c3e50"
        },
        "image": "../../assets/cards/BP14-SL16.jpg"
      },
      {
        "name": "🔮 巫师",
        "value": 1,
        "itemStyle": {
          "color": "#9b59b6"
        },
        "image": "../../assets/cards/BP15-SL11.jpg"
      }
    ],
    "type_distribution": [
      {
        "name": "碧蓝幻想｜暗gbf",
        "value": 42,
        "link": "decktypes/decktype-99ca9d5f3c13.html",
        "image": "../../assets/cards/CP05-SL19.jpg"
      },
      {
        "name": "碧蓝幻想｜风gbf",
        "value": 30,
        "link": "decktypes/decktype-94d56da6fdf5.html",
        "image": "../../assets/cards/CP05-SL03.jpg"
      },
      {
        "name": "碧蓝幻想｜水gbf",
        "value": 26,
        "link": "decktypes/decktype-acdd830042ac.html",
        "image": "../../assets/cards/CP05-SL11.jpg"
      },
      {
        "name": "碧蓝幻想｜光gbf",
        "value": 24,
        "link": "decktypes/decktype-c8c31a762ed2.html",
        "image": "../../assets/cards/CP05-SL01.jpg"
      },
      {
        "name": "龙族｜五妹龙",
        "value": 20,
        "link": "decktypes/decktype-7e3b69cd0c30.html",
        "image": "../../assets/cards/BP15-SL15.jpg"
      },
      {
        "name": "皇家护卫｜雷维翁皇",
        "value": 15,
        "link": "decktypes/decktype-593b0d7a6099.html",
        "image": "../../assets/cards/BP21-SL08.jpg"
      },
      {
        "name": "Others",
        "value": 59,
        "itemStyle": {
          "color": "#667085"
        }
      }
    ],
    "top1_type_distribution": [
      {
        "name": "碧蓝幻想｜暗gbf",
        "value": 10,
        "link": "decktypes/decktype-99ca9d5f3c13.html",
        "image": "../../assets/cards/CP05-SL19.jpg"
      },
      {
        "name": "碧蓝幻想｜风gbf",
        "value": 7,
        "link": "decktypes/decktype-94d56da6fdf5.html",
        "image": "../../assets/cards/CP05-SL03.jpg"
      },
      {
        "name": "龙族｜五妹龙",
        "value": 4,
        "link": "decktypes/decktype-7e3b69cd0c30.html",
        "image": "../../assets/cards/BP15-SL15.jpg"
      },
      {
        "name": "碧蓝幻想｜水gbf",
        "value": 3,
        "link": "decktypes/decktype-acdd830042ac.html",
        "image": "../../assets/cards/CP05-SL11.jpg"
      },
      {
        "name": "皇家护卫｜雷维翁皇",
        "value": 2,
        "link": "decktypes/decktype-593b0d7a6099.html",
        "image": "../../assets/cards/BP21-SL08.jpg"
      },
      {
        "name": "碧蓝幻想｜光gbf",
        "value": 2,
        "link": "decktypes/decktype-c8c31a762ed2.html",
        "image": "../../assets/cards/CP05-SL01.jpg"
      },
      {
        "name": "Others",
        "value": 6,
        "itemStyle": {
          "color": "#667085"
        }
      }
    ],
    "type_other_count": 59,
    "type_other_types": 22,
    "top1_type_other_count": 6,
    "top1_type_other_types": 6,
    "top1_type_others_html": "<a class=\"others-chip\" href=\"decktypes/decktype-186a790847f6.html?scope=2026%2F11%2F27\"><b>碧蓝幻想｜风水gbf</b><span>1套，最好成绩 1/53</span></a><a class=\"others-chip\" href=\"decktypes/decktype-bab8fae9b582.html?scope=2026%2F11%2F27\"><b>皇家护卫｜金币皇</b><span>1套，最好成绩 1/27</span></a><a class=\"others-chip\" href=\"decktypes/decktype-71c5492994cc.html?scope=2026%2F11%2F27\"><b>梦魇｜永火梦</b><span>1套，最好成绩 1/22</span></a><a class=\"others-chip\" href=\"decktypes/decktype-2b0efb008539.html?scope=2026%2F11%2F27\"><b>皇家护卫｜天使皇</b><span>1套，最好成绩 1/18</span></a><a class=\"others-chip\" href=\"decktypes/decktype-f04045f27752.html?scope=2026%2F11%2F27\"><b>巫师｜二妹法</b><span>1套，最好成绩 1/13</span></a><a class=\"others-chip\" href=\"decktypes/decktype-b9c3d7da07ee.html?scope=2026%2F11%2F27\"><b>主教｜节奏教</b><span>1套，最好成绩 1/11</span></a>",
    "scope_summary": "本周在周一早上9点完成最后一次数据统计后，2026/11/27-2026/12/03共收录32场有效赛事、216套有排名记录的卡组，其中上位卡组216套、冠军卡组34套。从上位职业分布看，碧蓝幻想137套（63.4%）、龙族21套（9.7%）构成本范围的主要出场面，冠军侧则以碧蓝幻想23套（67.6%）、皇家护卫4套（11.8%）表现最突出。卡组类型方面，碧蓝幻想「暗gbf」42套（19.4%，最好1/51）、碧蓝幻想「风gbf」30套（13.9%，最好2/53）、碧蓝幻想「水gbf」26套（12.0%，最好1/38）位居前列，说明环境核心集中在少数成熟体系。单套成绩最佳的是碧蓝幻想「风水gbf」，由ハセガワ使用，成绩为1/53，成绩系数0.0189。整体来看，前10%成绩卡组共有87套，占全部记录40.3%；后续应继续跟踪头部卡组占比变化，以及中小众类型是否能稳定进入高顺位。",
    "popular_rows": "<tr data-count=\"42\" data-wr=\"59.0\" data-best=\"0.0196\"><td>碧蓝幻想</td><td><a class=\"type-link\" href=\"decktypes/decktype-99ca9d5f3c13.html?scope=2026%2F11%2F27\">暗gbf</a></td><td style=\"text-align:center\">42</td><td style=\"text-align:center\">46-32 (59.0%)</td><td style=\"text-align:center\">1/51 (0.0196)</td></tr><tr data-count=\"30\" data-wr=\"58.2\" data-best=\"0.0377\"><td>碧蓝幻想</td><td><a class=\"type-link\" href=\"decktypes/decktype-94d56da6fdf5.html?scope=2026%2F11%2F27\">风gbf</a></td><td style=\"text-align:center\">30</td><td style=\"text-align:center\">32-23 (58.2%)</td><td style=\"text-align:center\">2/53 (0.0377)</td></tr><tr data-count=\"26\" data-wr=\"42.5\" data-best=\"0.0263\"><td>碧蓝幻想</td><td><a class=\"type-link\" href=\"decktypes/decktype-acdd830042ac.html?scope=2026%2F11%2F27\">水gbf</a></td><td style=\"text-align:center\">26</td><td style=\"text-align:center\">17-23 (42.5%)</td><td style=\"text-align:center\">1/38 (0.0263)</td></tr><tr data-count=\"24\" data-wr=\"45.0\" data-best=\"0.0526\"><td>碧蓝幻想</td><td><a class=\"type-link\" href=\"decktypes/decktype-c8c31a762ed2.html?scope=2026%2F11%2F27\">光gbf</a></td><td style=\"text-align:center\">24</td><td style=\"text-align:center\">18-22 (45.0%)</td><td style=\"text-align:center\">1/19 (0.0526)</td></tr><tr data-count=\"20\" data-wr=\"52.9\" data-best=\"0.0250\"><td>龙族</td><td><a class=\"type-link\" href=\"decktypes/decktype-7e3b69cd0c30.html?scope=2026%2F11%2F27\">五妹龙</a></td><td style=\"text-align:center\">20</td><td style=\"text-align:center\">18-16 (52.9%)</td><td style=\"text-align:center\">1/40 (0.0250)</td></tr><tr data-count=\"15\" data-wr=\"50.0\" data-best=\"0.0455\"><td>皇家护卫</td><td><a class=\"type-link\" href=\"decktypes/decktype-593b0d7a6099.html?scope=2026%2F11%2F27\">雷维翁皇</a></td><td style=\"text-align:center\">15</td><td style=\"text-align:center\">13-13 (50.0%)</td><td style=\"text-align:center\">1/22 (0.0455)</td></tr><tr data-count=\"8\" data-wr=\"33.3\" data-best=\"0.0870\"><td>主教</td><td><a class=\"type-link\" href=\"decktypes/decktype-75396de72bcf.html?scope=2026%2F11%2F27\">守护教</a></td><td style=\"text-align:center\">8</td><td style=\"text-align:center\">4-8 (33.3%)</td><td style=\"text-align:center\">2/23 (0.0870)</td></tr><tr data-count=\"7\" data-wr=\"30.0\" data-best=\"0.1111\"><td>碧蓝幻想</td><td><a class=\"type-link\" href=\"decktypes/decktype-313c6e6a9522.html?scope=2026%2F11%2F27\">土gbf</a></td><td style=\"text-align:center\">7</td><td style=\"text-align:center\">3-7 (30.0%)</td><td style=\"text-align:center\">3/27 (0.1111)</td></tr><tr data-count=\"6\" data-wr=\"54.5\" data-best=\"0.0189\"><td>碧蓝幻想</td><td><a class=\"type-link\" href=\"decktypes/decktype-186a790847f6.html?scope=2026%2F11%2F27\">风水gbf</a></td><td style=\"text-align:center\">6</td><td style=\"text-align:center\">6-5 (54.5%)</td><td style=\"text-align:center\">1/53 (0.0189)</td></tr><tr data-count=\"5\" data-wr=\"55.6\" data-best=\"0.0392\"><td>巫师</td><td><a class=\"type-link\" href=\"decktypes/decktype-f04045f27752.html?scope=2026%2F11%2F27\">二妹法</a></td><td style=\"text-align:center\">5</td><td style=\"text-align:center\">5-4 (55.6%)</td><td style=\"text-align:center\">2/51 (0.0392)</td></tr><tr data-count=\"5\" data-wr=\"16.7\" data-best=\"0.2000\"><td>梦魇</td><td><a class=\"type-link\" href=\"decktypes/decktype-f0af484e4c57.html?scope=2026%2F11%2F27\">哥布林梦</a></td><td style=\"text-align:center\">5</td><td style=\"text-align:center\">1-5 (16.7%)</td><td style=\"text-align:center\">2/10 (0.2000)</td></tr><tr data-count=\"3\" data-wr=\"60.0\" data-best=\"0.0370\"><td>皇家护卫</td><td><a class=\"type-link\" href=\"decktypes/decktype-bab8fae9b582.html?scope=2026%2F11%2F27\">金币皇</a></td><td style=\"text-align:center\">3</td><td style=\"text-align:center\">3-2 (60.0%)</td><td style=\"text-align:center\">1/27 (0.0370)</td></tr><tr data-count=\"3\" data-wr=\"66.7\" data-best=\"0.0455\"><td>梦魇</td><td><a class=\"type-link\" href=\"decktypes/decktype-71c5492994cc.html?scope=2026%2F11%2F27\">永火梦</a></td><td style=\"text-align:center\">3</td><td style=\"text-align:center\">4-2 (66.7%)</td><td style=\"text-align:center\">1/22 (0.0455)</td></tr><tr data-count=\"3\" data-wr=\"40.0\" data-best=\"0.0566\"><td>巫师</td><td><a class=\"type-link\" href=\"decktypes/decktype-b9263fb83a8a.html?scope=2026%2F11%2F27\">学院法</a></td><td style=\"text-align:center\">3</td><td style=\"text-align:center\">2-3 (40.0%)</td><td style=\"text-align:center\">3/53 (0.0566)</td></tr><tr data-count=\"3\" data-wr=\"25.0\" data-best=\"0.0755\"><td>主教</td><td><a class=\"type-link\" href=\"decktypes/decktype-da0c322184a8.html?scope=2026%2F11%2F27\">控教</a></td><td style=\"text-align:center\">3</td><td style=\"text-align:center\">1-3 (25.0%)</td><td style=\"text-align:center\">4/53 (0.0755)</td></tr><tr data-count=\"3\" data-wr=\"25.0\" data-best=\"0.1522\"><td>巫师</td><td><a class=\"type-link\" href=\"decktypes/decktype-058fd7f22075.html?scope=2026%2F11%2F27\">八狱法</a></td><td style=\"text-align:center\">3</td><td style=\"text-align:center\">1-3 (25.0%)</td><td style=\"text-align:center\">7/46 (0.1522)</td></tr><tr data-count=\"2\" data-wr=\"0.0\" data-best=\"0.2778\"><td>精灵</td><td><a class=\"type-link\" href=\"decktypes/decktype-44ce1ca73386.html?scope=2026%2F11%2F27\">猎人妖</a></td><td style=\"text-align:center\">2</td><td style=\"text-align:center\">0-2 (0.0%)</td><td style=\"text-align:center\">5/18 (0.2778)</td></tr><tr data-count=\"1\" data-wr=\"66.7\" data-best=\"0.0500\"><td>精灵</td><td><a class=\"type-link\" href=\"decktypes/decktype-217b5e054fbc.html?scope=2026%2F11%2F27\">妖精妖</a></td><td style=\"text-align:center\">1</td><td style=\"text-align:center\">2-1 (66.7%)</td><td style=\"text-align:center\">2/40 (0.0500)</td></tr><tr data-count=\"1\" data-wr=\"100.0\" data-best=\"0.0556\"><td>皇家护卫</td><td><a class=\"type-link\" href=\"decktypes/decktype-2b0efb008539.html?scope=2026%2F11%2F27\">天使皇</a></td><td style=\"text-align:center\">1</td><td style=\"text-align:center\">3-0 (100.0%)</td><td style=\"text-align:center\">1/18 (0.0556)</td></tr><tr data-count=\"1\" data-wr=\"100.0\" data-best=\"0.0909\"><td>主教</td><td><a class=\"type-link\" href=\"decktypes/decktype-b9c3d7da07ee.html?scope=2026%2F11%2F27\">节奏教</a></td><td style=\"text-align:center\">1</td><td style=\"text-align:center\">2-0 (100.0%)</td><td style=\"text-align:center\">1/11 (0.0909)</td></tr><tr data-count=\"1\" data-wr=\"0.0\" data-best=\"0.1750\"><td>精灵</td><td><a class=\"type-link\" href=\"decktypes/decktype-4347111b0e67.html?scope=2026%2F11%2F27\">人偶妖</a></td><td style=\"text-align:center\">1</td><td style=\"text-align:center\">0-1 (0.0%)</td><td style=\"text-align:center\">7/40 (0.1750)</td></tr><tr data-count=\"1\" data-wr=\"50.0\" data-best=\"0.1818\"><td>精灵</td><td><a class=\"type-link\" href=\"decktypes/decktype-826de03f0f61.html?scope=2026%2F11%2F27\">连击妖</a></td><td style=\"text-align:center\">1</td><td style=\"text-align:center\">1-1 (50.0%)</td><td style=\"text-align:center\">2/11 (0.1818)</td></tr><tr data-count=\"1\" data-wr=\"0.0\" data-best=\"0.2857\"><td>公主连结Re:Dive</td><td><a class=\"type-link\" href=\"decktypes/decktype-deb2d8e95565.html?scope=2026%2F11%2F27\">法术PCR</a></td><td style=\"text-align:center\">1</td><td style=\"text-align:center\">0-1 (0.0%)</td><td style=\"text-align:center\">4/14 (0.2857)</td></tr><tr data-count=\"1\" data-wr=\"0.0\" data-best=\"0.3077\"><td>主教</td><td><a class=\"type-link\" href=\"decktypes/decktype-754c9f89f7d7.html?scope=2026%2F11%2F27\">耶拉教</a></td><td style=\"text-align:center\">1</td><td style=\"text-align:center\">0-1 (0.0%)</td><td style=\"text-align:center\">4/13 (0.3077)</td></tr><tr data-count=\"1\" data-wr=\"0.0\" data-best=\"0.3182\"><td>碧蓝幻想</td><td><a class=\"type-link\" href=\"decktypes/decktype-a5b6cb81a5c2.html?scope=2026%2F11%2F27\">火gbf</a></td><td style=\"text-align:center\">1</td><td style=\"text-align:center\">0-1 (0.0%)</td><td style=\"text-align:center\">7/22 (0.3182)</td></tr><tr data-count=\"1\" data-wr=\"0.0\" data-best=\"0.3636\"><td>龙族</td><td><a class=\"type-link\" href=\"decktypes/decktype-cd6d71f47cfb.html?scope=2026%2F11%2F27\">大哥龙</a></td><td style=\"text-align:center\">1</td><td style=\"text-align:center\">0-1 (0.0%)</td><td style=\"text-align:center\">8/22 (0.3636)</td></tr><tr data-count=\"1\" data-wr=\"0.0\" data-best=\"0.4000\"><td>公主连结Re:Dive</td><td><a class=\"type-link\" href=\"decktypes/decktype-bfb6320cd8c6.html?scope=2026%2F11%2F27\">跳费PCR</a></td><td style=\"text-align:center\">1</td><td style=\"text-align:center\">0-1 (0.0%)</td><td style=\"text-align:center\">4/10 (0.4000)</td></tr><tr data-count=\"1\" data-wr=\"0.0\" data-best=\"0.4211\"><td>碧蓝幻想</td><td><a class=\"type-link\" href=\"decktypes/decktype-68652bfd1f96.html?scope=2026%2F11%2F27\">水火gbf</a></td><td style=\"text-align:center\">1</td><td style=\"text-align:center\">0-1 (0.0%)</td><td style=\"text-align:center\">8/19 (0.4211)</td></tr>",
    "class_sections": "\n    <div class=\"class-section\" id=\"碧蓝幻想\">\n      <div class=\"class-header\" style=\"border-left:5px solid #3f8fd1\">\n        <h2><span class=\"class-icon\">🐲</span> 碧蓝幻想</h2>\n        <div class=\"class-stats\">\n          <span class=\"stat-pill\">137 套卡组</span>\n          <span class=\"stat-pill top10\">前10%: 59</span>\n          <span class=\"stat-pill percent\">63.4%</span>\n          <span class=\"stat-pill archetypes\">8 种卡组</span>\n          <button class=\"toggle-btn\" type=\"button\" aria-expanded=\"true\">收起</button>\n        </div>\n      </div>\n      <div class=\"class-content\">\n        <div class=\"archetype-summary\"><a class=\"archetype-tag\" href=\"decktypes/decktype-99ca9d5f3c13.html?scope=2026%2F11%2F27\" style=\"border-color:#3f8fd1\"><img src=\"../../assets/cards/thumbs/CP05-SL19.jpg\" alt=\"暗gbf核心卡\" loading=\"lazy\" decoding=\"async\"><span class=\"archetype-tag-body\"><b>暗gbf</b><em>42套 (30.7%)</em><span>点击查看卡组详情</span></span></a><a class=\"archetype-tag\" href=\"decktypes/decktype-94d56da6fdf5.html?scope=2026%2F11%2F27\" style=\"border-color:#3f8fd1\"><img src=\"../../assets/cards/thumbs/CP05-SL03.jpg\" alt=\"风gbf核心卡\" loading=\"lazy\" decoding=\"async\"><span class=\"archetype-tag-body\"><b>风gbf</b><em>30套 (21.9%)</em><span>点击查看卡组详情</span></span></a><a class=\"archetype-tag\" href=\"decktypes/decktype-acdd830042ac.html?scope=2026%2F11%2F27\" style=\"border-color:#3f8fd1\"><img src=\"../../assets/cards/thumbs/CP05-SL11.jpg\" alt=\"水gbf核心卡\" loading=\"lazy\" decoding=\"async\"><span class=\"archetype-tag-body\"><b>水gbf</b><em>26套 (19.0%)</em><span>点击查看卡组详情</span></span></a><a class=\"archetype-tag\" href=\"decktypes/decktype-c8c31a762ed2.html?scope=2026%2F11%2F27\" style=\"border-color:#3f8fd1\"><img src=\"../../assets/cards/thumbs/CP05-SL01.jpg\" alt=\"光gbf核心卡\" loading=\"lazy\" decoding=\"async\"><span class=\"archetype-tag-body\"><b>光gbf</b><em>24套 (17.5%)</em><span>点击查看卡组详情</span></span></a><a class=\"archetype-tag\" href=\"decktypes/decktype-313c6e6a9522.html?scope=2026%2F11%2F27\" style=\"border-color:#3f8fd1\"><img src=\"../../assets/cards/thumbs/CP05-091.jpg\" alt=\"土gbf核心卡\" loading=\"lazy\" decoding=\"async\"><span class=\"archetype-tag-body\"><b>土gbf</b><em>7套 (5.1%)</em><span>点击查看卡组详情</span></span></a><a class=\"archetype-tag\" href=\"decktypes/decktype-186a790847f6.html?scope=2026%2F11%2F27\" style=\"border-color:#3f8fd1\"><img src=\"../../assets/cards/thumbs/CP05-SL03.jpg\" alt=\"风水gbf核心卡\" loading=\"lazy\" decoding=\"async\"><span class=\"archetype-tag-body\"><b>风水gbf</b><em>6套 (4.4%)</em><span>点击查看卡组详情</span></span></a><a class=\"archetype-tag\" href=\"decktypes/decktype-a5b6cb81a5c2.html?scope=2026%2F11%2F27\" style=\"border-color:#3f8fd1\"><img src=\"../../assets/cards/thumbs/CP05-SL02.jpg\" alt=\"火gbf核心卡\" loading=\"lazy\" decoding=\"async\"><span class=\"archetype-tag-body\"><b>火gbf</b><em>1套 (0.7%)</em><span>点击查看卡组详情</span></span></a><a class=\"archetype-tag\" href=\"decktypes/decktype-68652bfd1f96.html?scope=2026%2F11%2F27\" style=\"border-color:#3f8fd1\"><img src=\"../../assets/cards/thumbs/CP05-SL10.jpg\" alt=\"水火gbf核心卡\" loading=\"lazy\" decoding=\"async\"><span class=\"archetype-tag-body\"><b>水火gbf</b><em>1套 (0.7%)</em><span>点击查看卡组详情</span></span></a></div>\n      </div>\n    </div>\n    <div class=\"class-section is-collapsed\" id=\"龙族\">\n      <div class=\"class-header\" style=\"border-left:5px solid #e67e22\">\n        <h2><span class=\"class-icon\">🐉</span> 龙族</h2>\n        <div class=\"class-stats\">\n          <span class=\"stat-pill\">21 套卡组</span>\n          <span class=\"stat-pill top10\">前10%: 8</span>\n          <span class=\"stat-pill percent\">9.7%</span>\n          <span class=\"stat-pill archetypes\">2 种卡组</span>\n          <button class=\"toggle-btn\" type=\"button\" aria-expanded=\"false\">展开</button>\n        </div>\n      </div>\n      <div class=\"class-content\">\n        <div class=\"archetype-summary\"><a class=\"archetype-tag\" href=\"decktypes/decktype-7e3b69cd0c30.html?scope=2026%2F11%2F27\" style=\"border-color:#e67e22\"><img src=\"../../assets/cards/thumbs/BP15-SL15.jpg\" alt=\"五妹龙核心卡\" loading=\"lazy\" decoding=\"async\"><span class=\"archetype-tag-body\"><b>五妹龙</b><em>20套 (95.2%)</em><span>点击查看卡组详情</span></span></a><a class=\"archetype-tag\" href=\"decktypes/decktype-cd6d71f47cfb.html?scope=2026%2F11%2F27\" style=\"border-color:#e67e22\"><img src=\"../../assets/cards/thumbs/BP16-SL15.jpg\" alt=\"大哥龙核心卡\" loading=\"lazy\" decoding=\"async\"><span class=\"archetype-tag-body\"><b>大哥龙</b><em>1套 (4.8%)</em><span>点击查看卡组详情</span></span></a></div>\n      </div>\n    </div>\n    <div class=\"class-section is-collapsed\" id=\"巫师\">\n      <div class=\"class-header\" style=\"border-left:5px solid #9b59b6\">\n        <h2><span class=\"class-icon\">🔮</span> 巫师</h2>\n        <div class=\"class-stats\">\n          <span class=\"stat-pill\">11 套卡组</span>\n          <span class=\"stat-pill top10\">前10%: 5</span>\n          <span class=\"stat-pill percent\">5.1%</span>\n          <span class=\"stat-pill archetypes\">3 种卡组</span>\n          <button class=\"toggle-btn\" type=\"button\" aria-expanded=\"false\">展开</button>\n        </div>\n      </div>\n      <div class=\"class-content\">\n        <div class=\"archetype-summary\"><a class=\"archetype-tag\" href=\"decktypes/decktype-f04045f27752.html?scope=2026%2F11%2F27\" style=\"border-color:#9b59b6\"><img src=\"../../assets/cards/thumbs/BP15-SL11.jpg\" alt=\"二妹法核心卡\" loading=\"lazy\" decoding=\"async\"><span class=\"archetype-tag-body\"><b>二妹法</b><em>5套 (45.5%)</em><span>点击查看卡组详情</span></span></a><a class=\"archetype-tag\" href=\"decktypes/decktype-b9263fb83a8a.html?scope=2026%2F11%2F27\" style=\"border-color:#9b59b6\"><img src=\"../../assets/cards/thumbs/BP06-SL08.jpg\" alt=\"学院法核心卡\" loading=\"lazy\" decoding=\"async\"><span class=\"archetype-tag-body\"><b>学院法</b><em>3套 (27.3%)</em><span>点击查看卡组详情</span></span></a><a class=\"archetype-tag\" href=\"decktypes/decktype-058fd7f22075.html?scope=2026%2F11%2F27\" style=\"border-color:#9b59b6\"><img src=\"../../assets/cards/thumbs/BP19-SL10.jpg\" alt=\"八狱法核心卡\" loading=\"lazy\" decoding=\"async\"><span class=\"archetype-tag-body\"><b>八狱法</b><em>3套 (27.3%)</em><span>点击查看卡组详情</span></span></a></div>\n      </div>\n    </div>\n    <div class=\"class-section is-collapsed\" id=\"皇家护卫\">\n      <div class=\"class-header\" style=\"border-left:5px solid #3498db\">\n        <h2><span class=\"class-icon\">⚔️</span> 皇家护卫</h2>\n        <div class=\"class-stats\">\n          <span class=\"stat-pill\">19 套卡组</span>\n          <span class=\"stat-pill top10\">前10%: 8</span>\n          <span class=\"stat-pill percent\">8.8%</span>\n          <span class=\"stat-pill archetypes\">3 种卡组</span>\n          <button class=\"toggle-btn\" type=\"button\" aria-expanded=\"false\">展开</button>\n        </div>\n      </div>\n      <div class=\"class-content\">\n        <div class=\"archetype-summary\"><a class=\"archetype-tag\" href=\"decktypes/decktype-593b0d7a6099.html?scope=2026%2F11%2F27\" style=\"border-color:#3498db\"><img src=\"../../assets/cards/thumbs/BP21-SL08.jpg\" alt=\"雷维翁皇核心卡\" loading=\"lazy\" decoding=\"async\"><span class=\"archetype-tag-body\"><b>雷维翁皇</b><em>15套 (78.9%)</em><span>点击查看卡组详情</span></span></a><a class=\"archetype-tag\" href=\"decktypes/decktype-bab8fae9b582.html?scope=2026%2F11%2F27\" style=\"border-color:#3498db\"><img src=\"../../assets/cards/thumbs/BP14-022.jpg\" alt=\"金币皇核心卡\" loading=\"lazy\" decoding=\"async\"><span class=\"archetype-tag-body\"><b>金币皇</b><em>3套 (15.8%)</em><span>点击查看卡组详情</span></span></a><a class=\"archetype-tag\" href=\"decktypes/decktype-2b0efb008539.html?scope=2026%2F11%2F27\" style=\"border-color:#3498db\"><img src=\"../../assets/cards/thumbs/BP09-106.jpg\" alt=\"天使皇核心卡\" loading=\"lazy\" decoding=\"async\"><span class=\"archetype-tag-body\"><b>天使皇</b><em>1套 (5.3%)</em><span>点击查看卡组详情</span></span></a></div>\n      </div>\n    </div>\n    <div class=\"class-section is-collapsed\" id=\"主教\">\n      <div class=\"class-header\" style=\"border-left:5px solid #f1c40f\">\n        <h2><span class=\"class-icon\">⛪</span> 主教</h2>\n        <div class=\"class-stats\">\n          <span class=\"stat-pill\">13 套卡组</span>\n          <span class=\"stat-pill top10\">前10%: 4</span>\n          <span class=\"stat-pill percent\">6.0%</span>\n          <span class=\"stat-pill archetypes\">4 种卡组</span>\n          <button class=\"toggle-btn\" type=\"button\" aria-expanded=\"false\">展开</button>\n        </div>\n      </div>\n      <div class=\"class-content\">\n        <div class=\"archetype-summary\"><a class=\"archetype-tag\" href=\"decktypes/decktype-75396de72bcf.html?scope=2026%2F11%2F27\" style=\"border-color:#f1c40f\"><img src=\"../../assets/cards/thumbs/BP15-SL26.jpg\" alt=\"守护教核心卡\" loading=\"lazy\" decoding=\"async\"><span class=\"archetype-tag-body\"><b>守护教</b><em>8套 (61.5%)</em><span>点击查看卡组详情</span></span></a><a class=\"archetype-tag\" href=\"decktypes/decktype-da0c322184a8.html?scope=2026%2F11%2F27\" style=\"border-color:#f1c40f\"><img src=\"../../assets/cards/thumbs/BP15-SL24.jpg\" alt=\"控教核心卡\" loading=\"lazy\" decoding=\"async\"><span class=\"archetype-tag-body\"><b>控教</b><em>3套 (23.1%)</em><span>点击查看卡组详情</span></span></a><a class=\"archetype-tag\" href=\"decktypes/decktype-b9c3d7da07ee.html?scope=2026%2F11%2F27\" style=\"border-color:#f1c40f\"><img src=\"../../assets/cards/thumbs/PR-415.jpg\" alt=\"节奏教核心卡\" loading=\"lazy\" decoding=\"async\"><span class=\"archetype-tag-body\"><b>节奏教</b><em>1套 (7.7%)</em><span>点击查看卡组详情</span></span></a><a class=\"archetype-tag\" href=\"decktypes/decktype-754c9f89f7d7.html?scope=2026%2F11%2F27\" style=\"border-color:#f1c40f\"><img src=\"../../assets/cards/thumbs/BP18-100.jpg\" alt=\"耶拉教核心卡\" loading=\"lazy\" decoding=\"async\"><span class=\"archetype-tag-body\"><b>耶拉教</b><em>1套 (7.7%)</em><span>点击查看卡组详情</span></span></a></div>\n      </div>\n    </div>\n    <div class=\"class-section is-collapsed\" id=\"梦魇\">\n      <div class=\"class-header\" style=\"border-left:5px solid #2c3e50\">\n        <h2><span class=\"class-icon\">💀</span> 梦魇</h2>\n        <div class=\"class-stats\">\n          <span class=\"stat-pill\">8 套卡组</span>\n          <span class=\"stat-pill top10\">前10%: 1</span>\n          <span class=\"stat-pill percent\">3.7%</span>\n          <span class=\"stat-pill archetypes\">2 种卡组</span>\n          <button class=\"toggle-btn\" type=\"button\" aria-expanded=\"false\">展开</button>\n        </div>\n      </div>\n      <div class=\"class-content\">\n        <div class=\"archetype-summary\"><a class=\"archetype-tag\" href=\"decktypes/decktype-f0af484e4c57.html?scope=2026%2F11%2F27\" style=\"border-color:#2c3e50\"><img src=\"../../assets/cards/thumbs/PR-310.jpg\" alt=\"哥布林梦核心卡\" loading=\"lazy\" decoding=\"async\"><span class=\"archetype-tag-body\"><b>哥布林梦</b><em>5套 (62.5%)</em><span>点击查看卡组详情</span></span></a><a class=\"archetype-tag\" href=\"decktypes/decktype-71c5492994cc.html?scope=2026%2F11%2F27\" style=\"border-color:#2c3e50\"><img src=\"../../assets/cards/thumbs/BP14-SL16.jpg\" alt=\"永火梦核心卡\" loading=\"lazy\" decoding=\"async\"><span class=\"archetype-tag-body\"><b>永火梦</b><em>3套 (37.5%)</em><span>点击查看卡组详情</span></span></a></div>\n      </div>\n    </div>\n    <div class=\"class-section is-collapsed\" id=\"精灵\">\n      <div class=\"class-header\" style=\"border-left:5px solid #27ae60\">\n        <h2><span class=\"class-icon\">🍃</span> 精灵</h2>\n        <div class=\"class-stats\">\n          <span class=\"stat-pill\">5 套卡组</span>\n          <span class=\"stat-pill top10\">前10%: 2</span>\n          <span class=\"stat-pill percent\">2.3%</span>\n          <span class=\"stat-pill archetypes\">4 种卡组</span>\n          <button class=\"toggle-btn\" type=\"button\" aria-expanded=\"false\">展开</button>\n        </div>\n      </div>\n      <div class=\"class-content\">\n        <div class=\"archetype-summary\"><a class=\"archetype-tag\" href=\"decktypes/decktype-44ce1ca73386.html?scope=2026%2F11%2F27\" style=\"border-color:#27ae60\"><img src=\"../../assets/cards/thumbs/BP20-SL01.jpg\" alt=\"猎人妖核心卡\" loading=\"lazy\" decoding=\"async\"><span class=\"archetype-tag-body\"><b>猎人妖</b><em>2套 (40.0%)</em><span>点击查看卡组详情</span></span></a><a class=\"archetype-tag\" href=\"decktypes/decktype-217b5e054fbc.html?scope=2026%2F11%2F27\" style=\"border-color:#27ae60\"><img src=\"../../assets/cards/thumbs/BP16-SL01.jpg\" alt=\"妖精妖核心卡\" loading=\"lazy\" decoding=\"async\"><span class=\"archetype-tag-body\"><b>妖精妖</b><em>1套 (20.0%)</em><span>点击查看卡组详情</span></span></a><a class=\"archetype-tag\" href=\"decktypes/decktype-4347111b0e67.html?scope=2026%2F11%2F27\" style=\"border-color:#27ae60\"><img src=\"../../assets/cards/thumbs/BP19-008.jpg\" alt=\"人偶妖核心卡\" loading=\"lazy\" decoding=\"async\"><span class=\"archetype-tag-body\"><b>人偶妖</b><em>1套 (20.0%)</em><span>点击查看卡组详情</span></span></a><a class=\"archetype-tag\" href=\"decktypes/decktype-826de03f0f61.html?scope=2026%2F11%2F27\" style=\"border-color:#27ae60\"><img src=\"../../assets/cards/thumbs/ECP02-SL04.jpg\" alt=\"连击妖核心卡\" loading=\"lazy\" decoding=\"async\"><span class=\"archetype-tag-body\"><b>连击妖</b><em>1套 (20.0%)</em><span>点击查看卡组详情</span></span></a></div>\n      </div>\n    </div>\n    <div class=\"class-section is-collapsed\" id=\"公主连结ReDive\">\n      <div class=\"class-header\" style=\"border-left:5px solid #e91e63\">\n        <h2><span class=\"class-icon\">💎</span> 公主连结Re:Dive</h2>\n        <div class=\"class-stats\">\n          <span class=\"stat-pill\">2 套卡组</span>\n          <span class=\"stat-pill top10\">前10%: 0</span>\n          <span class=\"stat-pill percent\">0.9%</span>\n          <span class=\"stat-pill archetypes\">2 种卡组</span>\n          <button class=\"toggle-btn\" type=\"button\" aria-expanded=\"false\">展开</button>\n        </div>\n      </div>\n      <div class=\"class-content\">\n        <div class=\"archetype-summary\"><a class=\"archetype-tag\" href=\"decktypes/decktype-deb2d8e95565.html?scope=2026%2F11%2F27\" style=\"border-color:#e91e63\"><img src=\"../../assets/cards/thumbs/CP04-SP02.jpg\" alt=\"法术PCR核心卡\" loading=\"lazy\" decoding=\"async\"><span class=\"archetype-tag-body\"><b>法术PCR</b><em>1套 (50.0%)</em><span>点击查看卡组详情</span></span></a><a class=\"archetype-tag\" href=\"decktypes/decktype-bfb6320cd8c6.html?scope=2026%2F11%2F27\" style=\"border-color:#e91e63\"><img src=\"../../assets/cards/thumbs/PR-505.jpg\" alt=\"跳费PCR核心卡\" loading=\"lazy\" decoding=\"async\"><span class=\"archetype-tag-body\"><b>跳费PCR</b><em>1套 (50.0%)</em><span>点击查看卡组详情</span></span></a></div>\n      </div>\n    </div>",
    "nav_links": "<a href=\"#碧蓝幻想\">🐲 碧蓝幻想</a><a href=\"#龙族\">🐉 龙族</a><a href=\"#巫师\">🔮 巫师</a><a href=\"#皇家护卫\">⚔️ 皇家护卫</a><a href=\"#主教\">⛪ 主教</a><a href=\"#梦魇\">💀 梦魇</a><a href=\"#精灵\">🍃 精灵</a><a href=\"#公主连结ReDive\">💎 公主连结Re:Dive</a>"
  }
};
  var currentScopeKey = 'total';
  // ===== 饼图：实心饼 + 每个扇区用「该类型的代表卡插画」铺满 =====
  // 几何参数必须与 series.pie 的 radius/center 保持一致。
  var PIE_OUTER = 0.60, PIE_CX = 0.50, PIE_CY = 0.50;

  // 图片路径基准：按 charts.js 自身位置换算到「站点根」，再拼 ../../assets/cards/。
  // 原因：ECharts 渲染 SVG <image> 时不会沿用页面的相对路径规则，
  // 数据里 "../../assets/cards/X.jpg" 会被解析错（实测丢层级）。
  //
  // 目录关系（发布后）：
  //   site/versions/BPxx/assets/charts.js   ← 脚本本身
  //   site/../../assets/cards/arts/               ← 饼图扇区填充用（400x400 插画）
  //   site/../../assets/cards/thumbs/             ← 小圆头像（其他处仍在用）
  // 所以：charts.js → 上三层 = site/ → ../../assets/cards/arts/X.jpg
  var ARTS_BASE = (function() {
    try {
      var scripts = document.getElementsByTagName('script');
      for (var i = 0; i < scripts.length; i++) {
        var src = scripts[i].getAttribute('src') || '';
        if (src.indexOf('charts.js') >= 0) {
          return new URL('../../../assets/cards/arts/', new URL(src, location.href)).href;
        }
      }
    } catch (e) {}
    return new URL('../../../assets/cards/arts/', location.href).href;
  })();

  function artUrl(p) {
    var no = p ? String(p).split('/').pop().replace(/.(png|jpeg|jpg)$/i, '') : '';
    if (!no) return '';
    try { return new URL(no + '.jpg', ARTS_BASE).href; }
    catch (e) { return '../../../assets/cards/arts/' + no + '.jpg'; }
  }

  // 「Others（其他）」扇区没有对应卡牌，用一张自定义素材图。
  // 源图 = ../../assets/cards/others_source.jpg，由 make_pie_arts.py 裁成 600x600 的
  // arts/_others.jpg（cover 裁切，不变形）。换图只需替换源图后重跑该脚本。
  var OTHERS_ART_NO = '_others';

  function polarPt(cx, cy, r, deg) {
    var a = deg * Math.PI / 180;
    return [cx + r * Math.cos(a), cy + r * Math.sin(a)];
  }

  // 扇形包围盒（含圆心与弧上采样点），用于把插画「铺满」该扇区
  function sliceBBox(cx, cy, R, a0, a1) {
    var xs = [cx], ys = [cy];
    var step = Math.max(1, (a1 - a0) / 24);
    for (var a = a0; a <= a1 + 0.001; a += step) {
      var p = polarPt(cx, cy, R, a);
      xs.push(p[0]); ys.push(p[1]);
    }
    var pe = polarPt(cx, cy, R, a1);
    xs.push(pe[0]); ys.push(pe[1]);
    var minx = Math.min.apply(null, xs), maxx = Math.max.apply(null, xs);
    var miny = Math.min.apply(null, ys), maxy = Math.max.apply(null, ys);
    return { cx: (minx + maxx) / 2, cy: (miny + maxy) / 2, w: maxx - minx, h: maxy - miny };
  }

  // ── 饼图卡图预加载 ────────────────────────────────────────────
  // 踩过的坑（2026-10-26）：graphic 里塞 image 后，ECharts 是异步去加载的，
  // 加载完**不会自动重绘**。网络慢时（国内访问 GitHub Pages 常见 20~30 秒），
  // 扇区早就画完了、图还没到，于是整片饼图是空的，只有 resize 才会补上。
  // 这里的做法：
  //   1) 先把所有要用的图预加载一遍
  //   2) 每加载完一张就合并触发一次重绘（防抖），加载完就不用再重绘了
  //   3) 真加载失败的记进 ART_FAILED，之后该扇区改用纯色扇形兜底，不再是空洞
  var ART_STATE = {};   // url -> 'loading' | 'ok' | 'fail'

  function artState(url) { return ART_STATE[url] || ''; }

  // 单个 URL 的加载：失败/超时都重试，最多 3 次。
  // 为什么要重试：GitHub Pages 的 CDN 在部分网络下会随机把单个请求挂住
  // 20~40 秒甚至直接 ERR_HTTP2_PROTOCOL_ERROR（实测 BP22 的 59 张图里 26 张这样）。
  // 重试时加 cache-busting 参数，避免命中那条坏连接留下的缓存。
  function preloadArt(url, onSettle) {
    if (!url || ART_STATE[url]) { if (onSettle) onSettle(); return; }
    ART_STATE[url] = 'loading';

    var attempt = 0;
    var MAX = 3;

    function tryLoad() {
      attempt++;
      var bust = attempt === 1 ? url : (url + (url.indexOf('?') >= 0 ? '&' : '?') + 'retry=' + attempt);
      var img = new Image();
      var settled = false;

      var timer = setTimeout(function() {
        if (settled) return;
        settled = true;
        retryOrGiveUp();
      }, 12000);

      img.onload = function() {
        if (settled) return;
        settled = true;
        clearTimeout(timer);
        ART_STATE[url] = (img.naturalWidth > 0) ? 'ok' : 'fail';
        if (onSettle) onSettle();
      };
      img.onerror = function() {
        if (settled) return;
        settled = true;
        clearTimeout(timer);
        retryOrGiveUp();
      };

      function retryOrGiveUp() {
        if (attempt < MAX) {
          setTimeout(tryLoad, 500 * attempt);   // 退避后重试
          return;
        }
        ART_STATE[url] = 'fail';
        if (onSettle) onSettle();
      }

      img.src = bust;
    }

    tryLoad();
  }

  // 兜底色板：图没加载出来时的占位扇形，避免看起来像「缺图」
  var PIE_FALLBACK_COLORS = [
    '#2f4858', '#33658a', '#86bbd8', '#758e4f', '#f6ae2d',
    '#f26419', '#b13c53', '#6a4c93', '#1982c4', '#4a7c59',
    '#8d6a9f', '#c14953', '#357266', '#7b6d8d', '#a3b565'
  ];

  function buildPieCardGraphics(data, W, H) {
    if (!W || !H || !data || !data.length) return [];
    var total = 0;
    for (var i = 0; i < data.length; i++) total += Number(data[i].value) || 0;
    if (!total) return [];

    var cx = W * PIE_CX, cy = H * PIE_CY;
    var R = Math.min(W, H) / 2 * PIE_OUTER;

    var out = [];
    var acc = -90;                          // ECharts 饼图从 12 点方向开始、顺时针
    for (var j = 0; j < data.length; j++) {
      var d = data[j];
      var v = Number(d.value) || 0;
      if (!v) continue;
      var span = v / total * 360;
      var url = d.image ? artUrl(d.image) : artUrl(OTHERS_ART_NO);
      if (!url) { acc += span; continue; }

      // 按该扇区的包围盒铺满（cover），略微放大避免边缘露底
      var bb = sliceBBox(cx, cy, R, acc, acc + span);
      var size = Math.max(bb.w, bb.h) * 1.06;
      if (!(size > 0)) { acc += span; continue; }
      var left = bb.cx - size / 2, top = bb.cy - size / 2;

      var sectorShape = {
        // 扇形裁剪。两个坑（都已踩过）：
        //   1) r0 不能为 0，否则 ECharts 内部构造报错 "e is not a constructor"
        //   2) clipPath 是「图片元素的局部坐标系」，圆心要换算成 (cx-left, cy-top)
        cx: cx - left, cy: cy - top, r0: 0.01, r: R,
        startAngle: acc * Math.PI / 180,
        endAngle: (acc + span) * Math.PI / 180,
        clockwise: true
      };

      // 只要图还没确认加载好，就先用兜底色把扇区填满，
      // 这样无论网络多慢，饼图看起来都是完整的；图到货后重绘会替换成真图。
      if (artState(url) !== 'ok') {
        // 图片确定加载失败：用纯色扇形兜底，至少形状和标签是对的
        out.push({
          type: 'sector',
          shape: {
            cx: cx, cy: cy, r0: 0.01, r: R,
            startAngle: acc * Math.PI / 180,
            endAngle: (acc + span) * Math.PI / 180,
            clockwise: true
          },
          style: { fill: PIE_FALLBACK_COLORS[j % PIE_FALLBACK_COLORS.length] },
          z: 5,
          silent: true
        });
        acc += span;
        continue;
      }

      out.push({
        type: 'image',
        left: left,
        top: top,
        style: { image: url, width: size, height: size },
        clipPath: { type: 'sector', shape: sectorShape },
        z: 5,
        silent: true
      });
      acc += span;
    }
    return out;
  }

  // 把 graphic 列表整理成 eCharts 可接受的结构（去掉内部标记字段）
  function sanitizeGraphics(list) {
    return (list || []).map(function(g) {
      var o = {
        type: g.type,
        left: g.left,
        top: g.top,
        style: g.style,
        clipPath: g.clipPath,
        z: g.z,
        silent: g.silent
      };
      // 纯色兜底扇形用的是 sector 图元，它的几何在 shape 上
      if (g.shape) o.shape = g.shape;
      return o;
    });
  }

  function makePie(id, data, title) {
    var el = document.getElementById(id);
    if (!el || !window.echarts) return;
    var chart = echarts.init(el, null, { renderer: 'svg' });
    var currentData = data || [];

    // 从图表「当前」的 series 数据里取，避免闭包拿到初始化时的空数组
    function readSeriesData() {
      try {
        var opt = chart.getOption();
        if (opt && opt.series && opt.series[0] && opt.series[0].data) {
          return opt.series[0].data;
        }
      } catch (e) {}
      return currentData;
    }

    function refreshGraphics() {
      var d = readSeriesData() || [];
      var g = sanitizeGraphics(buildPieCardGraphics(d, chart.getWidth(), chart.getHeight()));
      // 必须 replaceMerge：默认 merge 模式下，graphic 里图片 URL 没变时
      // ECharts 认为没有变化、不会重新渲染，图片就永远补不上去（踩过）。
      try {
        chart.setOption({ graphic: g }, { replaceMerge: ['graphic'], lazyUpdate: false });
      } catch (e) {
        chart.setOption({ graphic: g });
      }
    }

    // 预加载该饼图用到的所有卡图，任意一张加载完就合并重绘一次；
    // 全部落定后再补一次，确保图片能落到扇区上（否则慢网下会一直是空的）。
    var redrawTimer = null;
    function scheduleRedraw() {
      if (redrawTimer) return;
      redrawTimer = setTimeout(function() {
        redrawTimer = null;
        try { refreshGraphics(); } catch (e) {}
      }, 120);
    }
    function preloadPieArts() {
      var d = readSeriesData() || [];
      var urls = [];
      for (var i = 0; i < d.length; i++) {
        var u = d[i] && d[i].image ? artUrl(d[i].image) : artUrl(OTHERS_ART_NO);
        if (u) urls.push(u);
      }
      var remaining = 0;
      urls.forEach(function(u) {
        if (artState(u)) return;             // 已加载/失败过，不重复
        remaining++;
        preloadArt(u, function() {
          remaining--;
          scheduleRedraw();                  // 每张到货都重绘一次
        });
      });
      // 已经全部就绪：直接重绘一次，把「迟到」的图补上
      if (!remaining) scheduleRedraw();
    }

    chart.setOption({
      animation: false,
      tooltip: { trigger: 'item', appendToBody: true, formatter: function(p) { return p.name + '<br/>数量：' + p.value + ' 套<br/>占比：' + p.percent + '%'; } },
      // 图例关掉：扇区上已有标签，且实心饼用图铺满后图例的色块对不上
      legend: { show: false },
      series: [{
        name: title,
        type: 'pie',
        // 实心饼（原来 38%~68% 的环已改为 0~60%，扇区里铺卡图）
        radius: ['0%', (PIE_OUTER * 100) + '%'],
        center: [(PIE_CX * 100) + '%', (PIE_CY * 100) + '%'],
        avoidLabelOverlap: true,
        // 扇区本身透明，只留描边；卡图由 graphic 铺在下面
        itemStyle: { color: 'rgba(0,0,0,0)', borderColor: 'rgba(255,255,255,0.25)', borderWidth: 2 },
        labelLine: { show: true, length: 16, length2: 20, lineStyle: { color: 'rgba(255,255,255,0.5)' } },
        label: {
          show: true,
          color: '#e8eef8',
          formatter: '{b} {c}',
          fontSize: 12
        },
        data: currentData
      }]
    });
    refreshGraphics();
    // 立刻预热卡图：加载完一张就重绘一次，避免慢网下扇区空白
    preloadPieArts();
    // 供 updateChart 在切换统计范围后重建卡图
    chart.__pieData = currentData;
    chart.__refreshPieCards = function() {
      currentData = chart.__pieData || currentData;
      refreshGraphics();
      preloadPieArts();
    };
    chart.on('click', function(params) {
      if (params.data && params.data.link) {
        try {
          sessionStorage.setItem('sve_report_return', JSON.stringify({
            y: window.scrollY || document.documentElement.scrollTop || 0,
            sectionId: '',
            t: Date.now()
          }));
          sessionStorage.setItem('sve_scope', currentScopeKey);
        } catch (error) {}
        window.location.href = scopedHref(params.data.link, currentScopeKey);
      }
    });
    window.addEventListener('resize', function() {
      chart.resize();
      chart.__refreshPieCards();
    });
    return chart;
  }
  var top1ClassChart = makePie('chart-top1-class', [], '冠军卡组职业分布（Top1）');
  var top8ClassChart = makePie('chart-top8-class', [], '上位卡组职业分布');
  var typeDistributionChart = makePie('chart-type-distribution', [], '上位卡组类型分布');
  var top1TypeDistributionChart = makePie('chart-top1-type-distribution', [], 'Top1卡组类型分布');
  function escapeHtml(value) {
    return String(value == null ? '' : value)
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;');
  }
  function scopedHref(href, scopeKey) {
    if (!href || scopeKey === 'total' || href.indexOf('?scope=') >= 0) return href;
    return href + (href.indexOf('?') >= 0 ? '&' : '?') + 'scope=' + encodeURIComponent(scopeKey);
  }
  function withScopedLinks(items, scopeKey) {
    return (items || []).map(function(item) {
      var copy = {};
      Object.keys(item || {}).forEach(function(key) { copy[key] = item[key]; });
      if (copy.link) copy.link = scopedHref(copy.link, scopeKey);
      return copy;
    });
  }
  function setText(id, value) {
    var el = document.getElementById(id);
    if (el) el.textContent = value;
  }
  function setHtml(id, value) {
    var el = document.getElementById(id);
    if (el) el.innerHTML = value;
  }
  function updateChart(chart, data) {
    if (!chart) return;
    var d = data || [];
    // 记录当前数据，供卡图重建使用
    chart.__pieData = d;
    chart.setOption({ series: [{ data: d }] });
    if (chart.__refreshPieCards) chart.__refreshPieCards();
  }
  function updateScope(scope) {
    if (!scope) return;
    currentScopeKey = scope.key || 'total';
    setText('summary-events', scope.event_count || 0);
    setText('summary-top8', scope.top8_count || 0);
    setText('popular-title', currentScopeKey === 'total' ? '上位卡组类型（全部）' : '上位卡组类型（' + scope.label + '）');
    setText('desc-top1-class', '统计范围：' + scope.label + '，名次为1的 ' + (scope.top1_count || 0) + ' 套卡组。');
    setText('desc-top8-class', '统计范围：' + scope.label + '，上位的 ' + (scope.top8_count || 0) + ' 套卡组。');
    setText('desc-type-distribution', '统计范围：' + scope.label + '，上位的 ' + (scope.top8_count || 0) + ' 套卡组；占比小于 4% 的类型合并为 Others。Others 合计 ' + (scope.type_other_count || 0) + ' 套，包含 ' + (scope.type_other_types || 0) + ' 个卡组类型。');
    setText('desc-top1-type-distribution', '统计范围：' + scope.label + '，冠军卡组共 ' + (scope.top1_count || 0) + ' 套；占比小于 4% 的类型合并为 Others。Others 合计 ' + (scope.top1_type_other_count || 0) + ' 套，包含 ' + (scope.top1_type_other_types || 0) + ' 个卡组类型。');
    updateChart(top1ClassChart, scope.top1_class_distribution || []);
    updateChart(top8ClassChart, scope.top8_class_distribution || []);
    updateChart(typeDistributionChart, withScopedLinks(scope.type_distribution || [], currentScopeKey));
    updateChart(top1TypeDistributionChart, withScopedLinks(scope.top1_type_distribution || [], currentScopeKey));
    setHtml('top1-type-others-list', scope.top1_type_others_html || '<span class="others-empty">无</span>');
    setHtml('popular-rows', scope.popular_rows || '<tr><td colspan="5" style="text-align:center;color:#8899aa">该范围暂无上位卡组类型数据</td></tr>');
    setHtml('class-sections', scope.class_sections || '');
    setHtml('nav-links', (scope.nav_links || '') + '<a href="#pie-charts">饼图</a><a href="#popular">上位卡组类型</a><a href="tier.html">卡组梯度表</a>');
    try { sessionStorage.setItem('sve_scope', currentScopeKey); } catch (error) {}
    if (window.sveBindCollapsibles) window.sveBindCollapsibles();
  }
  function setupScopeSelector() {
    var select = document.getElementById('scope-select');
    if (!select || !weeklyData.length) return;
    select.innerHTML = weeklyData.map(function(scope) {
      return '<option value="' + escapeHtml(scope.key) + '">' + escapeHtml(scope.label) + '</option>';
    }).join('');
    var params = new URLSearchParams(window.location.search || '');
    var initial = params.get('scope');
    if (!initial) {
      try { initial = sessionStorage.getItem('sve_scope') || 'total'; } catch (error) { initial = 'total'; }
    }
    if (!scopeData[initial]) initial = 'total';
    select.value = initial;
    select.addEventListener('change', function() {
      updateScope(scopeData[select.value] || scopeData.total);
      if (history && history.replaceState) {
        history.replaceState(null, '', window.location.pathname + '?scope=' + encodeURIComponent(select.value));
      }
    });
    updateScope(scopeData[select.value] || scopeData.total);
  }
  setupScopeSelector();
})();