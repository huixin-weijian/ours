/**
 * Ours — 个人内容配置文件
 * 以后随时可以直接编辑这个文件，替换成你们真实的纪念日、回忆、照片、心愿与书信。
 */
window.OURS_DATA = {
  // 在一起的起始日期（格式：YYYY-MM-DDTHH:mm:ss）
  anniversaryDate: '2024-05-20T00:00:00',
  anniversaryLabel: 'Since May 20, 2024',
  subtitleCn: '把两个人走过的四季、看过的海、和未完待续的心愿，安放进这本缓慢翻页的册子里。',
  subtitleEn: 'A quiet archive of shared seasons, small rituals, and the days still ahead.',

  // 回忆时间轴
  chapters: [
    {
      date: '2024 · 春末',
      category: 'milestone',
      categoryLabel: '里程碑',
      location: '初次相遇',
      title: '故事从一杯慢慢变凉的咖啡开始',
      story: '原本只是普通的一个下午，聊着聊着窗外的光就斜了下来。后来回想起来，很多长久的故事，开头都安静得像一阵晚风。'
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
      title: '在互联网上拥有了属于我们的第一间小屋',
      story: '把各自的独立空间和共同的记忆连在一起。未来还会有很多页空白，等着我们慢慢写满。'
    }
  ],

  // 胶片记忆墙（把照片放到 assets/ 目录后修改路径即可）
  gallery: [
    {
      src: './assets/hero.jpg',
      title: '午后两杯手冲',
      date: '2024.05',
      location: '窗边木桌',
      caption: '阳光正好落在摊开的笔记本上，两个杯子都还冒着热气。',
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

  // 共同心愿清单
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

  // 彼此之间的来信（每一封都会展示为一个带火漆印的实体信封，点击拆封阅读）
  // direction 可选值：'weijian-to-huixin' | 'huixin-to-weijian' | 'together'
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
      title: '第一封寄给午后的慢信',
      date: '2024.05.20',
      location: '窗边咖啡馆 · 晴',
      salutation: 'Dear Huixin,',
      paragraphs: [
        '谢谢你把生活里那么多细腻的光影带到我身边。以前总觉得日子过得很快，和你在一起之后，才发现一杯咖啡、一阵晚风、一次漫无目的的散步，都可以被拉得很长很温柔。',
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
      title: '关于银杏与秋日漫步的备忘',
      date: '2024.11.09',
      location: '老城石板路 · 微凉',
      salutation: 'Dear Huixin,',
      paragraphs: [
        '秋天的风一吹起来，就会想起我们推着单车走过的那条银杏街。落叶踩上去有轻微的沙沙声，街角咖啡馆飘出来的烘焙香气刚好把空气捂暖。',
        '很多年后也许会记不清那天具体聊了什么，但一定会记得回头看你时，阳光正好落在你肩上的那个瞬间。'
      ],
      ps: '',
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
      title: '封存于 2026 的时间胶囊',
      date: '2026.12.09',
      location: 'huixin-weijian.github.io',
      salutation: 'To Our Future Selves,',
      paragraphs: [
        '当某一天你们重新拆开这封信，也许照片墙已经翻了好多页，这个信箱里也早已装满了新的邮戳和字句。',
        '无论那时的生活有多忙碌，别忘了偶尔停下来泡两杯热饮，重新读一读这些最初寄出的信——记得你们一直都很珍惜彼此。'
      ],
      ps: 'P.S. 记得看看那时候，我们是不是已经换上专属独立域名了。',
      signature: '—— Huixin & Weijian'
    }
  ]
};
