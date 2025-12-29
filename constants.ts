
import { GameState, PlayerStats, Season, TimeOfDay, AppView, Location, InventoryItem, Task, Character, Enemy } from './types';

export const INITIAL_PLAYER: PlayerStats = {
  name: '流云',
  mentalPower: 80,
  pheromones: 50,
  money: 500,
  crystals: 3200,
  energy: 100,
  meat: 0,
  avatarUrl: 'https://api.dicebear.com/7.x/avataaars/svg?seed=FlowingCloud',
};

export const SEEDS: Record<string, InventoryItem> = {
  seed_berry: { id: 'seed_berry', name: '甜浆果种子', category: '种子', description: '兽世最常见的甜味浆果种子。' },
  seed_herb: { id: 'seed_herb', name: '止血草种子', category: '种子', description: '可以种出止血草。' },
  seed_crystal: { id: 'seed_crystal', name: '晶莹瓜种子', category: '种子', description: '稀有的多汁瓜果种子。' }
};

export const FRUITS: Record<string, InventoryItem> = {
  fruit_berry: { id: 'fruit_berry', name: '甜浆果', category: '果实', description: '回复少量体力。' },
  fruit_herb: { id: 'fruit_herb', name: '成熟止血草', category: '材料', description: '医疗材料。' },
  fruit_crystal: { id: 'fruit_crystal', name: '晶莹瓜', category: '果实', description: '回复大量体力。' }
};

