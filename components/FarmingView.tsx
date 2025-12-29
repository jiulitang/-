
import React, { useState } from 'react';
import { X, Droplets, Sprout, ArrowLeft, Leaf, Sparkles, Users } from 'lucide-react';
import { Crop, InventoryItem, Character } from '../types';

interface FarmingViewProps {
  farming: { plots: (Crop | null)[], assignedCompanionId: string | null };
  inventory: InventoryItem[];
  companions: Character[];
  currentDay: number;
  onPlant: (plotIndex: number, seedId: string) => void;
  onWater: (plotIndex: number) => void;
  onFertilize: (plotIndex: number) => void;
  onHarvest: (plotIndex: number) => void;
  onAssign: (companionId: string | null) => void;
  onClose: () => void;
}

const FarmingView: React.FC<FarmingViewProps> = ({ 
  farming, inventory, companions, currentDay, onPlant, onWater, onFertilize, onHarvest, onAssign, onClose 
}) => {
  const [selectedPlot, setSelectedPlot] = useState<number | null>(null);
  const seeds = inventory.filter(i => i.category === '种子');
  const assignedCompanion = companions.find(c => c.id === farming.assignedCompanionId);

  return (
    <div className="fixed inset-0 bg-black/90 backdrop-blur-xl z-[100] flex items-center justify-center p-4 animate-fade-in">
      <div className="bg-stone-900 border border-stone-800 rounded-[2.5rem] w-full max-w-4xl h-[85vh] flex flex-col overflow-hidden">
        <div className="p-8 border-b border-stone-800 flex items-center justify-between">
          <div className="flex items-center gap-4">
             <div className="p-3 bg-emerald-950/40 rounded-2xl text-emerald-500"><Sprout size={28}/></div>
             <div>
               <h2 className="text-2xl font-serif text-emerald-400 tracking-widest">旷野农场</h2>
               <p className="text-xs text-stone-500 uppercase tracking-widest font-mono">Wilderness Farming Ops</p>
             </div>
          </div>
          <button onClick={onClose} className="p-2 bg-stone-800 rounded-full text-stone-500 hover:text-white"><X size={28}/></button>
        </div>

        <div className="flex-1 overflow-y-auto p-8 grid grid-cols-1 md:grid-cols-2 gap-8">
           <div className="grid grid-cols-3 gap-4 h-fit">
              {farming.plots.map((plot, idx) => (
                <div key={idx} onClick={() => setSelectedPlot(idx)} className={`aspect-square rounded-2xl border-2 transition-all cursor-pointer flex items-center justify-center ${selectedPlot === idx ? 'border-emerald-500 bg-emerald-900/10' : 'border-stone-800 bg-stone-950/40'}`}>
                   {plot ? <Leaf size={32} className={plot.isWatered ? 'text-emerald-400' : 'text-stone-700'}/> : <Sprout size={24} className="opacity-10"/>}
                </div>
              ))}
           </div>
           
           <div className="bg-stone-950/40 rounded-3xl p-6 border border-stone-800 flex flex-col justify-between">
              {selectedPlot === null ? (
                <div className="flex-1 flex flex-col items-center justify-center text-stone-600 gap-4">
                   <Sprout size={48} className="opacity-20"/>
                   <p className="italic font-serif">请点击地块进行操作</p>
                </div>
              ) : (
                <div className="space-y-6">
                   <h3 className="text-xl font-serif text-emerald-100 flex justify-between">
                      <span>地块 #{selectedPlot + 1}</span>
                      <button onClick={() => setSelectedPlot(null)}><X size={16}/></button>
                   </h3>
                   {!farming.plots[selectedPlot] ? (
                      <div className="space-y-4">
                         <p className="text-xs text-stone-500">选择种子播种：</p>
                         <div className="grid grid-cols-2 gap-3">
                            {seeds.map(s => (
                              <button key={s.id} onClick={() => onPlant(selectedPlot, s.id)} className="p-3 bg-stone-900 border border-stone-800 rounded-xl text-xs hover:border-emerald-500">{s.name}</button>
                            ))}
                            {seeds.length === 0 && <p className="text-[10px] text-stone-700 italic col-span-2">行囊中没有种子</p>}
                         </div>
                      </div>
                   ) : (
                      <div className="space-y-4">
                         <div className="flex gap-4">
                            <button onClick={() => onWater(selectedPlot)} className="flex-1 p-4 bg-blue-900/10 border border-blue-900/40 rounded-2xl flex flex-col items-center gap-2"><Droplets size={24}/><span className="text-xs">浇水</span></button>
                            <button onClick={() => onFertilize(selectedPlot)} className="flex-1 p-4 bg-amber-900/10 border border-amber-900/40 rounded-2xl flex flex-col items-center gap-2"><Sparkles size={24}/><span className="text-xs">施肥</span></button>
                         </div>
                         <button onClick={() => onHarvest(selectedPlot)} className="w-full py-4 bg-emerald-700 rounded-2xl font-bold tracking-widest hover:bg-emerald-600 transition-all">尝试收获</button>
                      </div>
                   )}
                </div>
              )}
              
              <div className="mt-8 pt-6 border-t border-stone-800">
                 <div className="flex items-center justify-between">
                    <div className="flex items-center gap-3">
                       <div className="w-10 h-10 rounded-full bg-stone-900 overflow-hidden flex items-center justify-center">
                          {assignedCompanion ? <img src={assignedCompanion.avatarUrl} className="w-full h-full object-cover"/> : <Users size={20} className="text-stone-700"/>}
                       </div>
                       <div className="text-xs"><div className="text-stone-500 uppercase tracking-tighter">当前值守</div><div className="font-serif">{assignedCompanion ? assignedCompanion.name : '无人'}</div></div>
                    </div>
                    <button onClick={() => onAssign(assignedCompanion ? null : (companions[0]?.id || null))} className="px-4 py-2 bg-stone-800 hover:bg-stone-700 rounded-xl text-xs">委派</button>
                 </div>
              </div>
           </div>
        </div>
      </div>
    </div>
  );
};

export default FarmingView;
