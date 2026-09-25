import React, { useState } from 'react';
import { X, Heart, ShieldCheck, Truck, Sparkles, Check, Gift } from 'lucide-react';
import { Toy } from '../types';
import { useApp } from '../context/AppContext';
import { SwapCoin } from './SwapCoin';

interface CharityDonationModalProps {
  toy: Toy | null;
  onClose: () => void;
}

export const CharityDonationModal: React.FC<CharityDonationModalProps> = ({
  toy,
  onClose,
}) => {
  const { donateToyToCharity, setActiveScreen } = useApp();

  const [selectedFoundation, setSelectedFoundation] = useState<string>('БФ «Діти Героїв»');
  const [deliveryMethod, setDeliveryMethod] = useState<string>('nova_poshta');
  const [isSubmitting, setIsSubmitting] = useState<boolean>(false);

  if (!toy) return null;

  const daysListed = Math.max(
    120,
    Math.floor((Date.now() - new Date(toy.created_at).getTime()) / (1000 * 60 * 60 * 24))
  );

  const FOUNDATIONS = [
    {
      name: 'БФ «Діти Героїв»',
      desc: 'Допомога дітям загиблих українських військових',
      badge: 'Офіційний партнер',
    },
    {
      name: 'БФ «Голоси дітей»',
      desc: 'Психологічна підтримка та ігрові простори для дітей війни',
      badge: 'Перевірено',
    },
    {
      name: 'БФ «Таблеточки»',
      desc: 'Іграшки для дитячих лікарень та центрів реабілітації',
      badge: 'Дієве добро',
    },
  ];

  const handleConfirm = () => {
    setIsSubmitting(true);
    setTimeout(() => {
      donateToyToCharity(toy.id, selectedFoundation);
      setIsSubmitting(false);
      onClose();
    }, 400);
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-4 bg-black/65 backdrop-blur-xs animate-in fade-in duration-150">
      <div className="bg-[#FBF8F1] rounded-3xl border-2 border-black max-w-lg w-full max-h-[92vh] overflow-y-auto custom-scrollbar shadow-[8px_8px_0px_#000] relative p-5 sm:p-6 space-y-5 animate-in zoom-in-95 duration-150">
        {/* Close Button */}
        <button
          onClick={onClose}
          className="absolute top-4 right-4 z-10 w-9 h-9 rounded-full bg-white border-2 border-black flex items-center justify-center hover:bg-slate-100 text-black shadow-[2px_2px_0px_#000] btn-keyboard"
          aria-label="Закрити"
        >
          <X className="w-5 h-5 stroke-[2.5]" />
        </button>

        {/* Header with Heart Icon */}
        <div className="flex items-center gap-3 pr-8">
          <div className="w-12 h-12 rounded-2xl bg-[#FEE2EE] border-2 border-black flex items-center justify-center text-[#DE3178] shadow-[2px_2px_0px_#000] shrink-0">
            <Heart className="w-6 h-6 fill-[#DE3178] text-[#DE3178]" />
          </div>
          <div>
            <span className="text-[10px] font-black uppercase tracking-wider bg-[#F6C12C] text-black px-2 py-0.5 rounded-full border border-black inline-block mb-0.5">
              120+ ДНІВ НА ПОЛИЧЦІ • БЛАГОДІЙНІСТЬ
            </span>
            <h2 className="text-xl font-black text-black leading-tight">
              Передати іграшку діткам
            </h2>
          </div>
        </div>

        {/* Selected Toy Mini Card */}
        <div className="bg-white rounded-2xl border-2 border-black p-3.5 shadow-[2px_2px_0px_#000] flex items-center gap-3">
          <img
            src={toy.photos[0]}
            alt={toy.title}
            className="w-16 h-16 rounded-xl object-cover border-2 border-black shrink-0"
          />
          <div className="min-w-0 flex-1">
            <h3 className="text-xs font-black text-black line-clamp-1">{toy.title}</h3>
            <p className="text-[11px] text-slate-500 font-bold mt-0.5">
              На поличці: <span className="text-[#DE3178] font-black">{daysListed} днів</span> без обміну
            </p>
            <div className="mt-1 flex items-center gap-1.5">
              <span className="text-[10px] font-black px-2 py-0.5 rounded-md bg-[#DCF3E5] border border-black text-emerald-900 inline-flex items-center gap-1">
                <Gift className="w-3 h-3 text-emerald-700" />
                <span>Винагорода:</span>
                <span className="font-black">+100</span>
                <SwapCoin size="xs" />
              </span>
            </div>
          </div>
        </div>

        {/* Foundation Selection */}
        <div className="space-y-2">
          <label className="text-xs font-black text-black block">
            Оберіть благодійний фонд-партнер:
          </label>
          <div className="space-y-2">
            {FOUNDATIONS.map((f) => {
              const isSelected = selectedFoundation === f.name;
              return (
                <div
                  key={f.name}
                  onClick={() => setSelectedFoundation(f.name)}
                  className={`p-3 rounded-2xl border-2 border-black cursor-pointer transition-all text-left flex items-start gap-2.5 ${
                    isSelected
                      ? 'bg-[#FEE2EE] shadow-[3px_3px_0px_#000] translate-x-0.5'
                      : 'bg-white hover:bg-slate-50'
                  }`}
                >
                  <div
                    className={`mt-0.5 w-4 h-4 rounded-full border-2 border-black flex items-center justify-center shrink-0 ${
                      isSelected ? 'bg-[#DE3178]' : 'bg-white'
                    }`}
                  >
                    {isSelected && <Check className="w-2.5 h-2.5 text-white stroke-[3]" />}
                  </div>
                  <div className="flex-1 min-w-0">
                    <div className="flex items-center justify-between gap-1">
                      <span className="text-xs font-black text-black">{f.name}</span>
                      <span className="text-[9px] font-bold px-1.5 py-0.2 bg-[#F6C12C] text-black border border-black rounded-md">
                        {f.badge}
                      </span>
                    </div>
                    <p className="text-[11px] text-slate-600 font-medium leading-tight mt-0.5">
                      {f.desc}
                    </p>
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        {/* Delivery Method */}
        <div className="space-y-2">
          <label className="text-xs font-black text-black block">
            Спосіб передачі:
          </label>
          <div className="grid grid-cols-2 gap-2 text-xs">
            <button
              type="button"
              onClick={() => setDeliveryMethod('nova_poshta')}
              className={`p-2.5 rounded-xl border-2 border-black font-bold text-left transition-all ${
                deliveryMethod === 'nova_poshta'
                  ? 'bg-[#DCF3E5] shadow-[2px_2px_0px_#000]'
                  : 'bg-white hover:bg-slate-50'
              }`}
            >
              <Truck className="w-4 h-4 mb-1 text-emerald-800" />
              <div className="font-black text-black text-[11px]">Нова Пошта</div>
              <div className="text-[10px] text-slate-600">Безкоштовно (коштом фонду)</div>
            </button>

            <button
              type="button"
              onClick={() => setDeliveryMethod('dropoff')}
              className={`p-2.5 rounded-xl border-2 border-black font-bold text-left transition-all ${
                deliveryMethod === 'dropoff'
                  ? 'bg-[#DCF3E5] shadow-[2px_2px_0px_#000]'
                  : 'bg-white hover:bg-slate-50'
              }`}
            >
              <ShieldCheck className="w-4 h-4 mb-1 text-emerald-800" />
              <div className="font-black text-black text-[11px]">Пункт у місті</div>
              <div className="text-[10px] text-slate-600">Передати в хаб (Київ)</div>
            </button>
          </div>
        </div>

        {/* What You Get Box */}
        <div className="bg-[#FFF8E7] rounded-2xl border-2 border-black p-3.5 shadow-[2px_2px_0px_#000] space-y-1.5">
          <div className="flex items-center gap-1.5 text-xs font-black text-amber-900">
            <Sparkles className="w-4 h-4 text-amber-600 fill-amber-400" />
            <span>Що ви отримуєте:</span>
          </div>
          <ul className="text-xs text-slate-800 space-y-1 pl-1">
            <li className="flex items-center gap-1.5 font-bold">
              <span className="text-emerald-600">✓</span>
              <span className="inline-flex items-center gap-1">
                <strong>+100</strong>
                <SwapCoin size="xs" />
                на баланс для вибору нових іграшок у партнерів!
              </span>
            </li>
            <li className="flex items-center gap-1.5 font-bold">
              <span className="text-emerald-600">✓</span>
              <span>Розблокування ачівки <strong>«Добре серце» 🏆</strong></span>
            </li>
            <li className="flex items-center gap-1.5 font-bold">
              <span className="text-emerald-600">✓</span>
              <span>Щиру подяку та звіт про передачу іграшки дитині</span>
            </li>
          </ul>
        </div>

        {/* Action Buttons */}
        <div className="flex items-center gap-3 pt-2">
          <button
            type="button"
            onClick={onClose}
            className="w-1/3 py-3 rounded-2xl bg-white hover:bg-slate-100 border-2 border-black text-xs font-black text-black btn-keyboard"
          >
            Скасувати
          </button>
          <button
            type="button"
            onClick={handleConfirm}
            disabled={isSubmitting}
            className="flex-1 py-3 rounded-2xl bg-[#DE3178] hover:bg-[#C92268] text-white text-xs sm:text-sm font-black border-2 border-black shadow-[3px_3px_0px_#000] btn-keyboard flex items-center justify-center gap-2"
          >
            <Heart className="w-4 h-4 fill-white text-white" />
            <span className="inline-flex items-center gap-1.5">
              <span>Підтвердити (+100</span>
              <SwapCoin size="xs" />
              <span>)</span>
            </span>
          </button>
        </div>
      </div>
    </div>
  );
};
