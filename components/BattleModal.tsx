
import React, { useState, useEffect } from 'react';
import { Sword, Heart, Shield, Zap, Sparkles, Trophy, Skull } from 'lucide-react';
import { Character, Enemy, Skill } from '../types';

interface BattleModalProps {
  team: Character[];
  enemy: Enemy;
  onWin: (meat: number) => void;
  onLose: () => void;
}

const BattleModal: React.FC<BattleModalProps> = ({ team, enemy, onWin, onLose }) => {
  const [currentTeam, setCurrentTeam] = useState(team.map(c => ({ ...c })));
  const [currentEnemy, setCurrentEnemy] = useState({ ...enemy });
  const [logs, setLogs] = useState<string[]>(['战斗开始！面对敌人：' + enemy.name]);
  const [turn, setTurn] = useState<'PLAYER' | 'ENEMY'>('PLAYER');
  const [activeCharIndex, setActiveCharIndex] = useState(0);
  const [isFinished, setIsFinished] = useState<null | 'WIN' | 'LOSE'>(null);

  useEffect(() => {
    if (currentEnemy.hp <= 0 && !isFinished) {
      setIsFinished('WIN');
      addLog(`[胜果] 成功击败了 ${enemy.name}！获得肉类 x${enemy.rewardMeat}`);
    } else if (currentTeam.every(c => c.hp <= 0) && !isFinished) {
      setIsFinished('LOSE');
      addLog(`[惨败] 队伍力竭，落荒而逃...`);
    }
  }, [currentEnemy.hp, currentTeam, isFinished]);

  const addLog = (msg: string) => {
    setLogs(prev => [msg, ...prev].slice(0, 10));
  };

  const enemyTurn = () => {
    if (isFinished) return;
    setTimeout(() => {
      const targets = currentTeam.filter(c => c.hp > 0);
      if (targets.length === 0) return;
      const target = targets[Math.floor(Math.random() * targets.length)];
      const damage = Math.max(1, currentEnemy.attack + Math.floor(Math.random() * 10));
      
      setCurrentTeam(prev => prev.map(c => 
        c.id === target.id ? { ...c, hp: Math.max(0, c.hp - damage) } : c
      ));
      addLog(`[敌袭] ${currentEnemy.name} 攻击了 ${target.name}，造成了 ${damage} 点伤害！`);
      
      setTurn('PLAYER');
      setActiveCharIndex(0);
    }, 1000);
  };

  const handleSkill = (skill: Skill) => {
    if (turn !== 'PLAYER' || isFinished) return;
    const char = currentTeam[activeCharIndex];
    if (char.hp <= 0) {
        nextChar();
        return;
    }

    let logMsg = `[灵犀] ${char.name} 施展了【${skill.name}】！`;
    
    if (skill.effect === 'heal') {
       const healAmount = Math.abs(skill.damage);
       setCurrentTeam(prev => prev.map(c => 
         c.hp > 0 ? { ...c, hp: Math.min(c.maxHp, c.hp + healAmount) } : c
       ));
       logMsg += ` 为全队回复了 ${healAmount} 点生命。`;
    } else {
       const damage = Math.max(1, (char.attack + skill.damage) + Math.floor(Math.random() * 15));
       setCurrentEnemy(prev => ({ ...prev, hp: Math.max(0, prev.hp - damage) }));
       logMsg += ` 对敌造成 ${damage} 点伤害。`;
    }

    addLog(logMsg);
    nextChar();
  };

  const nextChar = () => {
    const nextIndex = activeCharIndex + 1;
    if (nextIndex < currentTeam.length) {
      setActiveCharIndex(nextIndex);
    } else {
      setTurn('ENEMY');
      enemyTurn();
    }
  };

  return (
    <div className="fixed inset-0 bg-stone-950/95 backdrop-blur-2xl z-[100] flex flex-col items-center justify-center p-4 md:p-8 animate-fade-in">
      <div className="w-full max-w-6xl grid grid-cols-1 lg:grid-cols-12 gap-8 h-full max-h-[90vh]">
        
        {/* Left: Team Area */}
        <div className="lg:col-span-4 flex flex-col gap-4 overflow-y-auto pr-2 scrollbar-hide">
          <h3 className="text-amber-500 font-serif tracking-widest flex items-center gap-2 mb-4">
             <Shield size={20}/> 契约守卫
          </h3>
          {currentTeam.map((char, i) => (
             <div key={char.id} className={`p-4 rounded-2xl border transition-all ${activeCharIndex === i && turn === 'PLAYER' ? 'border-amber-400 bg-amber-900/10 scale-105' : 'border-stone-800 bg-stone-900/40 opacity-70'}`}>
                <div className="flex gap-4 items-center">
                   <div className="w-16 h-16 rounded-xl overflow-hidden border border-stone-700 shrink-0">
                      <img src={char.avatarUrl} className="w-full h-full object-cover" />
                   </div>
                   <div className="flex-1">
                      <div className="flex justify-between items-center mb-1">
                         <span className="text-sm font-serif">{char.name}</span>
                         <span className="text-[10px] text-stone-500">{char.hp}/{char.maxHp}</span>
                      </div>
                      <div className="h-1.5 w-full bg-stone-800 rounded-full overflow-hidden">
                         <div className="h-full bg-rose-500 transition-all duration-500" style={{ width: `${(char.hp / char.maxHp) * 100}%` }}></div>
                      </div>
                   </div>
                </div>
             </div>
          ))}
        </div>

        {/* Center: Main Battleground */}
        <div className="lg:col-span-5 flex flex-col items-center justify-center gap-12 bg-black/20 rounded-[3rem] border border-stone-800 p-8 relative overflow-hidden">
           <div className="absolute inset-0 opacity-10 bg-[url('https://www.transparenttextures.com/patterns/stardust.png')]"></div>
           
           {/* Enemy Display */}
           <div className="flex flex-col items-center gap-6 animate-pulse">
              <div className="relative">
                 <div className="w-48 h-48 md:w-64 md:h-64 rounded-full border-4 border-rose-900/50 overflow-hidden shadow-[0_0_50px_rgba(153,27,27,0.4)]">
                    <img src={currentEnemy.imageUrl} className="w-full h-full object-cover" />
                 </div>
                 <div className="absolute -bottom-4 left-1/2 -translate-x-1/2 bg-rose-900 text-white px-6 py-1 rounded-full text-xs font-bold border border-rose-500 uppercase tracking-widest">
                    {currentEnemy.name}
                 </div>
              </div>
              <div className="w-full max-w-xs space-y-2">
                 <div className="flex justify-between text-[10px] text-rose-400 font-bold px-2 uppercase tracking-tighter">
                    <span>Vitality</span>
                    <span>{currentEnemy.hp} / {currentEnemy.maxHp}</span>
                 </div>
                 <div className="h-2 w-full bg-stone-900 rounded-full overflow-hidden border border-rose-900/20">
                    <div className="h-full bg-rose-600 shadow-[0_0_10px_rgba(225,29,72,0.5)] transition-all duration-300" style={{ width: `${(currentEnemy.hp / currentEnemy.maxHp) * 100}%` }}></div>
                 </div>
              </div>
           </div>

           {/* Skills Interface */}
           {!isFinished && turn === 'PLAYER' && (
              <div className="grid grid-cols-2 gap-4 w-full">
                 {currentTeam[activeCharIndex]?.skills.map((skill, idx) => (
                    <button 
                      key={idx}
                      onClick={() => handleSkill(skill)}
                      className="group relative p-4 bg-stone-900 border border-amber-900/30 rounded-2xl hover:border-amber-400 transition-all text-left overflow-hidden active:scale-95"
                    >
                       <div className="relative z-10">
                          <h4 className="text-amber-200 font-serif text-sm flex items-center gap-2">
                             <Zap size={14} className="text-amber-500"/> {skill.name}
                          </h4>
                          <p className="text-[10px] text-stone-500 mt-1">{skill.description}</p>
                       </div>
                       <div className="absolute inset-0 bg-gradient-to-r from-amber-500/5 to-transparent opacity-0 group-hover:opacity-100"></div>
                    </button>
                 ))}
              </div>
           )}

           {isFinished && (
              <div className="text-center space-y-6 animate-fade-in">
                 <div className="text-5xl font-serif tracking-[0.3em] uppercase bg-clip-text text-transparent bg-gradient-to-b from-amber-200 to-amber-600 drop-shadow-lg">
                    {isFinished === 'WIN' ? '大获全胜' : '败走麦城'}
                 </div>
                 <button 
                   onClick={() => isFinished === 'WIN' ? onWin(currentEnemy.rewardMeat) : onLose()}
                   className="px-12 py-3 bg-stone-800 border border-amber-900/40 rounded-full text-amber-500 font-serif tracking-widest hover:bg-stone-700 transition-all shadow-xl"
                 >
                    {isFinished === 'WIN' ? '收割资源并撤离' : '负伤撤退'}
                 </button>
              </div>
           )}
        </div>

        {/* Right: Log Area */}
        <div className="lg:col-span-3 flex flex-col bg-stone-900/60 rounded-3xl border border-stone-800/50 p-6 overflow-hidden h-full">
           <h3 className="text-xs font-bold text-stone-500 uppercase tracking-widest flex items-center gap-2 mb-4">
              <Sword size={16}/> 战斗回响
           </h3>
           <div className="flex-1 overflow-y-auto space-y-3 pr-2 scrollbar-hide">
              {logs.map((log, idx) => (
                 <div key={idx} className={`text-xs p-3 rounded-xl border ${log.includes('敌袭') ? 'bg-red-950/20 border-red-900/30 text-red-200' : 'bg-stone-800/40 border-stone-700/30 text-stone-300'}`}>
                    {log}
                 </div>
              ))}
           </div>
        </div>
      </div>
    </div>
  );
};

export default BattleModal;
