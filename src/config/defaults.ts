import type { Config } from './types';

const MEET_DATE = '2016-09-01';
const FRIEND_DATE = '2017-06-18';

export const DEFAULT_CONFIG: Config = {
  nameA: '阿澄',
  nameB: '小汐',
  meetDate: MEET_DATE,
  friendDate: FRIEND_DATE,
  milestones: [
    { date: MEET_DATE, label: '初次相识', icon: '💧', story: '在图书馆同时伸手去够同一本书，抬头相视一笑。那天起，多了一个随时可以喊出来的人。' },
    { date: FRIEND_DATE, label: '成为挚友', icon: '🌊', story: '一场从傍晚聊到天亮的通宵，我们决定把彼此写进各自往后的人生。' },
    { date: '2018-07-21', label: '第一次看海', icon: '🏖️', story: '第一次一起去看海。浪把脚印抹平，又一遍遍送回来，像在说：来日方长。' },
    { date: '2021-06-30', label: '毕业不散', icon: '🎓', story: '在车站拥抱告别，各奔东西，说好每年至少见一次——后来真的没断过。' },
    { date: '2024-09-01', label: '十年之约', icon: '🐚', story: '相识十年，我们把写着心愿的瓶子埋进沙滩，约好下一个十年再来挖。' },
  ],
  quotes: [
    '海内存知己，天涯若比邻',
    '君子之交淡如水，清而长流',
    '相知无远近，万里尚为邻',
    '山河不足重，重在遇知己',
    '桃花潭水深千尺，不及汪伦送我情',
    '同声相应，同气相求',
    '愿岁并谢，与长友兮',
    '人生得一知己足矣',
    '与朋友交，言而有信',
    '流水不争先，争的是滔滔不绝',
    '各忙各的，也各自挂念',
    '山高水长，我们后会有期',
  ],
  music: {
    enabled: false,
    autoPlay: false,
    playMode: 'sequence',
    allowModeSwitch: true,
    startPolicy: 'first',
    volume: 0.7,
    rememberState: true,
    smartShuffleWindow: 3,
    tracks: [],
  },
  secretMessage: '谢谢你在。愿我们的友情像海：深而不语，久而不散。🌊',
  photos: [
    { url: 'https://images.unsplash.com/photo-1507525428034-b723cf961d3e?w=400&h=400&fit=crop', caption: '看海' },
    { url: 'https://images.unsplash.com/photo-1518837695005-2083093ee35b?w=400&h=400&fit=crop', caption: '浪花' },
    { url: 'https://images.unsplash.com/photo-1500530855697-b586d89ba3ee?w=400&h=400&fit=crop', caption: '同行' },
  ],
  googleAnalyticsId: '',
  siteUrl: 'https://friend.example.com',
  siteName: 'Friend Page',
  siteLocale: 'zh-CN',
  siteImage: '/og.png',
  siteLogo: '/og.png',
  seoDescription:
    '阿澄 与小汐 的专属友情页 · 相识于 2016，结伴于 2017，海内存知己，天涯若比邻。记录我们的同行时光、里程碑故事与纪念日倒计时。',
  shareTemplates: ['classic', 'minimal', 'wave'],
  statsMode: 'hybrid',
  stats: [
    { label: '一起看过的海', value: 6, icon: '🌊' },
    { label: '共同爱好', value: 9, icon: '🎧' },
    { label: '纪念日', value: 3, icon: '💙' },
  ],
  wishes: [
    { text: '一起去看一次极光', done: false },
    { text: '每年至少看一次海', done: true },
    { text: '合开一间小书店', done: false },
  ],
  timers: [
    { label: '相识时光', icon: '💧', date: MEET_DATE },
    { label: '结伴时光', icon: '🌊', date: FRIEND_DATE },
  ],
  letters: [
    {
      title: '写给你的第一封信',
      date: '2016-10-09',
      from: '小汐',
      to: '阿澄',
      summary: '那天在图书馆，你替我占了靠窗的位置。',
      text:
        '那天在图书馆，你替我占了靠窗的位置。\n'
        + '阳光落在书页上，我忽然觉得，原来有人等我，是这样一件安静的事。\n\n'
        + '后来我们走过很多地方，看过很多次海，我还是常常想起那个下午。\n'
        + '那时候我们都不太会说话，却把彼此写进了往后的人生里。\n\n'
        + '谢谢你，一直都在。',
      images: [
        { src: '/letters/sample-letter-1.png', alt: '手写信第一页' },
        { src: '/letters/sample-letter-2.png', alt: '手写信第二页' },
      ],
      audio: { src: '/letters/sample-reading.mp3', title: '示例朗读 · 请替换为你的录音' },
    },
    {
      title: '从海边寄出的明信片',
      date: '2018-07-24',
      from: '阿澄',
      to: '小汐',
      summary: '浪很大，风把信纸吹得哗哗响。',
      text:
        '浪很大，风把信纸吹得哗哗响。\n'
        + '我坐在防波堤上，想到你说过想听海。于是录了一段，连同这张明信片，一起寄给你。\n\n'
        + '等你来，我们再来看一次。',
      images: [{ src: '/letters/sample-postcard.png', alt: '海边寄来的明信片' }],
    },
  ],
  includeDefaultAnniversaries: false,
  anniversaries: [
    {
      label: '相识纪念日',
      icon: '💧',
      date: MEET_DATE,
      easterEggTemplates: {
        soon: '💧 距离我们的{displayLabel}还有{gap}天，浪花已经先到啦~',
        today: '💧 今天是我们的{displayLabel}，谢谢你还在。',
        celebrate: '{displayLabel}快乐！愿我们还能随时喊对方出来。',
      },
    },
    {
      label: '结伴纪念日',
      icon: '🌊',
      date: FRIEND_DATE,
      easterEggTemplates: {
        soon: '🌊 {gap}天后就是{displayLabel}，一起把今年也过成好故事~',
        today: '🌊 今天是我们的{displayLabel}，感谢一路同行！',
        celebrate: '{displayLabel}快乐！愿我们山高水长，各自精彩又彼此在场。',
      },
    },
    {
      label: '看海纪念日',
      icon: '🏖️',
      date: '2018-07-21',
      easterEggTemplates: {
        soon: '🏖️ 再过 {gap} 天就是{displayLabel}，今年去哪儿听浪？',
        today: '🏖️ 今天就是{displayLabel}，纪念我们的第一次远行！',
        celebrate: '{displayLabel}快乐，愿我们永远说走就走',
      },
    },
  ],
  anniversaryCountdownThreshold: 10,
  anniversarySortOrder: 'asc',
  loadingLabel: '正在为你准备...',
  defaultTheme: 'dark',
  sections: {
    todaySummary: true,
    stats: true,
    timeline: true,
    letters: true,
    timers: true,
    anniversary: true,
    wishes: true,
    photoWall: true,
    themeToggle: true,
  },
  privacy: {
    privateMode: true,
    noIndex: true,
  },
  welcomeMessage: '欢迎来到我们的专属页面 💙',
  enableWelcomeMessage: true,
  passwordConfig: {
    enabled: false,
    password: '',
    bruteForceProtection: {
      enabled: true,
      freeAttempts: 5,
      baseLockSeconds: 3,
      maxLockSeconds: 120,
      failureResetMinutes: 30,
    },
  },
};
