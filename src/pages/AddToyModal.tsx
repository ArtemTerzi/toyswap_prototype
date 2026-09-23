import React, { useState } from 'react';
import { useApp } from '../context/AppContext';
import {
  Camera,
  CheckCircle2,
  AlertCircle,
  Sparkles,
  ArrowRight,
  ShieldCheck,
  Package,
  Check,
} from 'lucide-react';
import { ToyCategory, TargetAgeGroup, ToyCondition } from '../types';
import { CATEGORY_LABELS, CONDITION_LABELS } from '../data/mockData';
import carcassonneGame from '../assets/images/carcassonne_game_1790189255537.jpg';
import legoDuploZoo from '../assets/images/lego_duplo_zoo_1790189233414.jpg';
import woodenBusyboard from '../assets/images/wooden_busyboard_1790189245463.jpg';

export const AddToyModal: React.FC = () => {
  const { addToy, setActiveScreen } = useApp();

  const [step, setStep] = useState<number>(1);
  const [title, setTitle] = useState<string>(
    'Дерев’яна залізниця Hape з паровозиком'
  );
  const [category, setCategory] = useState<ToyCategory>('Vehicles & Transport');
  const [targetAge, setTargetAge] = useState<TargetAgeGroup>('3-5');
  const [condition, setCondition] = useState<ToyCondition>('like_new');
  const [defects, setDefects] = useState<string>(
    'Повний комплект рейок, екологічна деревина, без пошкоджень.'
  );
  const [isCleanConfirmed, setIsCleanConfirmed] = useState<boolean>(true);

  const SAMPLE_PHOTOS = [
    {
      url: legoDuploZoo,
      label: 'Конструктор',
    },
    {
      url: woodenBusyboard,
      label: 'Монтессорі',
    },
    {
      url: carcassonneGame,
      label: 'Настільна гра',
    },
  ];

  const [selectedPhoto, setSelectedPhoto] = useState<string>(
    SAMPLE_PHOTOS[0].url
  );

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!isCleanConfirmed) return;

    const result = addToy({
      title,
      category,
      target_age_group: targetAge,
      condition,
      defects_description: defects,
      photoUrl: selectedPhoto,
    });

    if (result.newMatch) {
      setActiveScreen('matches');
    } else {
      setActiveScreen('landing');
    }
  };

  return (
    <div className="py-6 sm:py-10 max-w-xl mx-auto space-y-6">
      {/* Wizard Header */}
      <div className="text-center space-y-2">
        <div className="inline-flex items-center gap-1.5 px-3.5 py-1 rounded-full bg-[#F6C12C] border-2 border-black text-black text-xs font-black shadow-[2px_2px_0px_#000]">
          КРОК {step} З 3 • ДОДАТИ ІГРАШКУ
        </div>
        <h1 className="text-3xl font-black text-black tracking-tight">
          Віддати іграшку за 0 грн
        </h1>
        <p className="text-xs text-slate-700 font-medium max-w-sm mx-auto">
          Опублікуйте те, з чого дитина виросла, щоб отримати потрібну іграшку
          взамін.
        </p>

        {/* Step Progress Bar */}
        <div className="flex items-center justify-center gap-2 pt-2">
          {[1, 2, 3].map(s => (
            <div
              key={s}
              className={`h-2.5 rounded-full border-2 border-black transition-all ${
                step >= s ? 'w-12 bg-[#DE3178]' : 'w-6 bg-white'
              }`}
            />
          ))}
        </div>
      </div>

      {/* Main Container */}
      <div className="bg-white rounded-3xl border-2 border-black p-6 sm:p-7 shadow-[6px_6px_0px_#000]">
        {step === 1 && (
          <div className="space-y-4">
            <h2 className="text-base font-black text-black flex items-center gap-2">
              <Camera className="w-5 h-5 text-[#DE3178] stroke-[2.5]" />
              <span>1. Оберіть фотографію іграшки</span>
            </h2>

            {/* Selected Main Photo Preview */}
            <div className="aspect-[4/3] rounded-2xl border-2 border-black bg-slate-100 overflow-hidden relative shadow-[3px_3px_0px_#000]">
              <img
                src={selectedPhoto}
                alt="Попередній перегляд"
                className="w-full h-full object-cover"
              />
            </div>

            <div>
              <span className="text-xs font-black text-black block mb-2">
                Або оберіть зразок для перевірки:
              </span>
              <div className="grid grid-cols-3 gap-2.5">
                {SAMPLE_PHOTOS.map((p, idx) => (
                  <button
                    key={idx}
                    type="button"
                    onClick={() => setSelectedPhoto(p.url)}
                    className={`p-2 rounded-2xl border-2 border-black text-left transition-all ${
                      selectedPhoto === p.url
                        ? 'bg-[#FEE2EE] shadow-[3px_3px_0px_#000]'
                        : 'bg-white hover:bg-slate-50'
                    }`}
                  >
                    <img
                      src={p.url}
                      alt={p.label}
                      className="w-full h-14 object-cover rounded-xl border border-black mb-1.5"
                    />
                    <span className="text-[11px] font-black text-black block truncate">
                      {p.label}
                    </span>
                  </button>
                ))}
              </div>
            </div>

            <button
              type="button"
              onClick={() => setStep(2)}
              className="w-full py-3.5 rounded-xl bg-[#DE3178] hover:bg-[#C92268] text-white text-xs font-black border-2 border-black shadow-[3px_3px_0px_#000] flex items-center justify-center gap-2 transition-all"
            >
              <span>Далі: Назва та вік</span>
              <ArrowRight className="w-4 h-4 stroke-[3]" />
            </button>
          </div>
        )}

        {step === 2 && (
          <div className="space-y-4">
            <h2 className="text-base font-black text-black flex items-center gap-2">
              <Package className="w-5 h-5 text-[#DE3178] stroke-[2.5]" />
              <span>2. Назва, категорія та вік</span>
            </h2>

            <div>
              <label className="text-xs font-black text-black block mb-1">
                Назва іграшки
              </label>
              <input
                type="text"
                value={title}
                onChange={e => setTitle(e.target.value)}
                placeholder="напр. Конструктор LEGO або Дерев’яний сортер"
                className="w-full px-4 py-2.5 rounded-xl border-2 border-black text-xs font-bold text-black focus:outline-none bg-white shadow-[2px_2px_0px_#000]"
                required
              />
            </div>

            <div>
              <label className="text-xs font-black text-black block mb-1">
                Категорія
              </label>
              <select
                value={category}
                onChange={e => setCategory(e.target.value as ToyCategory)}
                className="w-full px-4 py-2.5 rounded-xl border-2 border-black text-xs font-bold text-black focus:outline-none bg-white shadow-[2px_2px_0px_#000]"
              >
                {Object.entries(CATEGORY_LABELS).map(([key, label]) => (
                  <option key={key} value={key}>
                    {label}
                  </option>
                ))}
              </select>
            </div>

            <div>
              <label className="text-xs font-black text-black block mb-1.5">
                Цільовий вік дитини
              </label>
              <div className="grid grid-cols-5 gap-1.5">
                {(['0-1', '1-3', '3-5', '6-8', '9-12'] as TargetAgeGroup[]).map(
                  age => (
                    <button
                      key={age}
                      type="button"
                      onClick={() => setTargetAge(age)}
                      className={`py-2 text-xs font-black rounded-xl border-2 border-black transition-all ${
                        targetAge === age
                          ? 'bg-[#F6C12C] text-black shadow-[2px_2px_0px_#000]'
                          : 'bg-white text-black hover:bg-slate-50'
                      }`}
                    >
                      {age} р.
                    </button>
                  )
                )}
              </div>
            </div>

            <div className="flex gap-3 pt-2">
              <button
                type="button"
                onClick={() => setStep(1)}
                className="py-3 px-5 rounded-xl border-2 border-black text-xs font-black text-black bg-white hover:bg-slate-50 shadow-[2px_2px_0px_#000]"
              >
                Назад
              </button>
              <button
                type="button"
                onClick={() => setStep(3)}
                className="flex-1 py-3 rounded-xl bg-[#DE3178] hover:bg-[#C92268] text-white text-xs font-black border-2 border-black shadow-[3px_3px_0px_#000] flex items-center justify-center gap-2"
              >
                <span>Далі: Стан і публікація</span>
                <ArrowRight className="w-4 h-4 stroke-[3]" />
              </button>
            </div>
          </div>
        )}

        {step === 3 && (
          <form onSubmit={handleSubmit} className="space-y-4">
            <h2 className="text-base font-black text-black flex items-center gap-2">
              <Sparkles className="w-5 h-5 text-[#DE3178] stroke-[2.5]" />
              <span>3. Стан та безпека</span>
            </h2>

            {/* Condition Radio Options */}
            <div className="space-y-2">
              <label className="text-xs font-black text-black block">
                Стан іграшки
              </label>
              {(Object.keys(CONDITION_LABELS) as ToyCondition[]).map(
                condKey => {
                  const info = CONDITION_LABELS[condKey];
                  const isSelected = condition === condKey;
                  return (
                    <label
                      key={condKey}
                      className={`flex items-start gap-3 p-3 rounded-2xl border-2 border-black cursor-pointer transition-all ${
                        isSelected
                          ? 'bg-[#FEE2EE] shadow-[3px_3px_0px_#000]'
                          : 'bg-white hover:bg-slate-50'
                      }`}
                    >
                      <input
                        type="radio"
                        name="condition"
                        checked={isSelected}
                        onChange={() => setCondition(condKey)}
                        className="mt-0.5 text-[#DE3178] focus:ring-0"
                      />
                      <div>
                        <div className="text-xs font-black text-black">
                          {info.label}
                        </div>
                        <div className="text-[11px] font-medium text-slate-600">
                          {info.desc}
                        </div>
                      </div>
                    </label>
                  );
                }
              )}
            </div>

            <div>
              <label className="text-xs font-black text-black block mb-1">
                Опис стану / комплектності
              </label>
              <textarea
                value={defects}
                onChange={e => setDefects(e.target.value)}
                rows={2}
                className="w-full px-4 py-2 rounded-xl border-2 border-black text-xs font-bold text-black focus:outline-none bg-white shadow-[2px_2px_0px_#000]"
                placeholder="Опишіть особливості..."
              />
            </div>

            {/* Safety Confirmation Checkbox */}
            <label className="flex items-start gap-2.5 p-3.5 rounded-2xl bg-[#DCF3E5] border-2 border-black cursor-pointer shadow-[2px_2px_0px_#000]">
              <input
                type="checkbox"
                checked={isCleanConfirmed}
                onChange={e => setIsCleanConfirmed(e.target.checked)}
                className="mt-0.5 rounded text-emerald-800 focus:ring-0"
                required
              />
              <span className="text-xs text-black font-bold leading-snug">
                Підтверджую, що іграшка чиста та безпечна: продезінфікована, не
                має небезпечних елементів.
              </span>
            </label>

            <div className="flex gap-3 pt-2">
              <button
                type="button"
                onClick={() => setStep(2)}
                className="py-3 px-5 rounded-xl border-2 border-black text-xs font-black text-black bg-white hover:bg-slate-50 shadow-[2px_2px_0px_#000]"
              >
                Назад
              </button>
              <button
                type="submit"
                disabled={!isCleanConfirmed}
                className="flex-1 py-3 rounded-xl bg-[#DE3178] hover:bg-[#C92268] disabled:opacity-50 text-white text-xs font-black border-2 border-black shadow-[3px_3px_0px_#000] flex items-center justify-center gap-2"
              >
                <Check className="w-4 h-4 stroke-[3]" />
                <span>Опублікувати іграшку</span>
              </button>
            </div>
          </form>
        )}
      </div>
    </div>
  );
};