export const CHARACTERS_POOL: Character[] = [
  {
    id: 'char_aotian',
    name: '傲天',
    race: '苍龙族',
    rarity: 'UR',
    affection: 0,
    status: '健康',
    age: 1200,
    hp: 550,
    maxHp: 550,
    attack: 85,
    avatarUrl: 'https://images.unsplash.com/photo-1614728263952-84ea256f9679?q=80&w=600&auto=format&fit=crop',
    description: '万兽之首，掌控雷霆与风暴。作为苍龙一族的末裔，他已经守护这片大陆千年之久。',
    skills: [
      { name: '万钧雷霆', description: '召唤天雷，造成巨额伤害', damage: 120 },
      { name: '苍龙护佑', description: '获得护盾并小量回血', damage: 0, effect: 'buff' }
    ]
  },
  {
    id: 'char_mingyuan',
    name: '溟渊',
    race: '鲲鹏族',
    rarity: 'UR',
    affection: 0,
    status: '健康',
    age: 3500,
    hp: 600,
    maxHp: 600,
    attack: 70,
    avatarUrl: 'https://images.unsplash.com/photo-1518709268805-4e9042af9f23?q=80&w=600&auto=format&fit=crop',
    description: '绝迹已久的远古皇族。入海为鲲，化鸟为鹏，性情喜怒无常。',
    skills: [
      { name: '翻江倒海', description: '操控巨浪冲击敌人', damage: 100 },
      { name: '逍遥游', description: '迷惑对手，使其眩晕', damage: 30, effect: 'stun' }
    ]
  },
  {
    id: 'char_jingxiao',
    name: '景霄',
    race: '麒麟族',
    rarity: 'UR',
    affection: 0,
    status: '健康',
    age: 2800,
    hp: 520,
    maxHp: 520,
    attack: 82,
    avatarUrl: 'https://images.unsplash.com/photo-1590424753858-3b6b1d404d44?q=80&w=600&auto=format&fit=crop',
    description: '祥瑞之主，足不践生草。他的存在本身就是神迹，能在无声中平息狂暴。',
    skills: [
      { name: '麒麟降世', description: '神圣光辉对敌方造成真实伤害', damage: 110 },
      { name: '祥瑞之光', description: '大幅提升全队精神力感应', damage: 0, effect: 'buff' }
    ]
  },
  {
    id: 'char_bailan',
    name: '白岚',
    race: '白虎族',
    rarity: 'SSR',
    affection: 0,
    status: '健康',
    age: 24,
    hp: 420,
    maxHp: 420,
    attack: 90,
    avatarUrl: 'https://images.unsplash.com/photo-1574870111867-089730e5a7ce?q=80&w=400&auto=format&fit=crop',
    description: '白虎族的遗孤，外冷内热。',
    skills: [
      { name: '杀伐之牙', description: '近身肉搏，撕裂伤口', damage: 115 },
      { name: '战栗咆哮', description: '降低敌方攻击力', damage: 20, effect: 'buff' }
    ]
  },
  {
    id: 'char_fengjiu',
    name: '凤九',
    race: '朱雀族',
    rarity: 'SSR',
    affection: 0,
    status: '健康',
    age: 19,
    hp: 380,
    maxHp: 380,
    attack: 95,
    avatarUrl: 'https://images.unsplash.com/photo-1602491453631-e2a5ad90a131?q=80&w=400&auto=format&fit=crop',
    description: '栖息于梧桐之巅的贵族，羽翼闪烁红莲之火。',
    skills: [
      { name: '浴火焚天', description: '凤凰之火席卷战场', damage: 135 },
      { name: '涅槃生息', description: '大面积治疗友军', damage: -60, effect: 'heal' }
    ]
  },
  {
    id: 'char_fanyin',
    name: '梵音',
    race: '圣鹿族',
    rarity: 'SSR',
    affection: 0,
    status: '健康',
    age: 156,
    hp: 400,
    maxHp: 400,
    attack: 55,
    avatarUrl: 'https://images.unsplash.com/photo-1484406566174-9da000fda645?q=80&w=400&auto=format&fit=crop',
    description: '森林的引导者。踏过的土地皆会开出繁花。',
    skills: [
      { name: '万木生发', description: '召唤藤蔓缠绕并回复生命', damage: -50, effect: 'heal' },
      { name: '森林之歌', description: '净化全队负面状态', damage: 0, effect: 'buff' }
    ]
  },
  {
    id: 'char_youming',
    name: '幽冥',
    race: '极夜蝠族',
    rarity: 'SSR',
    affection: 0,
    status: '健康',
    age: 88,
    hp: 360,
    maxHp: 360,
    attack: 88,
    avatarUrl: 'https://images.unsplash.com/photo-1509248961158-e54f6934749c?q=80&w=400&auto=format&fit=crop',
    description: '掌控黑夜的君主。身形鬼魅，能在阴影中穿梭。',
    skills: [
      { name: '极夜侵蚀', description: '在黑暗中剥夺敌方感知', damage: 95, effect: 'stun' },
      { name: '暗影瞬杀', description: '对单体造成爆发伤害', damage: 110 }
    ]
  },
  {
    id: 'char_youhuang',
    name: '幽煌',
    race: '腾蛇族',
    rarity: 'SSR',
    affection: 0,
    status: '健康',
    age: 120,
    hp: 340,
    maxHp: 340,
    attack: 92,
    avatarUrl: 'https://images.unsplash.com/photo-1531386151447-fd76ad50012f?q=80&w=400&auto=format&fit=crop',
    description: '阴冷莫测的智者。身法诡谲，擅长使用剧毒和幻术。',
    skills: [
      { name: '毒牙穿心', description: '释放剧毒，造成持续伤害', damage: 105 },
      { name: '蛇影迷踪', description: '大幅提升自身闪避率', damage: 0, effect: 'buff' }
    ]
  },
  {
    id: 'char_moyu',
    name: '墨羽',
    race: '黑豹族',
    rarity: 'SR',
    affection: 0,
    status: '健康',
    age: 22,
    hp: 320,
    maxHp: 320,
    attack: 75,
    avatarUrl: 'https://images.unsplash.com/photo-1541093398694-901b487ee300?q=80&w=400&auto=format&fit=crop',
    description: '暗影中的行者。沉默寡言，忠诚至极。',
    skills: [
      { name: '影杀', description: '瞬间移动到背后刺杀', damage: 95 },
      { name: '静寂潜行', description: '下次攻击伤害翻倍', damage: 0, effect: 'buff' }
    ]
  },
  {
    id: 'char_lieyang',
    name: '烈阳',
    race: '金狮族',
    rarity: 'SR',
    affection: 0,
    status: '健康',
    age: 26,
    hp: 460,
    maxHp: 460,
    attack: 72,
    avatarUrl: 'https://images.unsplash.com/photo-1546182990-dffeafbe841d?q=80&w=400&auto=format&fit=crop',
    description: '金狮部落最强大的战士。咆哮震慑百里。',
    skills: [
      { name: '狮王怒吼', description: '震慑敌人使其眩晕', damage: 40, effect: 'stun' },
      { name: '黄金重拳', description: '充满力量的物理打击', damage: 85 }
    ]
  },
  {
    id: 'char_yuese',
    name: '月瑟',
    race: '天狐族',
    rarity: 'SR',
    affection: 0,
    status: '健康',
    age: 21,
    hp: 310,
    maxHp: 310,
    attack: 65,
    avatarUrl: 'https://images.unsplash.com/photo-1516934024747-5973dcae3229?q=80&w=400&auto=format&fit=crop',
    description: '狡黠且迷人的幻术师，擅长编织美梦。',
    skills: [
      { name: '天狐幻境', description: '混乱敌人，使其攻击队友', damage: 50, effect: 'stun' },
      { name: '摄魂铃', description: '吸取敌方体力回复自身', damage: 40, effect: 'heal' }
    ]
  },
  {
    id: 'char_jifeng',
    name: '疾风',
    race: '云豹族',
    rarity: 'SR',
    affection: 0,
    status: '健康',
    age: 20,
    hp: 310,
    maxHp: 310,
    attack: 80,
    avatarUrl: 'https://images.unsplash.com/photo-1534188753412-b89c0c2f4a92?q=80&w=400&auto=format&fit=crop',
    description: '部落的斥候小队长。速度快到极致。',
    skills: [
      { name: '疾风连击', description: '快速发动三次攻击', damage: 100 },
      { name: '大风起兮', description: '提升全队行动速度', damage: 0, effect: 'buff' }
    ]
  },
  {
    id: 'char_cangyue',
    name: '沧月',
    race: '鲛人族',
    rarity: 'SR',
    affection: 0,
    status: '健康',
    age: 25,
    hp: 330,
    maxHp: 330,
    attack: 58,
    avatarUrl: 'https://images.unsplash.com/photo-1557456170-0cf4f4d0d362?q=80&w=400&auto=format&fit=crop',
    description: '来自深海的歌者。歌声能让人迷失方向。',
    skills: [
      { name: '深海挽歌', description: '凄美的歌声造成精神伤害', damage: 80 },
      { name: '水泡禁锢', description: '困住敌人使其无法行动', damage: 20, effect: 'stun' }
    ]
  },
  {
    id: 'char_yinglang',
    name: '影狼',
    race: '灰狼族',
    rarity: 'R',
    affection: 0,
    status: '健康',
    age: 23,
    hp: 290,
    maxHp: 290,
    attack: 62,
    avatarUrl: 'https://images.unsplash.com/photo-1550948390-6eb7fa773072?q=80&w=400&auto=format&fit=crop',
    description: '荒野中的孤高之狼。坚韧不拔。',
    skills: [
      { name: '贪狼噬', description: '疯狂啃咬对手', damage: 75 },
      { name: '孤狼嚎', description: '在绝境中提升自身攻击', damage: 0, effect: 'buff' }
    ]
  },
  {
    id: 'char_xiaowu',
    name: '小舞',
    race: '灵兔族',
    rarity: 'R',
    affection: 0,
    status: '健康',
    age: 18,
    hp: 250,
    maxHp: 250,
    attack: 40,
    avatarUrl: 'https://images.unsplash.com/photo-1585110396054-c8112c607ee7?q=80&w=400&auto=format&fit=crop',
    description: '温柔的采药者。精通百草与医疗。',
    skills: [
      { name: '百草膏', description: '回复友方生命值', damage: -65, effect: 'heal' },
      { name: '灵跃', description: '增加全队速度', damage: 0, effect: 'buff' }
    ]
  }
];

