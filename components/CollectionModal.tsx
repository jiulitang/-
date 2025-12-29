
import React, { useState } from 'react';
import { X, Heart, Shield, Award, ChevronLeft, Sparkles, BookOpen, User, Gift, Hand, HeartIcon, Users, Package } from 'lucide-react';
import { Character, InventoryItem } from '../types';
import { CHARACTERS_POOL } from '../constants';

interface CollectionModalProps {
  unlockedCompanions: Character[];
  inventory: InventoryItem[];
  onInteract: (charId: string, type: string) => void;
  onGiveGift: (charId: string, itemId: string) => void;
  onClose: () => void;
}

const CollectionModal: React.FC<CollectionModalProps> = ({ unlockedCompanions, inventory, onInteract, onGiveGift, onClose }) => {
  const [selectedCharId, setSelectedCharId] = useState<string | null>(null);
  const [showInteractMenu, setShowInteractMenu] = useState(false);
  const [showGiftSelection, setShowGiftSelection] = useState(false);

  const selectedChar = CHARACTERS_POOL.find(c => c.id === selectedCharId);
  const unlockedInstance = unlockedCompanions.find(c => c.id === selectedCharId);
  const isSelectedUnlocked = !!unlockedInstance;

  const gifts = inventory.filter(i => i.category === '礼物');

  const getRarityStyle = (rarity: string) => {
    switch (rarity) {
      case 'UR': return 'bg-gradient-to-br from-amber-400 via-rose-500 to-purple-600 text-white shadow-[0_0_15px_rgba(251,191,36,0.5)]';
      case 'SSR': return 'bg-gradient-to-br from-amber-200 to-amber-600 text-stone-900 shadow-[0_0_10px_rgba(245,158,11,0.3)]';
      case 'SR': return 'bg-gradient-to-br from-purple-400 to-indigo-600 text-white';
      default: return 'bg-stone-700 text-stone-300';
    }
  };

  const interactActions = [
    { name: '牵手', icon: <Hand size={16}/> },
    { name: '拥抱', icon: <Users size={16}/> },
    { name: '摸摸头', icon: <Hand size={16}/> },
    { name: '亲密', icon: <HeartIcon size={16}/> },
  ];

  return (
    <div className="fixed inset-0 bg-black/95 backdrop-blur-2xl flex items-center justify-center z-50 p-4 animate-fade-in">
      <div className="bg-stone-900 border border-amber-900/30 rounded-[3rem] w-full max-w-6xl h-[85vh] shadow-2xl text-stone-200 overflow-hidden flex flex-col relative">
        <div className="absolute top-0 left-0 right-0 h-1 bg-gradient-to-r from-amber-900 via-amber-400 to-amber-900"></div>
        
        {/* Header */}
        <div className="flex justify-between items-center p-8 border-b border-stone-800 bg-black/40">
          <div className="flex items-center gap-4">
            {selectedCharId ? (
              <button 
                onClick={() => {
                   setSelectedCharId(null);
                   setShowInteractMenu(false);
                   setShowGiftSelection(false);
                }}
                className="p-2 hover:bg-stone-800 rounded-full text-stone-400 transition-all flex items-center gap-2"
              >
                <ChevronLeft size={24} />
                <span className="text-sm font-serif">返回列表</span>
              </button>
            ) : (
              <>
                <div className="p-3 bg-amber-900/20 rounded-2xl border border-amber-900/40 text-amber-500">
                    <Award size={24} />
                </div>
                <div>
                  <h2 className="text-3xl font-serif text-amber-500 tracking-[0.2em]">万兽图谱</h2>
                  <p className="text-xs text-stone-500 mt-1 uppercase tracking-widest font-mono">Encyclopedia of All Beasts</p>
                </div>
              </>
            )}
          </div>
          <div className="flex items-center gap-6">
             <div className="text-right">
                <div className="text-[10px] text-stone-500 uppercase tracking-widest font-bold">图谱收集</div>
                <div className="text-amber-500 font-serif text-xl">{unlockedCompanions.length} / {CHARACTERS_POOL.length}</div>
             </div>
             <button onClick={onClose} className="hover:text-amber-500 transition-colors p-2 bg-stone-800/50 rounded-full">
               <X size={24} />
             </button>
          </div>
        </div>

        {/* Content Area */}
        <div className="flex-1 overflow-y-auto p-12 scrollbar-hide">
          {!selectedCharId ? (
            <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-5 gap-8 animate-fade-in">
              {CHARACTERS_POOL.map((char) => {
                const isUnlocked = unlockedCompanions.some(c => c.id === char.id);
                return (
                  <button 
                    key={char.id} 
                    onClick={() => setSelectedCharId(char.id)}
                    className="space-y-4 group text-left outline-none"
                  >
                    <div className={`relative aspect-[3/4] rounded-3xl border-2 transition-all duration-500 overflow-hidden shadow-xl
                      ${isUnlocked 
                        ? 'border-amber-600/50 grayscale-0 group-hover:scale-105 group-hover:border-amber-400' 
                        : 'border-stone-800 grayscale brightness-[0.2] group-hover:brightness-[0.3]'}
                    `}>
                      {isUnlocked ? (
                        <>
                          <img src={char.avatarUrl} className="w-full h-full object-cover" alt={char.name} />
                          <div className={`absolute top-4 right-4 text-[10px] font-black px-2 py-0.5 rounded shadow-lg ${getRarityStyle(char.rarity)}`}>
                             {char.rarity}
                          </div>
                        </>
                      ) : (
                        <div className="w-full h-full flex items-center justify-center bg-stone-950">
                          <Shield size={48} className="text-stone-800" />
                        </div>
                      )}
                    </div>
                    <div className="text-center">
                       <h4 className={`text-xl font-serif tracking-widest ${isUnlocked ? char.name : '未见其人'}`}>
                          {isUnlocked ? char.name : '未见其人'}
                       </h4>
                       <p className="text-[10px] text-stone-500 uppercase tracking-widest mt-1 font-mono">
                          {isUnlocked ? char.race : '??????'}
                       </p>
                    </div>
                  </button>
                );
              })}
            </div>
          ) : (
            <div className="flex flex-col md:flex-row gap-12 animate-fade-in h-full relative">
               {/* Left: Portrait */}
               <div className="w-full md:w-1/3 flex flex-col items-center">
                  <div className={`relative w-full aspect-[3/4] rounded-[3rem] border-4 overflow-hidden shadow-2xl
                     ${isSelectedUnlocked ? 'border-amber-600/30' : 'border-stone-800 grayscale brightness-[0.2]'}
                  `}>
                     {isSelectedUnlocked ? (
                        <img src={selectedChar?.avatarUrl} className="w-full h-full object-cover" alt={selectedChar?.name} />
                     ) : (
                        <div className="w-full h-full bg-stone-950 flex flex-col items-center justify-center gap-4">
                           <Shield size={80} className="text-stone-800" />
                           <span className="text-stone-700 font-serif tracking-widest">尚未契约</span>
                        </div>
                     )}
                     
                     {isSelectedUnlocked && (
                        <div className={`absolute top-8 right-8 px-5 py-2 rounded-2xl text-xl font-black italic ${getRarityStyle(selectedChar?.rarity || 'N')}`}>
                           {selectedChar?.rarity}
                        </div>
                     )}
                  </div>
                  
                  {isSelectedUnlocked && (
                    <div className="mt-8 w-full max-w-xs space-y-3">
                       <div className="flex justify-between items-end px-2">
                          <span className="text-rose-400 text-sm font-serif flex items-center gap-2">
                             <Heart size={18} fill="currentColor" className="animate-pulse" /> 羁绊感应
                          </span>
                          <span className="text-stone-400 font-mono text-xs">{unlockedInstance?.affection || 0} / 1000</span>
                       </div>
                       <div className="h-2 w-full bg-stone-800 rounded-full overflow-hidden border border-white/5 p-[1px]">
                          <div 
                            className="h-full bg-gradient-to-r from-rose-600 to-pink-400 transition-all duration-1000"
                            style={{ width: `${Math.min(100, (unlockedInstance?.affection || 0) / 10)}%` }}
                          ></div>
                       </div>
                       <p className="text-[10px] text-stone-500 text-center tracking-widest font-bold">通过剧情互动或赠礼可加深羁绊</p>
                    </div>
                  )}
               </div>

               {/* Right: Info Area */}
               <div className="flex-1 space-y-10 relative">
                  {/* Interaction Overlay Menu */}
                  {showInteractMenu && (
                     <div className="absolute inset-0 bg-stone-950/80 backdrop-blur-md z-20 rounded-3xl p-8 flex flex-col items-center justify-center animate-fade-in">
                        <button onClick={() => setShowInteractMenu(false)} className="absolute top-4 right-4 text-stone-500 hover:text-white"><X/></button>
                        <h4 className="text-amber-500 font-serif text-2xl mb-8 tracking-widest">开始互动</h4>
                        <div className="grid grid-cols-2 gap-4 w-full max-w-sm">
                           {interactActions.map(action => (
                              <button 
                                key={action.name}
                                onClick={() => {
                                   onInteract(selectedCharId!, action.name);
                                   setShowInteractMenu(false);
                                }}
                                className="p-6 bg-stone-900 border border-stone-800 rounded-3xl hover:border-amber-500 transition-all flex flex-col items-center gap-3 active:scale-95"
                              >
                                 <div className="text-rose-500">{action.icon}</div>
                                 <span className="text-sm font-serif">{action.name}</span>
                              </button>
                           ))}
                        </div>
                     </div>
                  )}

                  {/* Gift Selection Overlay */}
                  {showGiftSelection && (
                     <div className="absolute inset-0 bg-stone-950/80 backdrop-blur-md z-20 rounded-3xl p-8 flex flex-col items-center justify-center animate-fade-in">
                        <button onClick={() => setShowGiftSelection(false)} className="absolute top-4 right-4 text-stone-500 hover:text-white"><X/></button>
                        <h4 className="text-pink-500 font-serif text-2xl mb-8 tracking-widest">馈赠礼物</h4>
                        <div className="flex-1 w-full overflow-y-auto space-y-4 px-4 scrollbar-hide">
                           {gifts.length > 0 ? (
                              gifts.map(item => (
                                 <button 
                                   key={item.id}
                                   onClick={() => {
                                      onGiveGift(selectedCharId!, item.id);
                                      setShowGiftSelection(false);
                                   }}
                                   className="w-full p-4 bg-stone-900 border border-stone-800 rounded-2xl hover:border-pink-500 transition-all flex items-center gap-4 text-left group"
                                 >
                                    <div className="w-12 h-12 bg-black rounded-xl flex items-center justify-center text-pink-500 group-hover:scale-110 transition-transform">
                                       <Gift size={24}/>
                                    </div>
                                    <div className="flex-1">
                                       <div className="text-stone-100 font-serif">{item.name}</div>
                                       <div className="text-[10px] text-stone-500">{item.description}</div>
                                    </div>
                                    <div className="text-xs text-pink-500 font-bold uppercase">赠予</div>
                                 </button>
                              ))
                           ) : (
                              <div className="flex flex-col items-center justify-center h-full text-stone-600 gap-4">
                                 {/* Added Package to imports to fix error on the next line */}
                                 <Package size={48} className="opacity-20"/>
                                 <p className="italic font-serif">行囊中没有合适的礼物</p>
                              </div>
                           )}
                        </div>
                     </div>
                  )}

                  <div className="space-y-4">
                     <div className="flex items-end gap-6 border-b border-stone-800 pb-6">
                        <h3 className="text-6xl font-serif text-amber-100 tracking-[0.2em]">
                           {isSelectedUnlocked ? selectedChar?.name : '？？？'}
                        </h3>
                        <div className="mb-2 space-y-1">
                           <div className="text-sm text-amber-500/60 font-mono uppercase tracking-widest">
                              {isSelectedUnlocked ? selectedChar?.race : '？？？'}
                           </div>
                        </div>
                     </div>
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                     <div className="space-y-4 p-6 bg-stone-800/30 border border-stone-700/50 rounded-3xl relative overflow-hidden group">
                        <div className="flex items-center gap-2 text-amber-500 mb-2">
                           <BookOpen size={20} />
                           <h5 className="font-serif tracking-widest">兽夫小传</h5>
                        </div>
                        <p className={`text-sm leading-relaxed font-serif transition-all duration-700
                           ${isSelectedUnlocked ? 'text-stone-300' : 'text-stone-600 blur-[2px] select-none'}
                        `}>
                           {isSelectedUnlocked ? selectedChar?.description : '命运尚未交汇...'}
                        </p>
                     </div>

                     <div className="space-y-6">
                        <div className="p-6 bg-stone-800/30 border border-stone-700/50 rounded-3xl">
                           <div className="flex items-center gap-2 text-stone-400 mb-4">
                              <User size={18} />
                              <h5 className="text-xs font-bold uppercase tracking-widest">当前状态</h5>
                           </div>
                           <div className="flex flex-wrap gap-3">
                              {isSelectedUnlocked ? (
                                 <span className="px-4 py-1.5 bg-emerald-900/20 border border-emerald-900/50 text-emerald-400 text-xs rounded-full font-bold">健康</span>
                              ) : (
                                 <span className="text-stone-600 text-xs italic tracking-widest">无法感测...</span>
                              )}
                           </div>
                        </div>
                     </div>
                  </div>
                  
                  {isSelectedUnlocked && (
                    <div className="flex gap-4">
                       <button 
                         onClick={() => setShowInteractMenu(true)}
                         className="flex-1 py-4 bg-amber-700/80 hover:bg-amber-600 text-white rounded-2xl font-serif tracking-[0.3em] transition-all shadow-xl active:scale-95 flex items-center justify-center gap-3"
                       >
                          <HeartIcon size={20}/> 开始互动
                       </button>
                       <button 
                         onClick={() => setShowGiftSelection(true)}
                         className="flex-1 py-4 bg-stone-800 hover:bg-stone-700 text-amber-500 rounded-2xl font-serif tracking-[0.3em] border border-amber-900/30 transition-all shadow-xl active:scale-95 flex items-center justify-center gap-3"
                       >
                          <Gift size={20}/> 馈赠礼物
                       </button>
                    </div>
                  )}
               </div>
            </div>
          )}
        </div>

        {/* Footer */}
        <div className="p-8 bg-black/40 text-center border-t border-stone-800">
            <p className="text-stone-600 text-[10px] tracking-[0.4em] uppercase font-bold">
               {selectedCharId ? `"他的眼神中，藏着你未曾踏足的旷野。"` : `"图谱合拢之时，便是兽世臣服之日。"`}
            </p>
        </div>
      </div>
    </div>
  );
};

export default CollectionModal;
