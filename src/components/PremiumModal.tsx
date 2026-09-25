import React, { useState } from 'react';
import { useApp } from '../context/AppContext';
import {
  Crown,
  X,
  Sparkles,
  MapPin,
  Star,
  Check,
  ShieldCheck,
  Zap,
  ArrowRight,
  Shield,
  CreditCard,
} from 'lucide-react';

interface PremiumModalProps {
  isOpen: boolean;
  onClose: () => void;
  triggerFilterName?: string;
}

export const PremiumModal: React.FC<PremiumModalProps> = ({
  isOpen,
  onClose,
  triggerFilterName,
}) => {
  const {
    currentUser,
    togglePremium,
    activatePremiumPlan,
    triggerMatchCelebration,
    showToast,
  } = useApp();

  const [selectedPlan, setSelectedPlan] = useState<'monthly' | 'yearly'>('yearly');

  if (!isOpen) return null;

  const isPremium = !!currentUser.is_premium;
  const currentPlan = currentUser.premium_plan || 'yearly';

  const handleSubscribe = () => {
    activatePremiumPlan(selectedPlan);
    onClose();
  };

  const handleFreeTestActivate = () => {
    if (!isPremium) {
      togglePremium(selectedPlan);
      triggerMatchCelebration();
      showToast('👑 Безкоштовний тестовий період ToySwap Premium активовано!');
    }
    onClose();
  };

  const handleDeactivate = () => {
    togglePremium();
    showToast('Статус Premium вимкнено для тестування.');
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-xs animate-in fade-in duration-200">
      <div
        className="bg-[#FBF8F1] rounded-3xl border-2 border-black max-w-lg w-full p-6 sm:p-7 space-y-5 shadow-[8px_8px_0px_#000] relative animate-in zoom-in-95 duration-200 overflow-hidden"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Top Decorative Banner */}
        <div className="absolute -top-10 -right-10 w-32 h-32 bg-[#F6C12C]/30 rounded-full blur-2xl pointer-events-none" />

        {/* Close Button */}
        <button
          onClick={onClose}
          type="button"
          className="absolute top-4 right-4 p-2 rounded-xl bg-white border-2 border-black text-black hover:bg-slate-100 shadow-[2px_2px_0px_#000] active:translate-x-0.5 active:translate-y-0.5 transition-all cursor-pointer"
        >
          <X className="w-4 h-4 stroke-[2.5]" />
        </button>

        {/* Header with Crown */}
        <div className="flex items-center gap-3">
          <div className="w-13 h-13 rounded-2xl bg-gradient-to-br from-[#F6C12C] to-[#EAB308] border-2 border-black flex items-center justify-center text-black shadow-[3px_3px_0px_#000] shrink-0">
            <Crown className="w-7 h-7 fill-amber-300 stroke-[2.2]" />
          </div>
          <div>
            <div className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full bg-[#F6C12C] border border-black text-[10px] font-black uppercase tracking-wider text-black mb-1 shadow-xs">
              <Sparkles className="w-3 h-3 text-[#DE3178]" />
              <span>Ексклюзивний доступ</span>
            </div>
            <h2 className="text-xl sm:text-2xl font-black text-black tracking-tight leading-tight">
              ToySwap Premium
            </h2>
          </div>
        </div>

        {/* Notice for the clicked filter */}
        {triggerFilterName && (
          <div className="p-3 rounded-2xl bg-[#FFF8E7] border-2 border-black text-xs font-bold text-amber-950 flex items-center gap-2 shadow-[2px_2px_0px_#000]">
            <Crown className="w-4 h-4 text-amber-600 shrink-0" />
            <span>
              Фільтр <span className="underline decoration-amber-500 font-black">«{triggerFilterName}»</span> доступний лише для акаунтів з Premium.
            </span>
          </div>
        )}

        <p className="text-xs sm:text-sm text-slate-700 font-medium leading-relaxed">
          Преміум-підписка відкриває <span className="font-bold text-black">фільтри підвищеної точності</span> — знайдіть ідеальну пару для обміну у вашому дворі або будинку:
        </p>

        {/* Benefits list */}
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-2 text-left">
          <div className="p-2.5 rounded-2xl bg-white border-2 border-black shadow-[2px_2px_0px_#000]">
            <div className="w-7 h-7 rounded-xl bg-[#DCF0FA] border border-black flex items-center justify-center mb-1">
              <MapPin className="w-3.5 h-3.5 text-sky-800" />
            </div>
            <div className="text-[11px] font-black text-black leading-snug">До 2 км (пішки)</div>
            <p className="text-[10px] text-slate-600 font-medium mt-0.5">
              Обмін на сусідньому майданчику.
            </p>
          </div>

          <div className="p-2.5 rounded-2xl bg-white border-2 border-black shadow-[2px_2px_0px_#000]">
            <div className="w-7 h-7 rounded-xl bg-[#DCF3E5] border border-black flex items-center justify-center mb-1">
              <Star className="w-3.5 h-3.5 fill-amber-400 text-amber-600" />
            </div>
            <div className="text-[11px] font-black text-black leading-snug">5.0 ⭐ батьки</div>
            <p className="text-[10px] text-slate-600 font-medium mt-0.5">
              Сім'ї з бездоганними відгуками.
            </p>
          </div>

          <div className="p-2.5 rounded-2xl bg-white border-2 border-black shadow-[2px_2px_0px_#000]">
            <div className="w-7 h-7 rounded-xl bg-[#FEE2EE] border border-black flex items-center justify-center mb-1">
              <ShieldCheck className="w-3.5 h-3.5 text-[#DE3178]" />
            </div>
            <div className="text-[11px] font-black text-black leading-snug">Стан «Як новий»</div>
            <p className="text-[10px] text-slate-600 font-medium mt-0.5">
              Повна комплектація з коробкою.
            </p>
          </div>
        </div>

        {/* PRICING PLANS SELECTOR */}
        <div className="space-y-2 pt-1">
          <label className="text-xs font-black uppercase tracking-wider text-black block">
            Оберіть тарифний план:
          </label>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            {/* Monthly Plan: 2$ / місяць */}
            <div
              onClick={() => setSelectedPlan('monthly')}
              className={`p-3.5 rounded-2xl border-2 cursor-pointer transition-all relative flex flex-col justify-between select-none ${
                selectedPlan === 'monthly'
                  ? 'bg-white border-black shadow-[3px_3px_0px_#000] ring-2 ring-black'
                  : 'bg-white/70 hover:bg-white border-black/30'
              }`}
            >
              <div>
                <div className="flex items-center justify-between mb-1.5">
                  <span className="text-xs font-black text-black">1 місяць</span>
                  <div
                    className={`w-4 h-4 rounded-full border-2 border-black flex items-center justify-center ${
                      selectedPlan === 'monthly' ? 'bg-[#DE3178]' : 'bg-white'
                    }`}
                  >
                    {selectedPlan === 'monthly' && <div className="w-1.5 h-1.5 rounded-full bg-white" />}
                  </div>
                </div>

                <div className="flex items-baseline gap-1">
                  <span className="text-2xl font-black text-black">2$</span>
                  <span className="text-xs font-bold text-slate-500">/ місяць</span>
                </div>
              </div>

              <div className="text-[10px] text-slate-600 font-medium mt-2 pt-2 border-t border-black/10">
                Гнучка помісячна підписка, скасування у будь-який момент
              </div>
            </div>

            {/* Yearly Plan: 24$ (закреслено) -> 20$ / рік */}
            <div
              onClick={() => setSelectedPlan('yearly')}
              className={`p-3.5 rounded-2xl border-2 cursor-pointer transition-all relative flex flex-col justify-between select-none ${
                selectedPlan === 'yearly'
                  ? 'bg-[#FFF8E7] border-black shadow-[4px_4px_0px_#000] ring-2 ring-black'
                  : 'bg-white/70 hover:bg-[#FFFDF7] border-black/30'
              }`}
            >
              {/* Highlight Discount Badge */}
              <div className="absolute -top-2.5 right-3 bg-[#DE3178] text-white text-[9px] font-black uppercase tracking-wider px-2 py-0.5 rounded-full border border-black shadow-xs flex items-center gap-1">
                <span>Вигідно: економія 4$</span>
              </div>

              <div>
                <div className="flex items-center justify-between mb-1.5">
                  <span className="text-xs font-black text-black flex items-center gap-1">
                    <span>1 рік</span>
                    <span className="text-[10px] font-black text-amber-700 bg-amber-100 px-1.5 py-0.2 rounded border border-amber-300">
                      -17%
                    </span>
                  </span>
                  <div
                    className={`w-4 h-4 rounded-full border-2 border-black flex items-center justify-center ${
                      selectedPlan === 'yearly' ? 'bg-[#DE3178]' : 'bg-white'
                    }`}
                  >
                    {selectedPlan === 'yearly' && <div className="w-1.5 h-1.5 rounded-full bg-white" />}
                  </div>
                </div>

                <div className="flex items-baseline gap-1.5">
                  <span className="text-base line-through text-slate-400 font-bold">24$</span>
                  <span className="text-2xl font-black text-black">20$</span>
                  <span className="text-xs font-bold text-slate-600">/ рік</span>
                </div>
              </div>

              <div className="text-[10px] text-amber-950 font-bold mt-2 pt-2 border-t border-black/10 flex items-center justify-between">
                <span>Всього ~1.66$ / міс</span>
                <span className="text-emerald-700 font-black">Економія 4$</span>
              </div>
            </div>
          </div>
        </div>

        {/* Action Buttons */}
        <div className="pt-2 border-t-2 border-black/10 space-y-2.5">
          {!isPremium ? (
            <div className="space-y-2">
              <button
                type="button"
                onClick={handleSubscribe}
                className="w-full py-3.5 px-4 rounded-2xl bg-[#DE3178] hover:bg-[#C92268] text-white font-black text-sm border-2 border-black shadow-[4px_4px_0px_#000] hover:shadow-[6px_6px_0px_#000] active:translate-x-0.5 active:translate-y-0.5 transition-all flex items-center justify-center gap-2 cursor-pointer"
              >
                <Crown className="w-4 h-4" />
                <span>
                  Оформити підписку за {selectedPlan === 'yearly' ? '20$ / рік (замість 24$)' : '2$ / місяць'}
                </span>
              </button>

              <button
                type="button"
                onClick={handleFreeTestActivate}
                className="w-full py-2.5 px-4 rounded-2xl bg-white hover:bg-slate-50 text-slate-700 font-bold text-xs border border-black/40 hover:border-black active:translate-x-0.5 active:translate-y-0.5 transition-all flex items-center justify-center gap-1.5 cursor-pointer"
              >
                <span>Спробувати 7 днів безкоштовно (тест)</span>
              </button>
            </div>
          ) : (
            <div className="space-y-2.5">
              <div className="p-3.5 rounded-2xl bg-[#DCF3E5] border-2 border-black text-xs font-black text-emerald-950 flex flex-col sm:flex-row sm:items-center justify-between gap-2 shadow-[2px_2px_0px_#000]">
                <div className="flex items-center gap-2">
                  <Check className="w-4 h-4 stroke-[3] text-emerald-700 shrink-0" />
                  <span>ToySwap Premium активний у вашому акаунті!</span>
                </div>
                <span className="text-[11px] font-bold text-emerald-800 bg-white px-2 py-0.5 rounded-md border border-emerald-300">
                  Тариф: {currentPlan === 'yearly' ? '20$ / рік' : '2$ / місяць'}
                </span>
              </div>
              <div className="flex gap-2">
                <button
                  type="button"
                  onClick={onClose}
                  className="flex-1 py-3 px-4 rounded-2xl bg-[#DE3178] hover:bg-[#C92268] text-white font-black text-xs border-2 border-black shadow-[3px_3px_0px_#000] cursor-pointer"
                >
                  Продовжити користування
                </button>
                <button
                  type="button"
                  onClick={handleDeactivate}
                  className="py-3 px-3 rounded-2xl bg-slate-100 hover:bg-slate-200 text-slate-700 font-bold text-xs border border-black cursor-pointer"
                  title="Тестове вимкнення для перевірки поведінки замків"
                >
                  Вимкнути тест
                </button>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};
