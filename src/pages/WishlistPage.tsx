import React, { useState } from 'react';
import { useApp } from '../context/AppContext';
import { Heart, Sparkles, Check, ArrowRight } from 'lucide-react';
import { ToyCategory, TargetAgeGroup } from '../types';
import { CATEGORY_LABELS, AGE_GROUP_LABELS } from '../data/mockData';

export const WishlistPage: React.FC = () => {
  const { wishlists, currentUser, updateWishlist, setActiveScreen, triggerMatchCelebration } = useApp();

  const userWishlist = wishlists.find((w) => w.user_id === currentUser.id) || {
    id: 'w-default',
    user_id: currentUser.id,
    desired_categories: ['Educational', 'Board Games'],
    desired_age_groups: ['3-5'],
    updated_at: new Date().toISOString(),
  };

  const [selectedCategories, setSelectedCategories] = useState<ToyCategory[]>(
    userWishlist.desired_categories
  );
  const [selectedAges, setSelectedAges] = useState<TargetAgeGroup[]>(
    userWishlist.desired_age_groups
  );

  const toggleCategory = (cat: ToyCategory) => {
    if (selectedCategories.includes(cat)) {
      setSelectedCategories(selectedCategories.filter((c) => c !== cat));
    } else {
      setSelectedCategories([...selectedCategories, cat]);
    }
  };

  const toggleAge = (age: TargetAgeGroup) => {
    if (selectedAges.includes(age)) {
      setSelectedAges(selectedAges.filter((a) => a !== age));
    } else {
      setSelectedAges([...selectedAges, age]);
    }
  };

  const handleSave = () => {
    updateWishlist(selectedCategories, selectedAges);
    triggerMatchCelebration();
    setActiveScreen('matches');
  };

  return (
    <div className="py-6 sm:py-10 max-w-2xl mx-auto space-y-6">
      {/* Header */}
      <div className="text-center space-y-2">
        <div className="inline-flex items-center gap-1.5 px-3.5 py-1 rounded-full bg-[#F6C12C] border-2 border-black text-black text-xs font-black shadow-[2px_2px_0px_#000]">
          <Heart className="w-3.5 h-3.5 fill-[#DE3178] text-[#DE3178]" />
          <span>ВІШЛІСТ • ЩО ВАША ДИТИНА ХОЧЕ ОТРИМАТИ</span>
        </div>
        <h1 className="text-3xl font-black text-black tracking-tight">
          Бажані іграшки для обміну
        </h1>
        <p className="text-xs text-slate-700 font-medium max-w-sm mx-auto">
          Коли ви додасте іграшку, алгоритм автоматично підбере сім'ю, яка пропонує обрані категорії.
        </p>
      </div>

      <div className="bg-white rounded-3xl border-2 border-black p-6 sm:p-8 space-y-6 shadow-[6px_6px_0px_#000]">
        {/* Desired Categories Multi-select */}
        <div>
          <label className="text-sm font-black text-black block mb-1">
            1. Бажані категорії іграшок
          </label>
          <p className="text-xs text-slate-600 mb-3">
            Оберіть категорії, які шукаєте для дитини
          </p>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
            {(Object.keys(CATEGORY_LABELS) as ToyCategory[]).map((cat) => {
              const isSelected = selectedCategories.includes(cat);
              return (
                <button
                  key={cat}
                  type="button"
                  onClick={() => toggleCategory(cat)}
                  className={`p-3.5 rounded-2xl border-2 border-black text-left flex items-center justify-between transition-all ${
                    isSelected
                      ? 'bg-[#FEE2EE] shadow-[3px_3px_0px_#000]'
                      : 'bg-white hover:bg-slate-50'
                  }`}
                >
                  <span className="text-xs font-black text-black">{CATEGORY_LABELS[cat]}</span>
                  {isSelected && (
                    <div className="w-5 h-5 rounded-full bg-[#DE3178] text-white flex items-center justify-center shrink-0 border border-black">
                      <Check className="w-3.5 h-3.5 stroke-[3]" />
                    </div>
                  )}
                </button>
              );
            })}
          </div>
        </div>

        {/* Target Age Multi-select */}
        <div>
          <label className="text-sm font-black text-black block mb-1">
            2. Вікові групи для пошуку
          </label>
          <p className="text-xs text-slate-600 mb-3">
            Вік дитини в профілі: {currentUser.child_age} р.
          </p>

          <div className="grid grid-cols-5 gap-2">
            {(Object.keys(AGE_GROUP_LABELS) as TargetAgeGroup[]).map((age) => {
              const isSelected = selectedAges.includes(age);
              return (
                <button
                  key={age}
                  type="button"
                  onClick={() => toggleAge(age)}
                  className={`py-3 text-xs font-black rounded-2xl border-2 border-black transition-all ${
                    isSelected
                      ? 'bg-[#F6C12C] text-black shadow-[3px_3px_0px_#000]'
                      : 'bg-white text-black hover:bg-slate-50'
                  }`}
                >
                  {age} р.
                </button>
              );
            })}
          </div>
        </div>

        {/* Callout */}
        <div className="p-4 bg-[#DCF0FA] border-2 border-black rounded-2xl text-xs font-bold text-black flex items-start gap-2.5 shadow-[2px_2px_0px_#000]">
          <Sparkles className="w-4 h-4 text-[#DE3178] shrink-0 mt-0.5" />
          <span>
            Як працює ToySwap: коли інший батько у вашому районі виставляє іграшку з вибраних категорій і хоче те, що ви віддаєте — стається взаємний Match!
          </span>
        </div>

        {/* Save Button */}
        <button
          type="button"
          onClick={handleSave}
          className="w-full py-4 rounded-xl bg-[#DE3178] hover:bg-[#C92268] text-white text-xs sm:text-sm font-black border-2 border-black shadow-[3px_3px_0px_#000] flex items-center justify-center gap-2 transition-all active:translate-x-0.5 active:translate-y-0.5"
        >
          <span>Зберегти та перевірити Match</span>
          <ArrowRight className="w-4 h-4 stroke-[3]" />
        </button>
      </div>
    </div>
  );
};