export const ENEMIES: Enemy[] = [
  { name: '丛林迅猛龙', hp: 300, maxHp: 300, attack: 40, imageUrl: 'https://images.unsplash.com/photo-1550747528-cdb4592f13f8?q=80&w=400&auto=format&fit=crop', rewardMeat: 5 },
  { name: '嗜血野猪', hp: 450, maxHp: 450, attack: 35, imageUrl: 'https://images.unsplash.com/photo-1551216223-37c8d1dbec5c?q=80&w=400&auto=format&fit=crop', rewardMeat: 8 },
  { name: '荒原巨狼', hp: 500, maxHp: 500, attack: 55, imageUrl: 'https://images.unsplash.com/photo-1550948390-6eb7fa773072?q=80&w=400&auto=format&fit=crop', rewardMeat: 10 },
  { name: '迷雾山魈', hp: 700, maxHp: 700, attack: 65, imageUrl: 'https://images.unsplash.com/photo-1540573133985-87b6da6d54a9?q=80&w=400&auto=format&fit=crop', rewardMeat: 20 },
];

export const LOCATIONS: Record<string, Location> = {
  home: { id: 'home', name: '简陋草屋', description: '避难所。', riskLevel: '低', imageUrl: 'https://images.unsplash.com/photo-1449156001935-d25991731655?q=80&w=800&auto=format&fit=crop' },
  plains: { id: 'plains', name: '初见平原', description: '广袤的草场。', riskLevel: '低', imageUrl: 'https://images.unsplash.com/photo-1500382017468-9049fed747ef?q=80&w=800&auto=format&fit=crop' },
  forest: { id: 'forest', name: '迷雾森林', description: '危机四伏。', riskLevel: '中', imageUrl: 'https://images.unsplash.com/photo-1441974231531-c6227db76b6e?q=80&w=800&auto=format&fit=crop' },
  market: { id: 'market', name: '部落集市', description: '交易场所。', riskLevel: '低', imageUrl: 'https://images.unsplash.com/photo-1533900298318-6b8da08a523e?q=80&w=800&auto=format&fit=crop' },
};

