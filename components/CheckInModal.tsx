
import React from 'react';
import { X, Gift, CheckCircle2, Lock } from 'lucide-react';
import { CHECK_IN_REWARDS } from '../constants';

interface CheckInModalProps {
  status: boolean[];
  lastCheckInDay: number;
  currentDay: number;
  onClaim: (dayIndex: number) => void;
  onClose: () => void;
}

const CheckInModal: React.FC<CheckInModalProps> = ({ status, lastCheckInDay, currentDay, onClaim, onClose }) => {
  const nextClaimIndex = status.findIndex(s => !s);
  const hasCheckedInToday = lastCheckInDay === currentDay;

  return (
    <div className="fixed inset-0 bg-black/90 backdrop-blur-xl flex items-center justify-center z-50 p-4 animate-fade-in">
      <div className="bg-stone-900 border border-amber-900/40 rounded-[2.5rem] w-full max-w-2xl shadow-2xl text-stone-200 overflow-hidden flex flex-col relative">
        <div className="absolute top-0 left-0 right-0 h-1 bg-gradient-to-r from-amber-600 via-amber-200 to-amber-600"></div>
        
        <div className="flex justify-between items-center p-8 border-b border-stone-800 bg-black/40">
          <div>
            <h2 className="text-3xl font-serif text-amber-500 tracking-[0.2em]">七日旷野礼赞</h2>
            <p className="text-xs text-stone-500 mt-1 uppercase tracking-widest font-mono">Daily Wilderness Blessing</p>
          </div>
          <button onClick={onClose} className="hover:text-amber-500 transition-colors p-2 bg-stone-800/50 rounded-full">
            <X size={24} />
          </button>
        </div>

        <div className="p-10">
          {hasCheckedInToday && (
            <div className="mb-6 bg-amber-900/20 border border-amber-900/40 p-3 rounded-2xl flex items-center gap-3 text-amber-200 text-xs">
              <Lock size={16} />
              今日礼赞已领取，请等待明日黎明升起（推进剧情至下一天）。
            </div>
          )}

          <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 mb-8">
            {CHECK_IN_REWARDS.map((reward, index) => {
              const isClaimed = status[index];
              const isAvailable = index === nextClaimIndex && !hasCheckedInToday;
              const isLocked = index > nextClaimIndex || (index === nextClaimIndex && hasCheckedInToday);
              
              return (
                <div 
                  key={index}
                  className={`relative p-5 rounded-3xl border transition-all flex flex-col items-center gap-3 overflow-hidden
                    ${isClaimed 
                      ? 'bg-stone-800/20 border-stone-700 opacity-60' 
                      : isAvailable 
                        ? 'bg-amber-900/20 border-amber-500 shadow-[0_0_20px_rgba(245,158,11,0.2)]' 
                        : 'bg-stone-900/60 border-stone-800'
                    }
                  `}
                >
                  <span className="text-[10px] font-bold uppercase tracking-widest opacity-40">DAY {reward.day}</span>
                  
                  <div className={`w-12 h-12 rounded-2xl flex items-center justify-center transition-all
                    ${isClaimed ? 'text-stone-500' : isAvailable ? 'text-amber-400' : 'text-stone-400'}
                  `}>
                    {isClaimed ? <CheckCircle2 size={32} /> : isLocked ? <Lock size={28} className="opacity-20" /> : <Gift size={32} className="animate-bounce" />}
                  </div>

                  <span className={`text-xs font-serif text-center ${isAvailable ? 'text-amber-100' : 'text-stone-400'}`}>
                    {reward.reward}
                  </span>

                  {isAvailable && (
                    <button 
                      onClick={() => onClaim(index)}
                      className="mt-2 px-4 py-1.5 bg-amber-600 hover:bg-amber-500 text-white text-[10px] rounded-full font-bold uppercase tracking-widest transition-all active:scale-90"
                    >
                      领取
                    </button>
                  )}
                  
                  {isClaimed && (
                    <div className="absolute inset-0 bg-stone-950/20 pointer-events-none"></div>
                  )}
                </div>
              );
            })}
          </div>

          <div className="text-center">
            <p className="text-stone-500 text-xs italic font-serif leading-relaxed">
              "大地知晓你的每一次跋涉，它的馈赠永不迟到。"
            </p>
          </div>
        </div>

        <div className="p-8 bg-black/20 flex justify-center border-t border-stone-800">
          <button 
            onClick={onClose}
            className="text-stone-400 hover:text-amber-500 text-sm tracking-widest transition-all"
          >
            返回荒野
          </button>
        </div>
      </div>
    </div>
  );
};

export default CheckInModal;
