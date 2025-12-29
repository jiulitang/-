
import React, { useState, useRef } from 'react';
import { 
  X, MessageSquare, Globe, ShoppingBag, Twitter, ChevronLeft, 
  Wifi, Battery, Signal, Search, Heart, Share2, MessageCircle, 
  User, Camera, Beef, Droplets, Gift, Package, Zap 
} from 'lucide-react';
import { PlayerStats, Character } from '../types';

interface CyberBrainModalProps {
  player: PlayerStats;
  companions: Character[];
  onUpdateName: (name: string) => void;
  onUpdateAvatar: (url: string) => void;
  onBuyMeat: (amount: number, cost: number) => void;
  onClose: () => void;
}

const CyberBrainModal: React.FC<CyberBrainModalProps> = ({ player, companions, onUpdateName, onUpdateAvatar, onBuyMeat, onClose }) => {
  const [activeApp, setActiveApp] = useState<'HOME' | 'SMS' | 'FORUM' | 'SHOP' | 'TWITTER' | 'SETTINGS'>('HOME');
  const [editingName, setEditingName] = useState(player.name);
  const fileInputRef = useRef<HTMLInputElement>(null);

  const currentTime = new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit', hour12: false });

  const renderHome = () => (
    <div className="grid grid-cols-4 gap-6 p-8 animate-fade-in">
       {[
         { id: 'SMS', icon: <MessageSquare size={32}/>, label: '短信', color: 'bg-green-500' },
         { id: 'FORUM', icon: <Globe size={32}/>, label: '部落论坛', color: 'bg-blue-500' },
         { id: 'SHOP', icon: <ShoppingBag size={32}/>, label: '星际商店', color: 'bg-orange-500' },
         { id: 'TWITTER', icon: <Twitter size={32}/>, label: '推特', color: 'bg-sky-400' },
         { id: 'SETTINGS', icon: <User size={32}/>, label: '档案', color: 'bg-stone-500' },
       ].map(app => (
         <button 
           key={app.id} 
           onClick={() => setActiveApp(app.id as any)}
           className="flex flex-col items-center gap-2 group active:scale-90 transition-all"
         >
            <div className={`w-14 h-14 rounded-2xl ${app.color} flex items-center justify-center text-white shadow-lg`}>
               {app.icon}
            </div>
            <span className="text-[10px] text-white/80 font-medium">{app.label}</span>
         </button>
       ))}
    </div>
  );

  const renderSMS = () => (
    <div className="flex flex-col h-full bg-black animate-fade-in">
       <div className="p-4 border-b border-stone-800 flex items-center gap-4">
          <button onClick={() => setActiveApp('HOME')}><ChevronLeft size={24}/></button>
          <h3 className="text-xl font-bold">短信</h3>
       </div>
       <div className="flex-1 overflow-y-auto p-4 space-y-4">
          {companions.length > 0 ? companions.map(c => (
             <div key={c.id} className="flex gap-4 p-3 bg-stone-900/50 rounded-2xl border border-white/5">
                <div className="w-12 h-12 rounded-full overflow-hidden border border-stone-700">
                   <img src={c.avatarUrl} className="w-full h-full object-cover" />
                </div>
                <div className="flex-1">
                   <div className="flex justify-between">
                      <span className="font-bold text-sm text-stone-100">{c.name}</span>
                      <span className="text-[10px] text-stone-500">刚刚</span>
                   </div>
                   <p className="text-xs text-stone-400 mt-1 line-clamp-1">
                      {c.affection > 100 ? "今天想见你。" : "保护好自己。"}
                   </p>
                </div>
             </div>
          )) : (
             <div className="h-full flex items-center justify-center text-stone-600 text-sm italic">暂无联系人</div>
          )}
       </div>
    </div>
  );

  return (
    <div className="fixed inset-0 bg-black/80 backdrop-blur-xl z-[100] flex items-center justify-center p-4 animate-fade-in">
       {/* 手机外壳 */}
       <div className="relative w-[320px] h-[640px] bg-stone-950 rounded-[3rem] border-[8px] border-stone-800 shadow-2xl overflow-hidden flex flex-col">
          <div className="h-8 flex justify-between items-center px-8 text-[10px] text-white font-bold z-50">
             <span>{currentTime}</span>
             <div className="flex items-center gap-1.5"><Signal size={10}/><Wifi size={10}/><Battery size={10} className="rotate-90"/></div>
          </div>
          <div className="absolute top-0 left-1/2 -translate-x-1/2 w-32 h-6 bg-stone-800 rounded-b-2xl z-50"></div>
          <div className="flex-1 overflow-hidden relative">
             {activeApp === 'HOME' && renderHome()}
             {activeApp === 'SMS' && renderSMS()}
             {activeApp === 'SETTINGS' && (
               <div className="p-8 space-y-8 flex flex-col items-center animate-fade-in">
                  <div className="relative cursor-pointer group" onClick={() => fileInputRef.current?.click()}>
                     <img src={player.avatarUrl} className="w-24 h-24 rounded-full border-4 border-amber-500" />
                     <div className="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 bg-black/40 rounded-full"><Camera size={24}/></div>
                     <input type="file" ref={fileInputRef} className="hidden" accept="image/*" onChange={(e) => {
                       const file = e.target.files?.[0];
                       if(file) {
                         const reader = new FileReader();
                         reader.onloadend = () => onUpdateAvatar(reader.result as string);
                         reader.readAsDataURL(file);
                       }
                     }} />
                  </div>
                  <div className="text-center w-full">
                     <input 
                       value={editingName} 
                       onChange={(e) => setEditingName(e.target.value)}
                       onBlur={() => onUpdateName(editingName)}
                       className="bg-transparent text-center text-xl font-serif text-amber-500 border-b border-amber-900/50 outline-none w-full"
                     />
                     <p className="text-[9px] text-stone-500 mt-2 uppercase tracking-widest font-mono">QUANTUM ID: #{Math.floor(Math.random()*9999)}</p>
                  </div>
                  <button onClick={() => setActiveApp('HOME')} className="text-stone-500 text-sm underline">返回桌面</button>
               </div>
             )}
          </div>
          <div className="h-6 flex items-center justify-center p-2"><div className="w-32 h-1 bg-stone-700 rounded-full"></div></div>
       </div>
       <button onClick={onClose} className="absolute top-8 right-8 p-3 bg-stone-900 rounded-full border border-stone-800 text-stone-500 hover:text-white"><X size={24}/></button>
    </div>
  );
};

export default CyberBrainModal;
