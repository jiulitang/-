
import React from 'react';
import { X, CheckCircle2, Gift, Sparkles, ScrollText, ChevronRight } from 'lucide-react';
import { Task } from '../types';

interface TaskModalProps {
  tasks: Task[];
  onClaim: (taskId: string) => void;
  onClose: () => void;
}

const TaskModal: React.FC<TaskModalProps> = ({ tasks, onClaim, onClose }) => {
  const guideTasks = tasks.filter(t => t.type === 'GUIDE');
  const mainTask = tasks.find(t => t.type === 'MAIN');

  return (
    <div className="fixed inset-0 bg-black/90 backdrop-blur-2xl flex items-center justify-center z-50 p-4 animate-fade-in">
      <div className="bg-stone-900 border border-amber-900/30 rounded-[2.5rem] w-full max-w-2xl shadow-2xl text-stone-200 overflow-hidden flex flex-col relative max-h-[85vh]">
        {/* Decorative elements */}
        <div className="absolute -top-24 -left-24 w-64 h-64 bg-amber-500/10 rounded-full blur-[80px] pointer-events-none"></div>
        <div className="absolute top-0 left-0 right-0 h-1.5 bg-gradient-to-r from-amber-800 via-amber-400 to-amber-800"></div>
        
        <div className="flex justify-between items-center p-8 border-b border-stone-800/50 bg-black/40">
          <div className="flex items-center gap-4">
            <div className="p-3 bg-amber-900/20 rounded-2xl border border-amber-900/40 text-amber-500">
                <ScrollText size={24} />
            </div>
            <div>
              <h2 className="text-3xl font-serif text-amber-500 tracking-[0.2em]">兽世启示录</h2>
              <p className="text-xs text-stone-500 mt-1 uppercase tracking-widest font-mono">Apocalypse Revelation Tasks</p>
            </div>
          </div>
          <button onClick={onClose} className="hover:bg-stone-800 transition-all p-2 rounded-full text-stone-500 hover:text-white">
            <X size={28} />
          </button>
        </div>

        <div className="flex-1 overflow-y-auto p-8 space-y-10 scrollbar-hide">
          {/* 主线任务展示 */}
          {mainTask && (
            <section className="space-y-4">
               <div className="flex items-center gap-2 px-2">
                 <Sparkles size={16} className="text-amber-500" />
                 <h3 className="text-xs font-bold uppercase tracking-[0.3em] text-stone-500">当前主线剧情</h3>
               </div>
               <div className={`p-6 rounded-[2rem] border transition-all relative overflow-hidden group
                 ${mainTask.isCompleted ? 'bg-amber-900/10 border-amber-500/50' : 'bg-stone-800/40 border-stone-700/50'}
               `}>
                  <div className="relative z-10 flex justify-between items-start">
                    <div className="space-y-2 max-w-[70%]">
                      <h4 className={`text-2xl font-serif ${mainTask.isCompleted ? 'text-amber-200' : 'text-stone-200'}`}>{mainTask.title}</h4>
                      <p className="text-sm text-stone-400 leading-relaxed italic">"{mainTask.description}"</p>
                    </div>
                    <div className="flex flex-col items-end gap-3">
                        <div className="bg-black/40 px-3 py-1.5 rounded-full border border-stone-700/50 flex items-center gap-2">
                            <Gift size={14} className="text-amber-500" />
                            <span className="text-[10px] font-bold text-stone-300">{mainTask.rewardDescription}</span>
                        </div>
                        {mainTask.isCompleted && !mainTask.isClaimed && (
                            <button 
                              onClick={() => onClaim(mainTask.id)}
                              className="px-6 py-2 bg-amber-600 hover:bg-amber-500 text-white rounded-xl text-xs font-bold transition-all active:scale-95 shadow-[0_0_15px_rgba(217,119,6,0.4)]"
                            >
                                领取奖励
                            </button>
                        )}
                        {mainTask.isClaimed && <div className="text-amber-500/40 font-serif flex items-center gap-1 text-sm italic"><CheckCircle2 size={16}/> 已了结</div>}
                    </div>
                  </div>
                  {/* Decorative faint icon in background */}
                  <ScrollText className="absolute -right-8 -bottom-8 text-stone-500/5 rotate-12" size={120} />
               </div>
            </section>
          )}

          {/* 引导任务列表 */}
          <section className="space-y-4">
             <div className="flex items-center gap-2 px-2">
               <ChevronRight size={16} className="text-stone-600" />
               <h3 className="text-xs font-bold uppercase tracking-[0.3em] text-stone-500">成长指引</h3>
             </div>
             <div className="grid gap-3">
               {guideTasks.map((task) => (
                 <div key={task.id} className={`p-4 rounded-3xl border flex items-center justify-between transition-all
                   ${task.isClaimed ? 'bg-stone-900/40 border-stone-800 opacity-60' : task.isCompleted ? 'bg-amber-900/5 border-amber-900/30' : 'bg-stone-800/20 border-stone-800'}
                 `}>
                    <div className="flex items-center gap-4">
                       <div className={`w-10 h-10 rounded-full flex items-center justify-center border
                         ${task.isCompleted ? 'bg-amber-500/10 border-amber-500/50 text-amber-500' : 'bg-stone-900 border-stone-700 text-stone-600'}
                       `}>
                          {task.isClaimed ? <CheckCircle2 size={20} /> : <Gift size={20} />}
                       </div>
                       <div>
                          <h5 className={`font-serif text-lg ${task.isCompleted ? 'text-stone-100' : 'text-stone-400'}`}>{task.title}</h5>
                          <p className="text-[10px] text-stone-500 tracking-wider">{task.description}</p>
                       </div>
                    </div>
                    
                    <div className="flex items-center gap-4">
                       <span className="text-[10px] text-stone-600 font-mono italic">{task.rewardDescription}</span>
                       {task.isCompleted && !task.isClaimed ? (
                         <button 
                           onClick={() => onClaim(task.id)}
                           className="bg-amber-700/80 hover:bg-amber-600 text-white p-2 rounded-xl transition-all"
                         >
                           <ChevronRight size={20} />
                         </button>
                       ) : task.isClaimed ? (
                         <div className="w-8 h-8 rounded-full flex items-center justify-center text-amber-900/40">
                            <CheckCircle2 size={24} />
                         </div>
                       ) : (
                         <div className="w-8 h-8 rounded-full border border-stone-800"></div>
                       )}
                    </div>
                 </div>
               ))}
             </div>
          </section>
        </div>

        <div className="p-8 bg-black/20 text-center border-t border-stone-800/50">
            <p className="text-stone-600 text-[10px] tracking-[0.4em] uppercase font-bold">
               "宿命交织成网，每一步皆有回应。"
            </p>
        </div>
      </div>
    </div>
  );
};

export default TaskModal;
