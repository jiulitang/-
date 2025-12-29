
import React from 'react';
import { X, Info } from 'lucide-react';

interface SettingsModalProps {
  onClose: () => void;
  // Fix: Removed missing onSave from interface to resolve errors
}

const SettingsModal: React.FC<SettingsModalProps> = ({ onClose }) => {
  return (
    <div className="fixed inset-0 bg-black/90 backdrop-blur-md flex items-center justify-center z-50 p-4">
      <div className="bg-stone-900 border border-amber-900/50 rounded-2xl w-full max-w-md shadow-2xl text-stone-200 overflow-hidden flex flex-col">
        
        <div className="flex justify-between items-center p-5 border-b border-stone-800 bg-black/40">
          <h2 className="text-xl font-serif text-amber-500 tracking-widest">感知中枢设置</h2>
          <button onClick={onClose} className="hover:text-amber-500 transition-colors">
            <X size={24} />
          </button>
        </div>

        <div className="p-8 space-y-6">
          <div className="bg-amber-900/10 border border-amber-900/30 p-4 rounded-xl flex gap-3 items-start">
             <Info className="text-amber-500 shrink-0 mt-1" size={20} />
             <div className="text-sm leading-relaxed text-amber-200/80">
               游戏引擎目前已直接对接 <strong>Gemini 3 Flash</strong> 云端大脑，无需额外配置 API 密钥即可体验最纯正的兽世剧情。
             </div>
          </div>

          <div className="space-y-4 text-sm text-stone-400">
             <div className="flex justify-between border-b border-stone-800 pb-2">
                <span>语言版本</span>
                <span className="text-stone-100">简体中文</span>
             </div>
             <div className="flex justify-between border-b border-stone-800 pb-2">
                <span>剧情深度</span>
                <span className="text-stone-100">高自由度 AI 生成</span>
             </div>
             <div className="flex justify-between border-b border-stone-800 pb-2">
                <span>渲染核心</span>
                <span className="text-stone-100">Tailwind Graphics</span>
             </div>
          </div>
        </div>

        <div className="p-6 bg-black/20 flex justify-center">
          <button 
            onClick={onClose}
            className="bg-amber-700 hover:bg-amber-600 text-white px-10 py-3 rounded-xl font-serif tracking-widest transition-all shadow-lg"
          >
            返回荒野
          </button>
        </div>
      </div>
    </div>
  );
};

export default SettingsModal;
