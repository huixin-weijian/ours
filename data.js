/**
 * Ours — 个人内容总配置文件
 * 以后随时可以直接修改这个文件，替换成你们真实的纪念日、足迹、照片、心愿、歌单、来信与悄悄话。
 */
window.OURS_DATA = {
  // 1. 在一起的起始日期（格式：YYYY-MM-DDTHH:mm:ss）
  anniversaryDate: '2024-05-20T00:00:00',
  anniversaryLabel: 'Since May 20, 2024',
  subtitleCn: '把两个人走过的四季、看过的海、和未完待续的心愿，安放进这本晴朗翻页的册子里。',
  subtitleEn: 'A sunlit archive of shared seasons, small rituals, and every horizon ahead.',

  // 2. 纪念日与节日自动彩蛋（每年到这一天打开网站会自动飘落彩带并弹出横幅）
  // monthDay 格式：'MM-DD'
  specialDates: [
    { monthDay: '05-20', title: '周年纪念日快乐 ✨', message: '又一起走过晴朗的一年，愿往后四季都温柔明亮。' },
    { monthDay: '01-01', title: '新年快乐 🎉', message: '新的一岁，继续牵着手去收集更多风景吧。' },
    { monthDay: '02-14', title: '情人节快乐 💌', message: '信箱里也许藏着一封写给你的新信哦。' }
    // 可以在这里继续添加彼此的生日：
    // { monthDay: '08-18', title: '祝慧欣生日快乐 🎂', message: '愿你永远自在明朗，万事胜意。' },
    // { monthDay: '11-05', title: '祝伟健生日快乐 🎂', message: '愿你永远保持热爱与好奇心。' }
  ],

  // 3. 迷你黑胶唱片机歌单
  // 如果你有自己的 MP3 文件，放到 assets/ 目录后填写 src: './assets/你的歌.mp3'；
  // src 留空时，会自动播放内置的温柔 Lo-Fi 钢琴/八音盒旋律！
  playlist: [
    {
      title: '夏日海风 · Coastal Breeze',
      artist: 'Built-in Lo-Fi Piano',
      synthTheme: 'breeze',
      src: ''
    },
    {
      title: '午后冰美式 · Sunny Terrace',
      artist: 'Built-in Warm Chimes',
      synthTheme: 'terrace',
      src: ''
    },
    {
      title: '晚风与灯塔 · Twilight Harbor',
      artist: 'Built-in Music Box',
      synthTheme: 'harbor',
      src: ''
    }
  ],

  // 4. 回忆时间轴
  chapters: [
    {
      date: '2024 · 春末',
      category: 'milestone',
      categoryLabel: '里程碑',
      location: '初次相遇',
      title: '故事从两杯慢慢融化的冰咖啡开始',
      story: '原本只是普通的一个下午，聊着聊着窗外的光就变得很柔和。后来回想起来，很多长久的故事，开头都轻快得像一阵海风。'
    },
    {
      date: '2024 · 盛夏',
      category: 'travel',
      categoryLabel: '旅行',
      location: '海边露台',
      title: '第一次一起看日落沉进海平面',
      story: '亚麻窗帘被海风轻轻吹起，远处的潮声很有节奏。我们什么计划也没做，只在露台上坐着，把整个傍晚都看完了。'
    },
    {
      date: '2024 · 深秋',
      category: 'daily',
      categoryLabel: '日常',
      location: '银杏长街',
      title: '推着单车走过落满银杏叶的石板路',
      story: '阳光穿过金黄的树梢洒在街角咖啡馆的石墙上。原来最让人念念不忘的，不是多远的目的地，而是走得很慢的那个下午。'
    },
    {
      date: '2025 · 冬夜',
      category: 'daily',
      categoryLabel: '日常',
      location: '家里窗边',
      title: '点起一支蜂蜡烛的蓝调晚餐',
      story: '窗外是渐深的冬日蓝调，屋里是刚烤好的欧包和温热的汤。寻常的一顿晚饭，因为有人坐在对面，就有了仪式感。'
    },
    {
      date: '2026 · 此刻',
      category: 'milestone',
      categoryLabel: '里程碑',
      location: 'huixin-weijian.github.io',
      title: '在互联网上拥有了属于我们的晴朗小屋',
      story: '把各自的独立空间和共同的记忆连在一起。未来还会有很多页空白，等着我们慢慢写满。'
    }
  ],

  // 5. 双人足迹地图（坐标系为地图 SVG 800x500；status: 'visited' 已点亮 | 'planned' 计划去）
  footprints: [
    {
      id: 'shanghai',
      name: '上海',
      en: 'Shanghai',
      x: 598,
      y: 288,
      status: 'visited',
      date: '2024.05',
      photo: './assets/hero.jpg',
      note: '阳光穿过梧桐树影的街角、两杯冰拿铁，还有许多一起散步的傍晚。'
    },
    {
      id: 'hangzhou',
      name: '杭州',
      en: 'Hangzhou',
      x: 576,
      y: 309,
      status: 'visited',
      date: '2024.11',
      photo: './assets/moment-autumn.jpg',
      note: '在秋天骑车穿过金色落叶街道，湖面的风清澈又温柔。'
    },
    {
      id: 'xiamen',
      name: '厦门',
      en: 'Xiamen',
      x: 562,
      y: 386,
      status: 'visited',
      date: '2024.08',
      photo: './assets/moment-sea.jpg',
      note: '沿着环岛路吹海风，在露台拱门下把整个黄昏看进眼睛里。'
    },
    {
      id: 'chengdu',
      name: '成都',
      en: 'Chengdu',
      x: 376,
      y: 306,
      status: 'visited',
      date: '2025.04',
      photo: './assets/moment-evening.jpg',
      note: '慢悠悠地喝茶、吃火锅、逛小店，把周末过成一首轻松的小诗。'
    },
    {
      id: 'dali',
      name: '大理',
      en: 'Dali',
      x: 322,
      y: 378,
      status: 'planned',
      date: '计划中 · 2027',
      photo: './assets/hero.jpg',
      note: '想一起租一辆小车环洱海，在苍山云影下喝一下午手冲。'
    },
    {
      id: 'kamakura',
      name: '镰仓 / 海边列车',
      en: 'Seaside Train',
      x: 718,
      y: 256,
      status: 'planned',
      date: '计划中 · 2027',
      photo: './assets/moment-sea.jpg',
      note: '坐着沿海岸线行驶的慢火车，听见叮叮当当的道口铃声。'
    }
  ],

  // 6. 胶片记忆墙
  gallery: [
    {
      src: './assets/hero.jpg',
      title: '晴朗露台与两杯冰拿铁',
      date: '2024.05',
      location: '海边木桌',
      caption: '海面闪着细碎的阳光，两杯冰咖啡和摊开的速写本刚刚好。',
      wide: true
    },
    {
      src: './assets/moment-sea.jpg',
      title: '拱门外的海风',
      date: '2024.08',
      location: '海岸露台',
      caption: '暮色把海水染成温柔的灰蓝，风里带着盐与橄榄树的气息。',
      wide: false
    },
    {
      src: './assets/moment-autumn.jpg',
      title: '金色银杏街角',
      date: '2024.11',
      location: '老城石板路',
      caption: '两辆单车靠在石墙边，落叶一路铺到巷子尽头。',
      wide: false
    },
    {
      src: './assets/moment-evening.jpg',
      title: '蓝调时刻的烛光晚餐',
      date: '2025.12',
      location: '家 · 餐桌',
      caption: '窗外天色沉下去，桌上的火光刚刚好照亮彼此。',
      wide: true
    }
  ],

  // 7. 共同心愿清单
  bucketList: [
    { id: 'wish-1', title: '一起在海边从黄昏坐到天黑', note: '不用赶行程，只听海浪', tag: '旅行', done: true },
    { id: 'wish-2', title: '搭建一个属于我们两个人的网站', note: 'huixin-weijian.github.io', tag: '里程碑', done: true },
    { id: 'wish-3', title: '在秋天骑车穿过一条落满银杏的街道', note: '顺路喝一杯热拿铁', tag: '日常', done: true },
    { id: 'wish-4', title: '坐一次沿海岸线行驶的慢火车', note: '选靠窗的座位拍一卷胶片', tag: '旅行', done: false },
    { id: 'wish-5', title: '亲手做一顿完整的周年纪念晚餐', note: '点上蜡烛，从头盘到甜点', tag: '日常', done: false },
    { id: 'wish-6', title: '去雪山脚下住一晚带壁炉的小木屋', note: '看一场安静的大雪', tag: '旅行', done: false },
    { id: 'wish-7', title: '一起把一卷 35mm 胶片拍完并亲手装册', note: '记录普通但发光的瞬间', tag: '创作', done: false },
    { id: 'wish-8', title: '拥有属于我们的独立域名（方案 C）', note: '把这间小屋搬进永久门牌号', tag: '里程碑', done: false }
  ],

  // 8. 周末约会抽签机（今天吃什么 / 去哪玩 / 宅家小确幸）
  dateIdeas: [
    { category: 'food', categoryLabel: '今天吃什么', title: '去吃一顿热气腾腾的寿喜锅', tip: '记得多点一份温泉蛋和乌冬面' },
    { category: 'food', categoryLabel: '今天吃什么', title: '找一家阳光好的 Brunch 小馆', tip: '各点一份不同的主菜交换着吃' },
    { category: 'food', categoryLabel: '今天吃什么', title: '逛夜市 & 各自挑三样最想吃的小吃', tip: '最后买两杯冰柠檬茶边走边喝' },
    { category: 'food', categoryLabel: '今天吃什么', title: '一起去超市买菜回家做双人意面', tip: '配上气泡水和小蜡烛，仪式感拉满' },
    { category: 'outing', categoryLabel: '周末去哪玩', title: '挑一条没走过的梧桐街 Citywalk', tip: '随手拍 10 张今天最喜欢的街景' },
    { category: 'outing', categoryLabel: '周末去哪玩', title: '去美术馆 / 摄影展逛一个下午', tip: '结束后在附近的咖啡店聊聊最喜欢的作品' },
    { category: 'outing', categoryLabel: '周末去哪玩', title: '带上垫子和水果去公园草坪晒太阳', tip: '吹吹风、听歌、什么都不急着做' },
    { category: 'outing', categoryLabel: '周末去哪玩', title: '临时买张短途高铁票去看半天海', tip: '说走就走的小逃离最解压' },
    { category: 'cozy', categoryLabel: '宅家小确幸', title: '客厅关灯投影看一部宫崎骏老电影', tip: '提前烤一盘脆脆的薯角当零食' },
    { category: 'cozy', categoryLabel: '宅家小确幸', title: '一起拼一幅 500 片的风景拼图', tip: '放着黑胶歌单，比赛谁先找到边角' },
    { category: 'cozy', categoryLabel: '宅家小确幸', title: '互相给对方画一张 3 分钟速写肖像', tip: '画完要认真签名收进我们的相册里' },
    { category: 'cozy', categoryLabel: '宅家小确幸', title: '给彼此写一封放进 Ours 信箱的新信', tip: '可以设置成明年今日解锁的时光胶囊' }
  ],

  // 9. 彼此之间的来信（支持普通信封 + 🔐 暗号信封 passcode + ⏳ 时光胶囊 unlockDate）
  // direction 可选：'weijian-to-huixin' | 'huixin-to-weijian' | 'together'
  letters: [
    {
      id: 'letter-01',
      number: '01',
      direction: 'weijian-to-huixin',
      from: 'Weijian',
      fromCn: '伟健',
      to: 'Huixin',
      toCn: '慧欣',
      seal: 'W',
      title: '第一封寄给晴朗午后的慢信',
      date: '2024.05.20',
      location: '窗边咖啡馆 · 晴',
      salutation: 'Dear Huixin,',
      paragraphs: [
        '谢谢你把生活里那么多明亮又细腻的光影带到我身边。以前总觉得日子过得很快，和你在一起之后，才发现一杯冰拿铁、一阵晚风、一次漫无目的的散步，都可以被拉得很长很开心。',
        '这个小小的信箱是我们留给彼此的第一页草稿。往后的日子里，无论去到哪座城市、经历什么季节，想说的话都可以折进信封里，慢慢寄给你。'
      ],
      ps: 'P.S. 下次去海边的时候，记得把那台胶片机也带上。',
      signature: '—— Weijian'
    },
    {
      id: 'letter-02',
      number: '02',
      direction: 'huixin-to-weijian',
      from: 'Huixin',
      fromCn: '慧欣',
      to: 'Weijian',
      toCn: '伟健',
      seal: 'H',
      title: '写于微风轻拂的傍晚',
      date: '2024.08.16',
      location: '海岸露台 · 晚风',
      salutation: 'Dear Weijian,',
      paragraphs: [
        '很喜欢和你并肩走在一起时的踏实感——既有各自专注的小世界，又有随时可以停靠的共同港湾。',
        '每次看见你认真折腾新想法的样子，都觉得很有生命力。希望我们永远保留对世界的好奇心，也保留对彼此的耐心，把清单上的心愿一件件打上勾。'
      ],
      ps: 'P.S. 今天的日落是温柔的粉橘色，刚好配这封信。',
      signature: '—— Huixin'
    },
    {
      id: 'letter-03',
      number: '03',
      direction: 'weijian-to-huixin',
      from: 'Weijian',
      fromCn: '伟健',
      to: 'Huixin',
      toCn: '慧欣',
      seal: 'W',
      title: '只写给你看的私密小纸条',
      date: '2024.11.09',
      location: '老城石板路 · 秋晴',
      passcode: '0520',
      passcodeHint: '提示：纪念日四位数字（示例暗号：0520）',
      salutation: 'My Secret Note to Huixin,',
      paragraphs: [
        '既然输入对了我们的专属暗号，这封信就只给你一个人看啦。',
        '其实每次骑车穿过银杏街、或者看你低头挑选小花的时候，我心里都会偷偷感叹：能遇到频率这么合拍的人，真的是一件超级幸运的事。以后也请继续多多指教呀！'
      ],
      ps: 'P.S. 这是一封示例暗号信，以后可以把真实暗号和悄悄话换成你们专属的秘密。',
      signature: '—— Weijian'
    },
    {
      id: 'letter-04',
      number: '04',
      direction: 'together',
      from: 'Huixin & Weijian',
      fromCn: '我们',
      to: 'Future Us',
      toCn: '未来的我们',
      seal: 'H&W',
      title: '寄往 2027 周年日的时光胶囊',
      date: '2026.12.09',
      location: 'huixin-weijian.github.io',
      unlockDate: '2027-05-20T00:00:00',
      salutation: 'To Our Future Selves,',
      paragraphs: [
        '当 2027 年的夏天如约而至，这枚时光胶囊终于自动解开火漆。打开它的这一刻，你们是不是正坐在某片阳光很好的海边，或者刚吃完一顿庆祝晚餐？',
        '看看足迹地图又多点亮了哪几座城市，心愿清单又勾掉了多少条——无论走了多远，都别忘了像今天一样，轻快、坦诚、彼此偏爱。'
      ],
      ps: 'P.S. 记得看看那时候，我们是不是已经换上专属独立域名了。',
      signature: '—— Huixin & Weijian'
    }
  ],

  // 10. 悄悄话留言墙初始便签
  whispers: [
    {
      id: 'w-1',
      author: 'weijian',
      authorCn: '伟健',
      mood: '☀️ 晴朗',
      date: '2026.12.09',
      text: '欢迎来到我们的新家！试着点一下右下角的小黑胶唱片，或者抽一张周末约会签吧～'
    },
    {
      id: 'w-2',
      author: 'huixin',
      authorCn: '慧欣',
      mood: '🌸 开心',
      date: '2026.12.09',
      text: '蓝天和蜜桃色配在一起好清爽！以后每次旅行回来都要在这里点亮一座新城市。'
    },
    {
      id: 'w-3',
      author: 'weijian',
      authorCn: '伟健',
      mood: '💌 期待',
      date: '2026.12.09',
      text: '信箱里藏了一封需要暗号才能拆开的信，还有一封寄给 2027 年的时光胶囊哦。'
    }
  ]
};
