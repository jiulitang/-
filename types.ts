
export enum AppView {
  MENU = 'MENU',
  GAME = 'GAME',
  SETTINGS = 'SETTINGS',
}

export enum Season {
  SPRING = '春',
  SUMMER = '夏',
  AUTUMN = '秋',
  WINTER = '冬',
}

export enum TimeOfDay {
  MORNING = '清晨',
  DAY = '正午',
  DUSK = '黄昏',
  NIGHT = '深夜',
}

export type ItemCategory = '消耗品' | '材料' | '装备' | '礼物' | '种子' | '果实' | '特殊';

export interface InventoryItem {
  id: string;
  name: string;
  category: ItemCategory;
  description: string;
}

export interface Skill {
  name: string;
  description: string;
  damage: number;
  effect?: 'heal' | 'stun' | 'buff';
}

export interface PlayerStats {
  name: string;
  mentalPower: number;
  pheromones: number;
  money: number;
  crystals: number;
  energy: number;
  meat: number;
  avatarUrl?: string;
}

export interface Character {
  id: string;
  name: string;
  race: string;
  rarity: 'N' | 'R' | 'SR' | 'SSR' | 'UR';
  affection: number;
  status: '健康' | '疲劳' | '狂暴' | '发情';
  avatarUrl: string;
  description: string;
  age: number;
  hp: number;
  maxHp: number;
  attack: number;
  skills: Skill[];
  isUnlocked?: boolean;
}

export interface Enemy {
  name: string;
  hp: number;
  maxHp: number;
  attack: number;
  imageUrl: string;
  rewardMeat: number;
}

export interface GameLog {
  id: string;
  sender: 'System' | 'Player' | 'Storyteller' | string;
  content: string;
  timestamp: number;
}

export interface Location {
  id: string;
  name: string;
  description: string;
  riskLevel: '低' | '中' | '高';
  imageUrl: string;
}

export interface Task {
  id: string;
  title: string;
  description: string;
  rewardDescription: string;
  rewardType: 'crystals' | 'item' | 'meat';
  rewardValue: number | string;
  isCompleted: boolean;
  isClaimed: boolean;
  type: 'GUIDE' | 'MAIN';
}

export interface Crop {
  id: string;
  name: string;
  seedId: string;
  plantedDay: number;
  growthDays: number;
  isWatered: boolean;
  isFertilized: boolean;
  lastWateredDay: number;
}

export interface FarmingState {
  plots: (Crop | null)[];
  assignedCompanionId: string | null;
}

export interface GameState {
  view: AppView;
  day: number;
  season: Season;
  timeOfDay: TimeOfDay;
  player: PlayerStats;
  companions: Character[];
  teamIds: string[];
  currentLocation: string;
  logs: GameLog[];
  inventory: InventoryItem[];
  suggestedActions: string[];
  checkInStatus: boolean[];
  lastCheckInDay: number;
  tasks: Task[];
  farming: FarmingState;
  isProcessing: boolean;
}
