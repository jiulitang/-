
import React from 'react';
import { X, Users, Shield, Plus, Minus, Heart, Sparkles } from 'lucide-react';
import { Character } from '../types';

interface TeamModalProps {
  unlockedCompanions: Character[];
  currentTeamIds: string[];
  onUpdateTeam: (newTeamIds: string[]) => void;
  onClose: () => void;
}

const TeamModal: React.FC<TeamModalProps> = ({ unlockedCompanions, currentTeamIds, onUpdateTeam, onClose }) => {
  const MAX_TEAM_SIZE = 5;

  const toggleMember = (charId: string) => {
    if (currentTeamIds.includes(charId)) {
      onUpdateTeam(currentTeamIds.filter(id => id !== charId));
    } else {
      if (currentTeamIds.length < MAX_TEAM_SIZE) {
        onUpdateTeam([...currentTeamIds, charId]);
      }
    }
  };

  const getRarityStyle = (rarity: string) => {
    switch (rarity) {
      case 'UR': return 'border-amber-400 shadow-[0_0_10px_rgba(251,191,36,0.5)]';
      case 'SSR': return 'border-amber-600/50';
      case 'SR': return 'border-purple-500/50';
      default: return 'border-stone-700';
    }
  };

  const getRarityTag = (rarity: string) => {
    switch (rarity) {
      case 'UR': return 'bg-gradient-to-br from-amber-400 to-rose-600 text-white';
      case 'SSR': return 'bg-amber-500 text-stone-900';
      case 'SR': return 'bg-purple-600 text-white';
      default: return 'bg-stone-700 text-stone-300';
    }
  };

  return (
    <div className="fixed inset-0 bg-black/95 backdrop-blur-2xl flex items-center justify-center z-50 p-4 animate-fade-in overflow-hidden">
      <div className="bg-stone-900 border border-amber-900/30 rounded-[3rem] w-full max-w-5xl h-[85vh] shadow-2xl text-stone-200 overflow-hidden flex flex-col relative">
        <div className="absolute top-0 left-0 right-0 h-1 bg-gradient-to-r from-amber-900 via-amber-400 to-amber-900"></div>
        
        {/* Header */}
        <div className="flex justify-between items-center p-8 border-b border-stone-800 bg-black/40">
          <div className="flex items-center gap-4">
            <div className="p-3 bg-amber-900/20 rounded-2xl border border-amber-900/40 text-amber-500">
                <Users size={24} />
            </div>
            <div>
              <h2 className="text-3xl font-serif text-amber-500 tracking-[0.2em]">灵犀编队</h2>
              <p className="text-xs text-stone-500 mt-1 uppercase tracking-widest font-mono">Soul-Link Team Formation</p>
            </div>
          </div>
          <div className="flex items-center gap-6">
             <div className="text-right">
                <div className="text-[10px] text-stone-500 uppercase tracking-widest font-bold">小队规模</div>
                <div className="text-amber-500 font-serif text-xl">{currentTeamIds.length} / {MAX_TEAM_SIZE}</div>
             </div>
             <button onClick={onClose} className="hover:text-amber-500 transition-colors p-2 bg-stone-800/50 rounded-full">
               <X size={24} />
             </button>
          </div>
        </div>

        {/* Current Team Slots */}
        <div className="p-8 bg-black/20 border-b border-stone-800/50">
           <div className="flex justify-center gap-4 md:gap-8">
              {Array.from({ length: MAX_TEAM_SIZE }).map((_, index) => {
                 const charId = currentTeamIds[index];
                 const char = unlockedCompanions.find(c => c.id === charId);
                 
                 return (
                    <div key={index} className="flex flex-col items-center gap-3">
                       <div className={`relative w-20 h-20 md:w-28 md:h-28 rounded-2xl border-2 flex items-center justify-center transition-all overflow-hidden
                          ${char ? getRarityStyle(char.rarity) + ' bg-stone-800' : 'border-dashed border-stone-800 bg-stone-900/40 text-stone-800'}
                       `}>
                          {char ? (
                             <>
                                <img src={char.avatarUrl} className="w-full h-full object-cover" alt={char.name} />
                                <button 
                                  onClick={() => toggleMember(char.id)}
                                  className="absolute -top-1 -right-1 bg-red-600 text-white rounded-full p-1 shadow-lg hover:bg-red-500 transition-all active:scale-90"
                                >
                                   <Minus size={14} />
                                </button>
                                <div className={`absolute bottom-0 left-0 right-0 py-0.5 text-[8px] font-black text-center ${getRarityTag(char.rarity)}`}>
                                   {char.rarity}
                                </div>
                             </>
                          ) : (
                             <Plus size={32} className="opacity-20" />
                          )}
                       </div>
                       <span className={`text-[10px] font-serif tracking-widest ${char ? 'text-amber-200' : 'text-stone-700'}`}>
                          {char ? char.name : '虚位待发'}
                       </span>
                    </div>
                 );
              })}
           </div>
        </div>

        {/* Candidate List */}
        <div className="flex-1 overflow-y-auto p-12 scrollbar-hide">
           {unlockedCompanions.length > 0 ? (
             <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-6 gap-6">
                {unlockedCompanions.map((char) => {
                   const isInTeam = currentTeamIds.includes(char.id);
                   return (
                      <button 
                        key={char.id} 
                        onClick={() => toggleMember(char.id)}
                        disabled={!isInTeam && currentTeamIds.length >= MAX_TEAM_SIZE}
                        className={`group relative flex flex-col items-center gap-3 transition-all outline-none
                           ${isInTeam ? 'opacity-100 scale-105' : currentTeamIds.length >= MAX_TEAM_SIZE ? 'opacity-30' : 'hover:scale-105'}
                        `}
                      >
                         <div className={`relative aspect-[3/4] w-full rounded-2xl border-2 overflow-hidden shadow-xl transition-all
                            ${getRarityStyle(char.rarity)}
                         `}>
                            <img src={char.avatarUrl} className="w-full h-full object-cover" alt={char.name} />
                            
                            {isInTeam && (
                               <div className="absolute inset-0 bg-amber-500/20 backdrop-blur-[1px] flex items-center justify-center">
                                  <div className="bg-amber-500 text-stone-900 text-[10px] font-black px-3 py-1 rounded-full shadow-xl">
                                     出战中
                                  </div>
                               </div>
                            )}

                            <div className={`absolute top-2 right-2 text-[8px] font-black px-1.5 py-0.5 rounded shadow-sm ${getRarityTag(char.rarity)}`}>
                               {char.rarity}
                            </div>
                         </div>
                         <div className="text-center">
                            <h4 className="text-sm font-serif tracking-widest text-stone-200">{char.name}</h4>
                            <p className="text-[10px] text-stone-500 font-mono mt-0.5">{char.race}</p>
                         </div>
                      </button>
                   );
                })}
             </div>
           ) : (
              <div className="h-full flex flex-col items-center justify-center text-stone-700 gap-4 opacity-40">
                  <Sparkles size={64} /><p className="tracking-widest italic text-lg">尚未感应到任何契约兽夫</p>
              </div>
           )}
        </div>

        <div className="p-8 bg-black/40 text-center border-t border-stone-800">
            <p className="text-stone-600 text-[10px] tracking-[0.4em] uppercase font-bold">
               "灵犀共鸣，方能主宰这片蛮荒之地。"
            </p>
        </div>
      </div>
    </div>
  );
};

export default TeamModal;
