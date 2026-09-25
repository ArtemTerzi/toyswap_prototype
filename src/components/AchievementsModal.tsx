import React, { useState } from 'react';
import { X, Trophy, Sparkles, Check, ArrowRight, Lock, Gift } from 'lucide-react';
import { useApp } from '../context/AppContext';
import { SwapCoin } from './SwapCoin';

interface AchievementsModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export const AchievementsModal: React.FC<AchievementsModalProps> = ({
  isOpen,
  onClose,
}) => {
  const { achievements, claimAchievement, currentUser, setActiveScreen } = useApp();
  const [filter, setFilter] = useState<'all' | 'claimable' | 'claimed'>('all');

  if (!isOpen) return null;

  const claimableCount = achievements.filter((a) => a.is_unlocked && !a.is_claimed).length;
  const claimedCount = achievements.filter((a) => a.is_claimed).length;
  const totalRewardClaimed = achievements
    .filter((a) => a.is_claimed)
    .reduce((acc, a) => acc + a.reward_swapyky, 0);

  const filteredAchievements = achievements.filter((a) => {
    if (filter === 'claimable') return a.is_unlocked && !a.is_claimed;
    if (filter === 'claimed') return a.is_claimed;
    return true;
  });

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-4 bg-black/65 backdrop-blur-xs animate-in fade-in duration-150">
      <div className="bg-[#FBF8F1] rounded-3xl border-2 border-black max-w-xl w-full max-h-[90vh] overflow-y-auto custom-scrollbar shadow-[8px_8px_0px_#000] relative p-5 sm:p-6 space-y-5 animate-in zoom-in-95 duration-150">
        {/* Close Button */}
        <button
          onClick={onClose}
          className="absolute top-4 right-4 z-10 w-9 h-9 rounded-full bg-white border-2 border-black flex items-center justify-center hover:bg-slate-100 text-black shadow-[2px_2px_0px_#000] btn-keyboard"
          aria-label="Закрити"
        >
          <X className="w-5 h-5 stroke-[2.5]" />
        </button>

        {/* Header */}
        <div className="flex items-center gap-3 pr-8">
          <div className="w-12 h-12 rounded-2xl bg-[#F6C12C] border-2 border-black flex items-center justify-center text-black shadow-[2px_2px_0px_#000] shrink-0 text-2xl">
            🏆
          </div>
          <div>
            <span className="text-[10px] font-black uppercase tracking-wider bg-[#FEE2EE] text-[#DE3178] px-2 py-0.5 rounded-full border border-black inline-block mb-0.5">
              ГЕЙМІФІКАЦІЯ & ВИНАГОРОДИ
            </span>
            <h2 className="text-xl sm:text-2xl font-black text-black leading-tight">
              Ачівки та винагороди
            </h2>
          </div>
        </div>

        {/* Balance & Stats Banner */}
        <div className="bg-white rounded-2xl border-2 border-black p-4 shadow-[3px_3px_0px_#000] flex flex-wrap items-center justify-between gap-3">
          <div>
            <div className="text-[11px] font-bold text-slate-500">Ваш поточний баланс</div>
            <div className="text-2xl font-black text-black flex items-center gap-2 mt-0.5">
              <SwapCoin size="lg" />
              <span className="tabular-nums">{currentUser.swapyky_balance || 0}</span>
            </div>
            <div className="text-[10px] text-slate-600 font-bold mt-0.5 flex items-center gap-1">
              <span>1</span>
              <SwapCoin size="xs" />
              <span>= 1 ₴ знижки на нові іграшки</span>
            </div>
          </div>

          <button
            type="button"
            onClick={() => {
              onClose();
              setActiveScreen('partners');
            }}
            className="px-3.5 py-2 rounded-xl bg-[#DE3178] hover:bg-[#C92268] text-white text-xs font-black border-2 border-black shadow-[2px_2px_0px_#000] btn-keyboard inline-flex items-center gap-1.5"
          >
            <Gift className="w-3.5 h-3.5" />
            <span>Магазин партнерів</span>
            <ArrowRight className="w-3.5 h-3.5 stroke-[3]" />
          </button>
        </div>

        {/* Filter Pills */}
        <div className="flex items-center gap-1.5 overflow-x-auto pb-1 scrollbar-none">
          <button
            type="button"
            onClick={() => setFilter('all')}
            className={`px-3 py-1.5 rounded-xl text-xs font-black border-2 border-black transition-all ${
              filter === 'all'
                ? 'bg-black text-white shadow-[2px_2px_0px_#000]'
                : 'bg-white text-black hover:bg-slate-50'
            }`}
          >
            Всі ачівки ({achievements.length})
          </button>
          <button
            type="button"
            onClick={() => setFilter('claimable')}
            className={`px-3 py-1.5 rounded-xl text-xs font-black border-2 border-black transition-all flex items-center gap-1 ${
              filter === 'claimable'
                ? 'bg-[#DE3178] text-white shadow-[2px_2px_0px_#000]'
                : 'bg-white text-black hover:bg-slate-50'
            }`}
          >
            <span>Готові забрати</span>
            {claimableCount > 0 && (
              <span className="px-1.5 py-0.2 bg-[#F6C12C] text-black text-[10px] rounded-full border border-black font-extrabold">
                {claimableCount}
              </span>
            )}
          </button>
          <button
            type="button"
            onClick={() => setFilter('claimed')}
            className={`px-3 py-1.5 rounded-xl text-xs font-black border-2 border-black transition-all ${
              filter === 'claimed'
                ? 'bg-[#DCF3E5] text-emerald-950 shadow-[2px_2px_0px_#000]'
                : 'bg-white text-black hover:bg-slate-50'
            }`}
          >
            Виконані ({claimedCount})
          </button>
        </div>

        {/* Achievements List */}
        <div className="space-y-3">
          {filteredAchievements.map((ach) => {
            const isReadyToClaim = ach.is_unlocked && !ach.is_claimed;
            const progressPercent = Math.min(
              100,
              Math.round((ach.current_progress / ach.target_progress) * 100)
            );

            return (
              <div
                key={ach.id}
                className={`p-3.5 rounded-2xl border-2 border-black transition-all flex flex-col sm:flex-row sm:items-center justify-between gap-3 ${
                  ach.is_claimed
                    ? 'bg-white opacity-85'
                    : isReadyToClaim
                    ? 'bg-[#FFF8E7] shadow-[3px_3px_0px_#000] border-black scale-[1.01]'
                    : 'bg-white shadow-[2px_2px_0px_#000]'
                }`}
              >
                <div className="flex items-start gap-3 flex-1 min-w-0">
                  <div
                    className={`w-11 h-11 rounded-2xl border-2 border-black flex items-center justify-center text-xl shrink-0 ${
                      ach.is_claimed
                        ? 'bg-[#DCF3E5]'
                        : isReadyToClaim
                        ? 'bg-[#F6C12C] animate-bounce'
                        : 'bg-slate-100'
                    }`}
                  >
                    {ach.icon}
                  </div>

                  <div className="flex-1 min-w-0 space-y-1">
                    <div className="flex items-center gap-2">
                      <h4 className="text-xs sm:text-sm font-black text-black truncate">
                        {ach.title}
                      </h4>
                      <span className="text-[10px] font-black px-2 py-0.2 rounded-full bg-[#FEE2EE] border border-black text-[#DE3178] shrink-0 inline-flex items-center gap-1">
                        <span>+{ach.reward_swapyky}</span>
                        <SwapCoin size="xs" />
                      </span>
                    </div>
                    <p className="text-[11px] text-slate-600 font-medium leading-snug">
                      {ach.description}
                    </p>

                    {/* Progress Bar */}
                    <div className="pt-1 flex items-center gap-2">
                      <div className="flex-1 h-2 rounded-full bg-slate-100 border border-black overflow-hidden">
                        <div
                          className={`h-full transition-all duration-300 ${
                            ach.is_claimed
                              ? 'bg-emerald-500'
                              : isReadyToClaim
                              ? 'bg-[#DE3178]'
                              : 'bg-[#F6C12C]'
                          }`}
                          style={{ width: `${progressPercent}%` }}
                        />
                      </div>
                      <span className="text-[10px] font-black text-slate-600 tabular-nums shrink-0">
                        {ach.current_progress}/{ach.target_progress} {ach.unit || ''}
                      </span>
                    </div>
                  </div>
                </div>

                {/* Right Action / Status */}
                <div className="sm:self-center shrink-0">
                  {ach.is_claimed ? (
                    <span className="px-3 py-1.5 rounded-xl bg-[#DCF3E5] border border-black text-[11px] font-black text-emerald-950 inline-flex items-center gap-1 shadow-xs">
                      <Check className="w-3.5 h-3.5 stroke-[3]" />
                      <span>Отримано</span>
                    </span>
                  ) : isReadyToClaim ? (
                    <button
                      type="button"
                      onClick={() => claimAchievement(ach.id)}
                      className="w-full sm:w-auto px-4 py-2 rounded-xl bg-[#DE3178] hover:bg-[#C92268] text-white text-xs font-black border-2 border-black shadow-[2px_2px_0px_#000] btn-keyboard flex items-center justify-center gap-1.5 animate-pulse"
                    >
                      <Sparkles className="w-3.5 h-3.5 fill-[#F6C12C] text-[#F6C12C]" />
                      <span className="inline-flex items-center gap-1">
                        <span>Забрати +{ach.reward_swapyky}</span>
                        <SwapCoin size="xs" />
                      </span>
                    </button>
                  ) : (
                    <span className="px-3 py-1.5 rounded-xl bg-slate-100 border border-black/40 text-[10px] font-bold text-slate-500 inline-flex items-center gap-1">
                      <Lock className="w-3 h-3" />
                      <span>У процесі</span>
                    </span>
                  )}
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
};
