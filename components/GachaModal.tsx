
import React, { useState } from 'react';
import { X, Sparkles, Star, Zap, Crown } from 'lucide-react';
import { Character } from '../types';
import { CHARACTERS_POOL } from '../constants';

interface GachaModalProps {
  crystals: number;
  onSummon: (results: Character[]) => void;
  onClose: () => void;
}

const GachaModal: React.FC<GachaModalProps> = ({ crystals, onSummon, onClose }) => {
  const [isSummoning, setIsSummoning] = useState(false);
  const [results, setResults] = useState<Character[] | null>(null);

  const pullOne = (isGuaranteedSSR = false): Character => {
    const rand = Math.random() * 100;
    
    // 如果是保底位且随机结果不是SSR以上，则强行分配SSR+
    if (isGuaranteedSSR) {
      const highRand = Math.random() * 100;
      if (highRand < 10) return CHARACTERS_POOL.find(c => c.rarity === 'UR')!;
      return CHARACTERS_POOL.filter(c => c.rarity === 'SSR')[Math.floor(Math.random() * CHARACTERS_POOL.filter(c => c.rarity === 'SSR').length)];
    }

    if (rand < 1) return CHARACTERS_POOL.find(c => c.rarity === 'UR')!;
    if (rand < 5) return CHARACTERS_POOL.filter(c => c.rarity === 'SSR')[Math.floor(Math.random() * CHARACTERS_POOL.filter(c => c.rarity === 'SSR').length)];
    if (rand < 25) return CHARACTERS_POOL.filter(c => c.rarity === 'SR')[Math.floor(Math.random() * CHARACTERS_POOL.filter(c => c.rarity === 'SR').length)];
    return CHARACTERS_POOL.filter(c => c.rarity === 'R')[Math.floor(Math.random() * CHARACTERS_POOL.filter(c => c.rarity === 'R').length)];
  };

  const handleSummon = (count: number) => {
    const cost = count * 160;
    if (crystals < cost || isSummoning) return;
    
    setIsSummoning(true);
    setResults(null);

    setTimeout(() => {
      const newResults: Character[] = [];
      let hasSSRPlus = false;

      for (let i = 0; i < count; i++) {
        // 十连抽的最后一位如果没有SSR+，则触发保底
        const isLastOfTen = count === 10 && i === 9;
        const char = pullOne(isLastOfTen && !hasSSRPlus);
        if (char.rarity === 'SSR' || char.rarity === 'UR') hasSSRPlus = true;
        newResults.push(char);
      }

      setResults(newResults);
      onSummon(newResults);
      setIsSummoning(false);
    }, 1200);
  };

  const getRarityColor = (rarity: string) => {
    switch (rarity) {
      case 'UR': return 'from-amber-400 via-rose-500 to-purple-600';
      case 'SSR': return 'from-amber-200 to-amber-600';
      case 'SR': return 'from-purple-400 to-indigo-600';
      default: return 'from-stone-400 to-stone-600';
    }
  };

  return (
    <div className="fixed inset-0 bg-black/95 backdrop-blur-3xl flex items-center justify-center z-50 p-4 animate-fade-in overflow-hidden">
      <div className="absolute inset-0 z-0 pointer-events-none">
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[1000px] h-[1000px] bg-amber-500/5 rounded-full blur-[150px]"></div>
          <div className="absolute top-0 left-0 w-full h-full bg-[url('https://www.transparenttextures.com/patterns/stardust.png')] opacity-10"></div>
      </div>

      <div className="bg-stone-900 border border-amber-900/40 rounded-[3rem] w-full max-w-5xl h-[85vh] shadow-2xl text-stone-200 overflow-hidden flex flex-col relative z-10">
        <div className="flex justify-between items-center p-8 border-b border-stone-800 bg-black/40">
          <div>
            <h2 className="text-3xl font-serif text-amber-500 tracking-[0.2em]">灵犀召集</h2>
            <p className="text-xs text-stone-500 mt-1 uppercase tracking-widest font-mono">Soul-Link Gacha Summon</p>
          </div>
          <button onClick={onClose} className="hover:text-amber-500 transition-colors p-2 bg-stone-800/50 rounded-full">
            <X size={24} />
          </button>
        </div>

        <div className="flex-1 flex flex-col items-center justify-center p-8 relative overflow-y-auto scrollbar-hide">
          {!results && !isSummoning && (
             <div className="text-center space-y-12 animate-fade-in">
                <div className="relative group">
                    <div className="absolute inset-0 bg-amber-500/10 rounded-full blur-3xl animate-pulse"></div>
                    <div className="relative z-10 w-48 h-48 mx-auto bg-stone-800 rounded-full border-2 border-amber-600/50 flex items-center justify-center shadow-[0_0_80px_rgba(245,158,11,0.1)]">
                        <Sparkles size={80} className="text-amber-400 animate-spin-slow" />
                    </div>
                </div>
                <div className="space-y-4">
                   <h3 className="text-3xl font-serif text-amber-50 font-light tracking-widest">命运的齿轮已然转动</h3>
                   <p className="text-stone-500 text-sm max-w-md mx-auto leading-relaxed italic">
                      十连祈愿必定感应到 【SSR】 或更高阶位的强大灵犀。
                   </p>
                </div>
                <div className="flex gap-6">
                    <button 
                      onClick={() => handleSummon(1)}
                      disabled={crystals < 160}
                      className="group relative px-10 py-4 bg-stone-800 border border-amber-900/50 hover:bg-stone-700 rounded-2xl transition-all active:scale-95"
                    >
                       <span className="text-lg font-serif tracking-widest text-amber-100">单次祈愿</span>
                       <div className="text-[10px] text-stone-500 mt-1 flex items-center justify-center gap-1">
                          <Zap size={10} /> 160 晶石
                       </div>
                    </button>
                    <button 
                      onClick={() => handleSummon(10)}
                      disabled={crystals < 1600}
                      className="group relative px-14 py-4 bg-amber-700 hover:bg-amber-600 disabled:bg-stone-800 rounded-2xl transition-all shadow-xl active:scale-95 overflow-hidden"
                    >
                       <div className="relative z-10">
                          <span className="text-xl font-serif tracking-widest text-white">十连祈愿</span>
                          <div className="text-[10px] text-amber-200/60 mt-1 flex items-center justify-center gap-1">
                            <Crown size={10} /> 1600 晶石
                          </div>
                       </div>
                       <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/10 to-transparent -translate-x-full group-hover:translate-x-full transition-transform duration-1000"></div>
                    </button>
                </div>
             </div>
          )}

          {isSummoning && (
            <div className="flex flex-col items-center gap-8 animate-fade-in">
               <div className="relative">
                  <div className="w-32 h-32 border-4 border-amber-500/10 border-t-amber-500 rounded-full animate-spin"></div>
                  <Sparkles size={32} className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 text-amber-400 animate-pulse" />
               </div>
               <p className="text-amber-500 font-serif tracking-[0.5em] animate-pulse uppercase text-sm">灵感捕获中...</p>
            </div>
          )}

          {results && (
            <div className="w-full animate-fade-in py-4">
               {results.length === 1 ? (
                 <div className="flex flex-col items-center space-y-8">
                    <div className="relative group scale-110">
                       <div className={`absolute -inset-6 rounded-[3rem] blur-3xl opacity-40 bg-gradient-to-br ${getRarityColor(results[0].rarity)}`}></div>
                       <div className={`relative w-64 h-80 rounded-[2.5rem] bg-stone-900 border-2 overflow-hidden shadow-2xl
                          ${results[0].rarity === 'UR' ? 'border-amber-400 animate-pulse' : 'border-stone-700'}
                       `}>
                          <img src={results[0].avatarUrl} className="w-full h-full object-cover" alt={results[0].name} />
                          <div className="absolute bottom-0 left-0 right-0 p-6 bg-gradient-to-t from-black via-black/40 to-transparent">
                             <div className="flex justify-between items-end">
                                <div>
                                   <h4 className="text-2xl font-serif text-white">{results[0].name}</h4>
                                   <p className="text-[10px] text-stone-400 uppercase tracking-widest">{results[0].race}</p>
                                </div>
                                <div className={`px-3 py-1 rounded text-xs font-black shadow-lg bg-gradient-to-br ${getRarityColor(results[0].rarity)} text-white`}>
                                   {results[0].rarity}
                                </div>
                             </div>
                          </div>
                       </div>
                    </div>
                    <button onClick={() => setResults(null)} className="px-12 py-3 bg-stone-800 hover:bg-stone-700 rounded-xl text-amber-500 font-serif tracking-widest border border-amber-900/30 transition-all">收下灵犀</button>
                 </div>
               ) : (
                 <div className="space-y-10">
                    <div className="grid grid-cols-2 sm:grid-cols-5 gap-4 max-w-4xl mx-auto">
                       {results.map((char, idx) => (
                          <div key={idx} className="animate-fade-in flex flex-col items-center gap-2 group" style={{ animationDelay: `${idx * 0.1}s` }}>
                             <div className={`relative w-full aspect-[3/4] rounded-2xl border transition-all overflow-hidden group-hover:scale-105
                                ${char.rarity === 'UR' || char.rarity === 'SSR' ? 'border-amber-500/50 shadow-lg shadow-amber-900/20' : 'border-stone-800'}
                             `}>
                                <img src={char.avatarUrl} className="w-full h-full object-cover" alt={char.name} />
                                <div className={`absolute top-2 right-2 px-1.5 py-0.5 rounded-[4px] text-[8px] font-black bg-gradient-to-br ${getRarityColor(char.rarity)} text-white shadow-sm`}>
                                   {char.rarity}
                                </div>
                                <div className="absolute bottom-0 left-0 right-0 p-2 bg-gradient-to-t from-black to-transparent">
                                   <p className="text-[10px] text-white font-serif text-center">{char.name}</p>
                                </div>
                             </div>
                          </div>
                       ))}
                    </div>
                    <div className="text-center">
                       <button onClick={() => setResults(null)} className="px-16 py-3 bg-amber-900/20 hover:bg-amber-900/40 border border-amber-700/50 rounded-2xl text-amber-500 font-serif tracking-widest transition-all active:scale-95 shadow-xl">
                          全部确认
                       </button>
                    </div>
                 </div>
               )}
            </div>
          )}
        </div>

        <div className="p-8 bg-black/40 flex justify-between items-center border-t border-stone-800">
          <div className="flex flex-col gap-1">
             <div className="text-stone-500 text-[10px] font-mono tracking-widest uppercase">
               UR 1% | SSR 4% | SR 20% | R 75%
             </div>
             <div className="text-[10px] text-amber-600 font-bold uppercase tracking-tighter">
               GUARANTEED SSR+ EVERY 10 SUMMONS
             </div>
          </div>
          <div className="flex items-center gap-4">
             <span className="text-stone-400 text-xs">持有晶石: <span className="text-amber-500 font-bold text-lg">{crystals}</span></span>
          </div>
        </div>
      </div>
    </div>
  );
};

export default GachaModal;