export const INITIAL_INVENTORY: InventoryItem[] = [
  { id: 'item_clothes', name: '粗布衣物', category: '装备', description: '遮蔽身体。' },
  { id: 'item_water', name: '兽皮水囊', category: '消耗品', description: '泉水。' },
  { id: 'item_flower', name: '旷野之花', category: '礼物', description: '在草场深处采集的野花，散发着淡淡清香。' },
  { id: 'seed_berry', name: '甜浆果种子', category: '种子', description: '兽世最常见的甜味浆果种子。' }
];

export const REWARD_ITEMS: Record<string, InventoryItem> = {
  bone_needle: { id: 'item_bone_needle', name: '精致骨针', category: '材料', description: '磨制而成。' },
  beast_cloak: { id: 'item_beast_cloak', name: '兽纹披肩', category: '装备', description: '御寒。' },
  wild_herb: { id: 'item_wild_herb', name: '止血草', category: '消耗品', description: '常备药。' },
  shiny_stone: { id: 'item_shiny_stone', name: '熠熠星石', category: '礼物', description: '反射着星光的石头，兽人们似乎都很喜欢。' },
  fragrant_wood: { id: 'item_fragrant_wood', name: '幽香檀木', category: '礼物', description: '带有一种安神气息的稀有木材。' }
};

export const CHECK_IN_REWARDS = [
  { day: 1, reward: '晶石 +50', type: 'crystals', value: 50 },
  { day: 2, reward: '熠熠星石', type: 'item', value: 'shiny_stone' },
  { day: 3, reward: '晶石 +100', type: 'crystals', value: 100 },
  { day: 4, reward: '幽香檀木', type: 'item', value: 'fragrant_wood' },
  { day: 5, reward: '晶石 +200', type: 'crystals', value: 200 },
  { day: 6, reward: '止血草', type: 'item', value: 'wild_herb' },
  { day: 7, reward: '晶石 +1000', type: 'crystals', value: 1000 },
];

export const INITIAL_TASKS: Task[] = [
  { id: 'task_guide_checkin', title: '大地礼赞', description: '每日签到。', rewardDescription: '晶石 +100', rewardType: 'crystals', rewardValue: 100, isCompleted: false, isClaimed: false, type: 'GUIDE' },
  { id: 'task_main_story', title: '寻觅归处', description: '寻找痕迹。', rewardDescription: '晶石 +500', rewardType: 'crystals', rewardValue: 500, isCompleted: false, isClaimed: false, type: 'MAIN' }
];

export const INITIAL_GAME_STATE: GameState = {
  view: AppView.MENU,
  day: 1,
  season: Season.SPRING,
  timeOfDay: TimeOfDay.MORNING,
  player: INITIAL_PLAYER,
  companions: [],
  teamIds: [],
  currentLocation: 'plains',
  logs: [{ id: 'init-1', sender: 'System', content: '欢迎来到兽世...', timestamp: Date.now() }],
  inventory: INITIAL_INVENTORY,
  suggestedActions: ['观察四周', '继续前进'],
  checkInStatus: new Array(7).fill(false),
  lastCheckInDay: 0,
  tasks: INITIAL_TASKS,
  farming: {
    plots: new Array(6).fill(null),
    assignedCompanionId: null
  },
  isProcessing: false,
};

export const SYSTEM_PROMPT = `你是《兽世恋语》的文字引擎。回复包含剧情描述和建议行动。格式：剧情描述[建议行动]: 动作1, 动作2。`;
