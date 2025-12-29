
import React, { useState, useEffect, useRef } from 'react';
import { GameState, Location, ItemCategory, InventoryItem, Task, Character, Enemy, Crop } from '../types';
import { LOCATIONS, CHECK_IN_REWARDS, REWARD_ITEMS, CHARACTERS_POOL, ENEMIES, SEEDS, FRUITS } from '../constants';
import { generateStory } from '../services/apiService';
import { 
  Heart, Zap, Send, MapPin, User, LogOut, Sun, Moon, Compass, Camera, 
  Briefcase, X, Package, Shield, Droplets, Hammer, Star, Sparkles, 
  Calendar, ScrollText, Users, Cpu, MoreHorizontal, Award, Sparkle, 
  Sword, Beef, Gift, Sprout, Leaf 
} from 'lucide-react';
import CheckInModal from './CheckInModal';
import TaskModal from './TaskModal';
import GachaModal from './GachaModal';
import CollectionModal from './CollectionModal';
import TeamModal from './TeamModal';
import BattleModal from './BattleModal';
import CyberBrainModal from './CyberBrainModal';
import FarmingView from './FarmingView';

interface GameplayProps {
  initialState: GameState;
  onExit: (finalState: GameState) => void;
}

const Gameplay: React.FC<GameplayProps> = ({ initialState, onExit }) => {
  const [gameState, setGameState] = useState<GameState>(initialState);
  const [inputText, setInputText] = useState('');
  const [showMap, setShowMap] = useState(false);
  const [showBackpack, setShowBackpack] = useState(false);
  const [showCheckIn, setShowCheckIn] = useState(false);
  const [showTasks, setShowTasks] = useState(false);
  const [showGacha, setShowGacha] = useState(false);
  const [showCollection, setShowCollection] = useState(false);
  const [showTeam, setShowTeam] = useState(false);
  const [showCyberBrain, setShowCyberBrain] = useState(false);
  const [showFarming, setShowFarming] = useState(false);
  const [activeBattle, setActiveBattle] = useState<{ enemy: Enemy } | null>(null);
  const [activeTab, setActiveTab] = useState<ItemCategory | '全部'>('全部');
  
  const chatEndRef = useRef<HTMLDivElement>(null);
  const avatarInputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    chatEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [gameState.logs]);

  // 定期尝试将状态同步到外部（可选，这里我们主要依赖 onExit 和 App 的 beforeunload）
  
  const addSystemLog = (msg: string) => {
    setGameState(prev => ({
        ...prev,
        logs: [...prev.logs, {
            id: `sys-${Date.now()}-${Math.random()}`,
            sender: 'System',
            content: msg,
            timestamp: Date.now()
        }]
    }));
  };

  const handleUpdateName = (newName: string) => {
     if (!newName.trim() || newName === gameState.player.name) return;
     setGameState(prev => ({
        ...prev,
        player: { ...prev.player, name: newName },
        logs: [...prev.logs, {
           id: `name-update-${Date.now()}`,
           sender: 'System',
           content: `【感官重塑】量子标识更新为：“${newName}”。`,
           timestamp: Date.now()
        }]
     }));
  };

  const handleUpdateAvatar = (newUrl: string) => {
    setGameState(prev => ({
       ...prev,
       player: { ...prev.player, avatarUrl: newUrl },
       logs: [...prev.logs, {
          id: `avatar-update-${Date.now()}`,
          sender: 'System',
          content: `【形体映射】视觉重构完成。`,
          timestamp: Date.now()
       }]
    }));
  };

  const handleAvatarFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onloadend = () => handleUpdateAvatar(reader.result as string);
      reader.readAsDataURL(file);
    }
  };

  const handleAction = async (actionText: string) => {
    if (!actionText.trim() || gameState.isProcessing) return;
    const userLog = { id: Date.now().toString(), sender: 'Player', content: actionText, timestamp: Date.now() };
    setGameState(prev => ({ ...prev, logs: [...prev.logs, userLog], isProcessing: true, suggestedActions: [] }));
    setInputText('');

    const context = `[状态] 精神:${gameState.player.mentalPower}% | 位置:${LOCATIONS[gameState.currentLocation]?.name}
[行动] ${actionText}`;

    try {
      const rawResponse = await generateStory([{ role: 'user', content: context }]);
      let content = rawResponse;
      let suggestions: string[] = [];
      const parts = rawResponse.split('[建议行动]:');
      if (parts.length > 1) {
          content = parts[0].trim();
          suggestions = parts[1].split(/[，,]/).map(s => s.trim().replace(/[。！!]/g, '')).filter(s => s.length > 0);
      }
      setGameState(prev => ({
        ...prev,
        day: (content.includes('第二天') || content.includes('黎明')) ? prev.day + 1 : prev.day,
        currentLocation: (content.includes('草屋') || content.includes('避难所')) ? 'home' : prev.currentLocation,
        logs: [...prev.logs, { id: (Date.now() + 1).toString(), sender: 'Storyteller', content, timestamp: Date.now() }],
        suggestedActions: suggestions,
        isProcessing: false,
        player: { ...prev.player, energy: Math.max(0, prev.player.energy - 2) }
      }));
    } catch (e) {
       setGameState(prev => ({ ...prev, isProcessing: false }));
    }
  };

  const currentLocation: Location = LOCATIONS[gameState.currentLocation] || LOCATIONS['home'];

  return (
    <div className="flex h-screen w-screen bg-stone-950 text-stone-200 font-sans overflow-hidden">
      
      {/* HUD Header */}
      <header className="fixed top-0 left-0 right-0 z-40 bg-gradient-to-b from-black/80 to-transparent p-4 flex justify-between items-center pointer-events-none">
        <div className="flex items-center gap-4 pointer-events-auto">
          <div className="bg-stone-900/80 backdrop-blur-md border border-stone-800 rounded-full px-4 py-2 flex items-center gap-3">
             <div className="flex items-center gap-2 text-amber-500 font-serif text-xs md:text-sm whitespace-nowrap">
               {gameState.timeOfDay === '深夜' ? <Moon size={16}/> : <Sun size={16}/>}
               <span className="tracking-widest">{gameState.season} · 第 {gameState.day} 天 · {gameState.timeOfDay}</span>
             </div>
             <div className="w-px h-4 bg-stone-700"></div>
             <div className="flex items-center gap-2 text-rose-500">
               <MapPin size={16}/>
               <span className="text-xs uppercase font-bold whitespace-nowrap">{currentLocation.name}</span>
             </div>
          </div>
          <button onClick={() => {
            const randomEnemy = ENEMIES[Math.floor(Math.random() * ENEMIES.length)];
            setActiveBattle({ enemy: {...randomEnemy} });
          }} className="pointer-events-auto flex items-center gap-2 px-6 py-2.5 bg-rose-700 hover:bg-rose-600 border border-rose-500 rounded-full text-white shadow-lg shadow-rose-950/40 transition-all active:scale-95">
             <Sword size={18} />
             <span className="font-serif tracking-widest text-sm">出外狩猎</span>
          </button>
        </div>

        <div className="flex gap-2 md:gap-4 pointer-events-auto">
          {[
            { icon: <Calendar size={18}/>, label: '签到', onClick: () => setShowCheckIn(true) },
            { icon: <ScrollText size={18}/>, label: '任务', onClick: () => setShowTasks(true) },
            { icon: <Users size={18}/>, label: '编队', onClick: () => setShowTeam(true) },
            { icon: <Cpu size={18}/>, label: '光脑', onClick: () => setShowCyberBrain(true) }
          ].map((btn, i) => (
            <button key={i} onClick={btn.onClick} className="flex flex-col items-center gap-1 group">
              <div className="w-10 h-10 md:w-12 md:h-12 bg-stone-900/90 border border-stone-700 rounded-xl flex items-center justify-center text-amber-200/60 group-hover:text-amber-400 group-hover:border-amber-500/50 transition-all shadow-lg backdrop-blur-md relative">
                {btn.icon}
                {btn.label === '任务' && gameState.tasks.some(t => t.isCompleted && !t.isClaimed) && (
                    <div className="absolute -top-1 -right-1 w-3 h-3 bg-red-500 rounded-full border border-stone-900 animate-pulse"></div>
                )}
              </div>
              <span className="text-[10px] text-stone-400 font-bold tracking-tighter">{btn.label}</span>
            </button>
          ))}
          <button onClick={() => onExit(gameState)} className="w-10 h-10 md:w-12 md:h-12 bg-red-900/20 border border-red-900/30 rounded-xl flex items-center justify-center text-red-400 hover:bg-red-900/40 transition-all backdrop-blur-md">
            <LogOut size={20}/>
          </button>
        </div>
      </header>

      <main className="relative flex-1 flex overflow-hidden">
        <div className="absolute inset-0 z-0">
            <div className="absolute inset-0 bg-gradient-to-r from-black/80 via-transparent to-black/60 z-10"></div>
            <img src={currentLocation.imageUrl} alt="Background" className="w-full h-full object-cover transition-all duration-1000" />
        </div>

        {/* 侧边栏 */}
        <div className="relative z-20 flex flex-col justify-between p-8 pt-24 w-full md:w-[35%] pointer-events-none">
          <div className="space-y-8">
            <div className="flex items-center gap-6 pointer-events-auto group">
              <div 
                className="relative w-24 h-24 rounded-3xl bg-stone-900 border-2 border-amber-600/50 overflow-hidden shadow-2xl cursor-pointer group/avatar"
                onClick={() => avatarInputRef.current?.click()}
              >
                <img src={gameState.player.avatarUrl} alt="Avatar" className="w-full h-full object-cover transition-all group-hover/avatar:brightness-75" />
                <div className="absolute inset-0 flex items-center justify-center opacity-0 group-hover/avatar:opacity-100 transition-opacity bg-black/40">
                   <Camera size={24} className="text-white" />
                </div>
                <input type="file" ref={avatarInputRef} className="hidden" accept="image/*" onChange={handleAvatarFileChange} />
              </div>
              <div>
                <h1 className="text-3xl font-serif text-amber-50 tracking-widest drop-shadow-lg">{gameState.player.name}</h1>
                <p className="text-xs text-amber-500 font-mono tracking-widest mt-1 uppercase">Ancient Human</p>
                <div className="mt-2 text-[10px] text-amber-200/40 font-bold flex flex-wrap gap-4">
                  <span>晶石: {gameState.player.crystals}</span>
                  <span className="flex items-center gap-1 text-rose-400"><Beef size={10}/> 肉: {gameState.player.meat}</span>
                </div>
              </div>
            </div>

            <div className="space-y-6 pointer-events-auto max-w-xs">
              {['精神力', '信息素', '体力'].map((label, idx) => {
                 const colors = ['blue', 'rose', 'emerald'];
                 const val = [gameState.player.mentalPower, gameState.player.pheromones, gameState.player.energy][idx];
                 return (
                    <div key={label} className="space-y-2">
                      <div className={`flex justify-between text-xs text-${colors[idx]}-300 font-bold uppercase`}>
                        <span>{label}</span><span>{val}%</span>
                      </div>
                      <div className="h-1.5 w-full bg-stone-950 rounded-full overflow-hidden border border-white/5">
                        <div className={`h-full bg-gradient-to-r from-${colors[idx]}-700 to-${colors[idx]}-400 transition-all duration-500`} style={{ width: `${val}%` }}></div>
                      </div>
                    </div>
                 );
              })}
            </div>
          </div>

          <div className="space-y-4 pointer-events-auto">
             {gameState.currentLocation === 'home' && (
                <button onClick={() => setShowFarming(true)} className="w-full flex items-center justify-center gap-3 py-4 bg-emerald-900/40 border border-emerald-700/50 rounded-3xl text-emerald-200 hover:bg-emerald-800 transition-all shadow-2xl backdrop-blur-md">
                   <Sprout size={24}/>
                   <span className="font-serif tracking-[0.3em] text-lg">打理田地</span>
                </button>
             )}
             <div className="grid grid-cols-2 gap-4">
               <button onClick={() => setShowGacha(true)} className="p-4 bg-amber-900/40 border border-amber-600/30 rounded-3xl flex flex-col items-center gap-1 text-amber-500 hover:bg-amber-800">
                  <Sparkle size={24}/><span className="text-[10px] font-serif font-bold tracking-widest">灵犀召集</span>
               </button>
               <button onClick={() => setShowCollection(true)} className="p-4 bg-stone-900/60 border border-stone-700/50 rounded-3xl flex flex-col items-center gap-1 text-stone-300 hover:bg-stone-800">
                  <Award size={24}/><span className="text-[10px] font-serif font-bold tracking-widest">万兽图谱</span>
               </button>
             </div>
             <div className="flex gap-4">
                <button onClick={() => setShowMap(true)} className="flex-1 py-3 bg-stone-900/60 border border-stone-700/50 rounded-2xl flex items-center justify-center gap-2 hover:bg-stone-800 transition-all">
                   <Compass size={20} className="text-amber-500"/><span className="text-sm font-serif">开启地图</span>
                </button>
                <button onClick={() => setShowBackpack(true)} className="flex-1 py-3 bg-amber-900/20 border border-amber-700/30 rounded-2xl flex items-center justify-center gap-2 text-amber-500 hover:bg-amber-900/40 transition-all">
                   <Briefcase size={20}/><span className="text-sm font-serif">整理行囊</span>
                </button>
             </div>
          </div>
        </div>

        {/* 聊天窗口 */}
        <div className="relative z-30 flex-1 flex flex-col items-end justify-center p-4 md:p-8 pt-24">
          <div className="w-full max-w-xl h-[70vh] md:h-[75vh] flex flex-col bg-stone-950/40 backdrop-blur-2xl border border-stone-800/50 rounded-[2rem] shadow-2xl overflow-hidden">
             <div className="p-4 border-b border-stone-800 bg-black/20 flex items-center justify-between shrink-0">
                <div className="flex items-center gap-3">
                   <div className="w-2 h-2 bg-amber-500 rounded-full animate-pulse"></div>
                   <span className="text-[10px] font-bold tracking-[0.3em] text-amber-500 uppercase">Neural Stream</span>
                </div>
                <button className="text-stone-600 hover:text-stone-400"><MoreHorizontal size={20}/></button>
             </div>

             <div className="flex-1 overflow-y-auto p-4 md:p-6 space-y-6 scrollbar-hide">
                {gameState.logs.map((log) => (
                   <div key={log.id} className={`flex flex-col ${log.sender === 'Player' ? 'items-end' : 'items-start'} animate-fade-in`}>
                     <div className={`max-w-[85%] p-4 rounded-2xl text-xs md:text-sm leading-relaxed
                       ${log.sender === 'Player' 
                         ? 'bg-amber-600/10 text-amber-50 border border-amber-500/20 rounded-tr-none' 
                         : log.sender === 'System'
                           ? 'bg-stone-800/80 text-amber-200/80 border border-amber-900/40 rounded-xl mx-auto text-center'
                           : 'bg-stone-900/50 text-stone-200 border border-stone-800 rounded-tl-none'
                       }
                     `}>
                       {log.content}
                     </div>
                   </div>
                ))}
                <div ref={chatEndRef} />
             </div>

             <div className="p-4 md:p-6 pt-0 shrink-0">
                {!gameState.isProcessing && gameState.suggestedActions.length > 0 && (
                   <div className="flex flex-wrap gap-2 mb-4">
                     {gameState.suggestedActions.map((action, idx) => (
                       <button key={idx} onClick={() => handleAction(action)} className="px-4 py-2 bg-amber-600/10 hover:bg-amber-600/20 border border-amber-500/20 rounded-full text-amber-100 text-[10px] md:text-xs transition-all active:scale-95">
                         {action}
                       </button>
                     ))}
                   </div>
                )}
                <div className="bg-stone-900/80 border border-stone-700 rounded-2xl p-2 flex gap-2 items-center focus-within:border-amber-500/50">
                   <input 
                     type="text" 
                     value={inputText}
                     onChange={(e) => setInputText(e.target.value)}
                     onKeyDown={(e) => e.key === 'Enter' && handleAction(inputText)}
                     placeholder="下达行动指令..."
                     className="flex-1 bg-transparent text-sm text-stone-100 outline-none px-3"
                     disabled={gameState.isProcessing}
                   />
                   <button onClick={() => handleAction(inputText)} disabled={gameState.isProcessing || !inputText.trim()} className="bg-amber-700 hover:bg-amber-600 disabled:bg-stone-800 text-white p-2 rounded-xl">
                     <Send size={18} />
                   </button>
                </div>
             </div>
          </div>
        </div>
      </main>

      {/* Modals */}
      {showCheckIn && <CheckInModal status={gameState.checkInStatus} lastCheckInDay={gameState.lastCheckInDay} currentDay={gameState.day} onClaim={() => {}} onClose={() => setShowCheckIn(false)} />}
      {showGacha && <GachaModal crystals={gameState.player.crystals} onSummon={() => {}} onClose={() => setShowGacha(false)} />}
      {showCollection && <CollectionModal unlockedCompanions={gameState.companions} inventory={gameState.inventory} onInteract={() => {}} onGiveGift={() => {}} onClose={() => setShowCollection(false)} />}
      {showTeam && <TeamModal unlockedCompanions={gameState.companions} currentTeamIds={gameState.teamIds} onUpdateTeam={(ids) => setGameState(p => ({...p, teamIds: ids}))} onClose={() => setShowTeam(false)} />}
      {showCyberBrain && <CyberBrainModal player={gameState.player} companions={gameState.companions} onUpdateName={handleUpdateName} onUpdateAvatar={handleUpdateAvatar} onBuyMeat={() => {}} onClose={() => setShowCyberBrain(false)} />}
      {showFarming && (
        <FarmingView 
          farming={gameState.farming} inventory={gameState.inventory} companions={gameState.companions} currentDay={gameState.day}
          onPlant={(idx, sid) => {}} onWater={() => {}} onFertilize={() => {}} onHarvest={() => {}} onAssign={() => {}} onClose={() => setShowFarming(false)} 
        />
      )}
      {activeBattle && <BattleModal enemy={activeBattle.enemy} team={gameState.teamIds.map(id => gameState.companions.find(c => c.id === id)!).filter(Boolean)} onWin={() => setActiveBattle(null)} onLose={() => setActiveBattle(null)} />}
      {showTasks && <TaskModal tasks={gameState.tasks} onClaim={() => {}} onClose={() => setShowTasks(false)} />}
      {showBackpack && (
        <div className="fixed inset-0 z-50 bg-black/90 flex items-center justify-center p-6 animate-fade-in">
           <div className="bg-stone-900 border border-stone-800 rounded-3xl w-full max-w-3xl flex flex-col h-[80vh]">
              <div className="p-6 border-b border-stone-800 flex justify-between items-center">
                 <h2 className="text-2xl font-serif text-amber-100 flex items-center gap-3"><Package/> 行囊</h2>
                 <button onClick={() => setShowBackpack(false)}><X size={28}/></button>
              </div>
              <div className="p-8 overflow-y-auto grid grid-cols-2 md:grid-cols-4 gap-4">
                 {gameState.inventory.map(item => (
                   <div key={item.id} className="bg-stone-800/50 p-4 rounded-2xl border border-stone-700">
                      <div className="text-amber-500 mb-2"><Package size={20}/></div>
                      <div className="text-sm font-serif">{item.name}</div>
                      <div className="text-[10px] text-stone-500 mt-1">{item.description}</div>
                   </div>
                 ))}
              </div>
           </div>
        </div>
      )}
      {showMap && (
        <div className="fixed inset-0 z-50 bg-black/95 flex flex-col items-center justify-center p-8 animate-fade-in">
           <h2 className="text-4xl font-serif text-amber-500 mb-12 flex items-center gap-4"><Compass size={40}/> 大陆舆图</h2>
           <div className="grid grid-cols-1 md:grid-cols-2 gap-6 max-w-5xl w-full">
              {Object.entries(LOCATIONS).map(([key, loc]) => (
                <button key={key} onClick={() => { setGameState(p => ({...p, currentLocation: key})); setShowMap(false); handleAction(`我前往${loc.name}`); }} className="p-6 border border-stone-800 bg-stone-900/50 rounded-2xl text-left hover:border-amber-500 transition-all">
                   <h3 className="text-2xl font-serif text-stone-200">{loc.name}</h3>
                   <p className="text-sm text-stone-500 mt-2">{loc.description}</p>
                </button>
              ))}
           </div>
           <button onClick={() => setShowMap(false)} className="mt-12 text-stone-500 hover:text-amber-500 underline">收起舆图</button>
        </div>
      )}

    </div>
  );
};

export default Gameplay;
