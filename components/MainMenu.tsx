import React from 'react';
import { Settings, Play, BookOpen } from 'lucide-react';

interface MainMenuProps {
  onStart: () => void;
  onSettings: () => void;
  hasSaveData?: boolean;
}

const MainMenu: React.FC<MainMenuProps> = ({ onStart, onSettings, hasSaveData }) => {
  return (
    <div className="relative w-full h-screen flex items-center justify-center bg-stone-900">
      <div 
        className="absolute inset-0 z-0 opacity-40 bg-cover bg-center"
        style={{ backgroundImage: 'url("https://images.unsplash.com/photo-1518709268805-4e9042af9f23?q=80&w=1920&auto=format&fit=crop")' }}
      ></div>
      <div className="absolute inset-0 bg-gradient-to-t from-stone-950 via-transparent to-stone-950 z-0"></div>

      <div className="relative z-10 flex flex-col items-center gap-8 animate-fade-in p-8 text-center">
        
        <div className="mb-8">
          <h1 className="text-7xl md:text-9xl font-serif text-transparent bg-clip-text bg-gradient-to-r from-amber-200 via-yellow-400 to-amber-600 drop-shadow-2xl tracking-widest mb-4">
            兽世恋语
          </h1>
          <h2 className="text-xl md:text-2xl font-light text-amber-100/60 tracking-[0.3em] uppercase">
            My Special Beastmen
          </h2>
        </div>

        <div className="flex flex-col gap-5 w-full max-w-xs">
          <button 
            onClick={onStart}
            className="group relative px-8 py-5 bg-stone-900/80 hover:bg-amber-900/80 border border-amber-700/50 rounded-xl text-amber-100 transition-all duration-500 backdrop-blur-md flex items-center justify-center gap-3 overflow-hidden shadow-xl"
          >
            <span className="absolute inset-0 w-0 bg-amber-600/20 transition-all duration-500 ease-out group-hover:w-full"></span>
            <Play size={24} className="relative z-10 fill-amber-500/20" />
            <span className="relative z-10 font-serif text-xl tracking-widest">踏入旷野</span>
          </button>

          <button 
            disabled={!hasSaveData}
            className={`group relative px-8 py-4 border border-stone-700/50 rounded-xl transition-all duration-300 backdrop-blur-md flex items-center justify-center gap-3 ${hasSaveData ? 'bg-stone-900/80 hover:bg-stone-800 text-stone-300' : 'bg-stone-900/40 text-stone-600 cursor-not-allowed opacity-50'}`}
          >
             <BookOpen size={20} />
            <span className="font-serif text-lg tracking-wide">往日旧梦</span>
          </button>

          <button 
            onClick={onSettings}
            className="group relative px-8 py-4 bg-stone-900/40 hover:bg-stone-800/60 border border-stone-700/30 rounded-xl text-stone-400 transition-all duration-300 backdrop-blur-md flex items-center justify-center gap-3"
          >
            <Settings size={20} />
            <span className="font-serif text-lg tracking-wide">感知设置</span>
          </button>
        </div>

        <div className="mt-16 text-stone-600 text-xs font-mono tracking-widest opacity-60">
          VERSION 1.0.4 ALPHA • 内核已链接 GEMINI
        </div>
      </div>
    </div>
  );
};

export default MainMenu;