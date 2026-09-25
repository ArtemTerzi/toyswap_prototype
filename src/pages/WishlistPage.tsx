import React, { useState } from 'react';
import { useApp } from '../context/AppContext';
import {
  Heart,
  Sparkles,
  Check,
  ArrowRight,
  Crown,
  Lock,
  MapPin,
  Star,
  ShieldCheck,
  Leaf,
  AlertCircle,
} from 'lucide-react';
import { ToyCategory, TargetAgeGroup, ToyCondition } from '../types';
import { CATEGORY_LABELS, AGE_GROUP_LABELS } from '../data/mockData';

export const WishlistPage: React.FC = () => {
  const {
    wishlists,
    currentUser,
    updateWishlist,
    setActiveScreen,
    triggerMatchCelebration,
    openPremiumPrompt,
  } = useApp();

  const userWishlist = wishlists.find((w) => w.user_id === currentUser.id) || {
    id: 'w-default',
    user_id: currentUser.id,
    desired_categories: ['Educational', 'Board Games'],
    desired_age_groups: ['3-5'],
    max_distance_km: null,
    min_condition: null,
    min_parent_rating: null,
    only_verified_parents: false,
    eco_materials_only: false,
    no_small_parts: false,
    updated_at: new Date().toISOString(),
  };

  const isPremium = !!currentUser.is_premium;

  const [selectedCategories, setSelectedCategories] = useState<ToyCategory[]>(
    userWishlist.desired_categories
  );
  const [selectedAges, setSelectedAges] = useState<TargetAgeGroup[]>(
    userWishlist.desired_age_groups
  );

  // Precision matching filters (ToySwap Premium)
  const [maxDistanceKm, setMaxDistanceKm] = useState<number | null>(
    userWishlist.max_distance_km ?? null
  );
  const [minCondition, setMinCondition] = useState<ToyCondition | null>(
    userWishlist.min_condition ?? null
  );
  const [onlyVerifiedParents, setOnlyVerifiedParents] = useState<boolean>(
    !!userWishlist.only_verified_parents
  );
  const [ecoMaterialsOnly, setEcoMaterialsOnly] = useState<boolean>(
    !!userWishlist.eco_materials_only
  );
  const [noSmallParts, setNoSmallParts] = useState<boolean>(
    !!userWishlist.no_small_parts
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

  const handlePremiumFilterClick = (filterName: string, action: () => void) => {
    if (!isPremium) {
      openPremiumPrompt(filterName);
      return;
    }
    action();
  };

  const handleSave = () => {
    updateWishlist(selectedCategories, selectedAges, {
      max_distance_km: isPremium ? maxDistanceKm : null,
      min_condition: isPremium ? minCondition : null,
      only_verified_parents: isPremium ? onlyVerifiedParents : false,
      eco_materials_only: isPremium ? ecoMaterialsOnly : false,
      no_small_parts: isPremium ? noSmallParts : false,
    });
    triggerMatchCelebration();
    setActiveScreen('matches');
  };

  return (
    <div className="py-6 sm:py-10 max-w-2xl mx-auto space-y-6">
      {/* Header */}
      <div className="text-center space-y-2">
        <div className="inline-flex items-center gap-1.5 px-3.5 py-1 rounded-full bg-[#F6C12C] border-2 border-black text-black text-xs font-black shadow-[2px_2px_0px_#000] animate-bounce-subtle">
          <Heart className="w-3.5 h-3.5 fill-[#DE3178] text-[#DE3178]" />
          <span>ХОТІЛКИ • ЩО ВАША ДИТИНА МРІЄ ОТРИМАТИ</span>
        </div>
        <h1 className="text-3xl sm:text-4xl font-black text-black tracking-tight">
          Хотілки
        </h1>
        <p className="text-xs text-slate-700 font-medium max-w-sm mx-auto">
          Оберіть категорії та критерії якості. Алгоритм підбере сім'ю, яка пропонує саме ці іграшки.
        </p>
      </div>

      <div className="bg-white rounded-3xl border-2 border-black p-6 sm:p-8 space-y-7 shadow-[6px_6px_0px_#000]">
        {/* 1. Desired Categories Multi-select */}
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

        {/* 2. Target Age Multi-select */}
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

        {/* 3. PRECISION MATCHING FILTERS (PREMIUM ONLY) */}
        <div className="pt-4 border-t-2 border-black/10 space-y-4">
          <div className="p-4 sm:p-5 rounded-3xl bg-gradient-to-br from-[#FFFDF2] to-[#FFF6D4] border-2 border-black shadow-[4px_4px_0px_#000] space-y-4">
            {/* Section Header with Crown */}
            <div className="flex flex-wrap items-center justify-between gap-2">
              <div className="flex items-center gap-2.5">
                <div className="w-8 h-8 rounded-xl bg-[#F6C12C] border-2 border-black flex items-center justify-center text-black shadow-[1px_1px_0px_#000]">
                  <Crown className="w-4 h-4 fill-amber-300" />
                </div>
                <div>
                  <h3 className="text-sm font-black text-black flex items-center gap-1.5">
                    <span>3. Фільтри підвищеної точності</span>
                    <span className="px-2 py-0.5 rounded-full bg-gradient-to-r from-amber-400 to-yellow-300 border border-black text-[9px] font-black text-black uppercase tracking-wider shadow-xs flex items-center gap-0.5">
                      <Crown className="w-2.5 h-2.5" />
                      <span>Тільки Premium</span>
                    </span>
                  </h3>
                  <p className="text-[11px] text-slate-600 font-medium">
                    Допомагають знайти ідеальну пару для обміну у вашому дворі
                  </p>
                </div>
              </div>

              {!isPremium && (
                <button
                  type="button"
                  onClick={() => openPremiumPrompt('Розширені фільтри точності')}
                  className="px-3 py-1 rounded-xl bg-[#DE3178] hover:bg-[#C92268] text-white text-[11px] font-black border border-black shadow-[2px_2px_0px_#000] flex items-center gap-1 active:translate-x-0.5 active:translate-y-0.5 transition-all cursor-pointer"
                >
                  <Crown className="w-3 h-3" />
                  <span>Розблокувати</span>
                </button>
              )}
            </div>

            {/* Precision Filter 1: Exchange Distance Radius */}
            <div className="space-y-2">
              <div className="flex items-center justify-between">
                <span className="text-xs font-black text-black flex items-center gap-1.5">
                  <MapPin className="w-3.5 h-3.5 text-sky-700" />
                  <span>Радіус пошуку сім'ї:</span>
                </span>
                {!isPremium && (
                  <span className="text-[10px] font-black text-amber-800 bg-amber-100 px-2 py-0.5 rounded-full border border-amber-300 flex items-center gap-1">
                    <Lock className="w-2.5 h-2.5" />
                    <span>Premium</span>
                  </span>
                )}
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-3 gap-2">
                <button
                  type="button"
                  onClick={() => setMaxDistanceKm(null)}
                  className={`p-2.5 rounded-2xl border-2 border-black text-xs font-bold text-left transition-all ${
                    maxDistanceKm === null
                      ? 'bg-white shadow-[2px_2px_0px_#000] font-black'
                      : 'bg-white/60 hover:bg-white text-slate-600'
                  }`}
                >
                  <div className="text-[11px] font-black text-black">Будь-яка відстань</div>
                  <div className="text-[10px] text-slate-500">Базовий підбір по місту</div>
                </button>

                <button
                  type="button"
                  onClick={() => handlePremiumFilterClick('Радіус до 2 км (мій район)', () => setMaxDistanceKm(2))}
                  className={`p-2.5 rounded-2xl border-2 text-xs text-left transition-all relative ${
                    !isPremium
                      ? 'border-dashed border-black/40 bg-white/40 cursor-pointer opacity-85'
                      : maxDistanceKm === 2
                      ? 'bg-[#DCF3E5] border-black shadow-[3px_3px_0px_#000] font-black'
                      : 'bg-white border-black hover:bg-slate-50 font-bold'
                  }`}
                >
                  {!isPremium && (
                    <div className="absolute top-2 right-2 text-amber-700">
                      <Lock className="w-3 h-3" />
                    </div>
                  )}
                  <div className="text-[11px] font-black text-black flex items-center gap-1">
                    <span>👑 До 2 км</span>
                  </div>
                  <div className="text-[10px] text-slate-600 font-medium">Піша хода / мій мікрорайон</div>
                </button>

                <button
                  type="button"
                  onClick={() => handlePremiumFilterClick('Радіус до 5 км', () => setMaxDistanceKm(5))}
                  className={`p-2.5 rounded-2xl border-2 text-xs text-left transition-all relative ${
                    !isPremium
                      ? 'border-dashed border-black/40 bg-white/40 cursor-pointer opacity-85'
                      : maxDistanceKm === 5
                      ? 'bg-[#DCF3E5] border-black shadow-[3px_3px_0px_#000] font-black'
                      : 'bg-white border-black hover:bg-slate-50 font-bold'
                  }`}
                >
                  {!isPremium && (
                    <div className="absolute top-2 right-2 text-amber-700">
                      <Lock className="w-3 h-3" />
                    </div>
                  )}
                  <div className="text-[11px] font-black text-black flex items-center gap-1">
                    <span>👑 До 5 км</span>
                  </div>
                  <div className="text-[10px] text-slate-600 font-medium">Сусідні райони</div>
                </button>
              </div>
            </div>

            {/* Precision Filter 2: Min Condition */}
            <div className="space-y-2 pt-2 border-t border-black/10">
              <div className="flex items-center justify-between">
                <span className="text-xs font-black text-black flex items-center gap-1.5">
                  <ShieldCheck className="w-3.5 h-3.5 text-emerald-700" />
                  <span>Вимоги до стану іграшки партнера:</span>
                </span>
                {!isPremium && (
                  <span className="text-[10px] font-black text-amber-800 bg-amber-100 px-2 py-0.5 rounded-full border border-amber-300 flex items-center gap-1">
                    <Lock className="w-2.5 h-2.5" />
                    <span>Premium</span>
                  </span>
                )}
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                <button
                  type="button"
                  onClick={() => setMinCondition(null)}
                  className={`p-2.5 rounded-2xl border-2 border-black text-xs text-left transition-all ${
                    minCondition === null
                      ? 'bg-white shadow-[2px_2px_0px_#000] font-black'
                      : 'bg-white/60 hover:bg-white text-slate-600 font-bold'
                  }`}
                >
                  <div className="text-[11px] font-black text-black">Будь-який охайний стан</div>
                  <div className="text-[10px] text-slate-500">Гарний або як новий</div>
                </button>

                <button
                  type="button"
                  onClick={() => handlePremiumFilterClick('Тільки стан «Як новий»', () => setMinCondition('like_new'))}
                  className={`p-2.5 rounded-2xl border-2 text-xs text-left transition-all relative ${
                    !isPremium
                      ? 'border-dashed border-black/40 bg-white/40 cursor-pointer opacity-85'
                      : minCondition === 'like_new'
                      ? 'bg-[#DCF3E5] border-black shadow-[3px_3px_0px_#000] font-black'
                      : 'bg-white border-black hover:bg-slate-50 font-bold'
                  }`}
                >
                  {!isPremium && (
                    <div className="absolute top-2 right-2 text-amber-700">
                      <Lock className="w-3 h-3" />
                    </div>
                  )}
                  <div className="text-[11px] font-black text-black flex items-center gap-1">
                    <span>👑 Тільки «Як новий»</span>
                  </div>
                  <div className="text-[10px] text-slate-600 font-medium">Рідна упаковка, ідеальний стан</div>
                </button>
              </div>
            </div>

            {/* Precision Filter 3 & 4: Reliability & Safety Toggles */}
            <div className="space-y-2 pt-2 border-t border-black/10">
              <span className="text-xs font-black text-black block">
                Додаткові критерії безпеки та довіри:
              </span>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                {/* 5.0 Star Parents */}
                <button
                  type="button"
                  onClick={() =>
                    handlePremiumFilterClick('Тільки батьки з рейтингом 5.0 ⭐', () =>
                      setOnlyVerifiedParents(!onlyVerifiedParents)
                    )
                  }
                  className={`p-3 rounded-2xl border-2 text-left flex items-center justify-between transition-all relative ${
                    !isPremium
                      ? 'border-dashed border-black/40 bg-white/40 cursor-pointer opacity-85'
                      : onlyVerifiedParents
                      ? 'bg-[#DCF3E5] border-black shadow-[2px_2px_0px_#000]'
                      : 'bg-white border-black hover:bg-slate-50'
                  }`}
                >
                  <div className="pr-4">
                    <div className="text-[11px] font-black text-black flex items-center gap-1">
                      <Star className="w-3 h-3 fill-amber-400 text-amber-500" />
                      <span>👑 Тільки батьки 5.0 ⭐</span>
                    </div>
                    <div className="text-[10px] text-slate-500">Від 3 успішних угод</div>
                  </div>
                  {!isPremium ? (
                    <Lock className="w-3.5 h-3.5 text-amber-700 shrink-0" />
                  ) : onlyVerifiedParents ? (
                    <div className="w-4 h-4 rounded-full bg-emerald-600 text-white flex items-center justify-center shrink-0">
                      <Check className="w-3 h-3 stroke-[3]" />
                    </div>
                  ) : (
                    <div className="w-4 h-4 rounded-full border border-black/40 shrink-0" />
                  )}
                </button>

                {/* Eco Materials Only */}
                <button
                  type="button"
                  onClick={() =>
                    handlePremiumFilterClick('Тільки еко-матеріали', () =>
                      setEcoMaterialsOnly(!ecoMaterialsOnly)
                    )
                  }
                  className={`p-3 rounded-2xl border-2 text-left flex items-center justify-between transition-all relative ${
                    !isPremium
                      ? 'border-dashed border-black/40 bg-white/40 cursor-pointer opacity-85'
                      : ecoMaterialsOnly
                      ? 'bg-[#DCF3E5] border-black shadow-[2px_2px_0px_#000]'
                      : 'bg-white border-black hover:bg-slate-50'
                  }`}
                >
                  <div className="pr-4">
                    <div className="text-[11px] font-black text-black flex items-center gap-1">
                      <Leaf className="w-3 h-3 text-emerald-600" />
                      <span>👑 Еко-матеріали</span>
                    </div>
                    <div className="text-[10px] text-slate-500">Дерево та безпечні фарби</div>
                  </div>
                  {!isPremium ? (
                    <Lock className="w-3.5 h-3.5 text-amber-700 shrink-0" />
                  ) : ecoMaterialsOnly ? (
                    <div className="w-4 h-4 rounded-full bg-emerald-600 text-white flex items-center justify-center shrink-0">
                      <Check className="w-3 h-3 stroke-[3]" />
                    </div>
                  ) : (
                    <div className="w-4 h-4 rounded-full border border-black/40 shrink-0" />
                  )}
                </button>
              </div>
            </div>

            {/* Premium Status Footer Note */}
            {!isPremium ? (
              <div className="p-3 rounded-2xl bg-amber-50 border border-amber-300 flex items-center justify-between gap-2 text-xs">
                <div className="flex items-center gap-2 text-amber-900 font-bold text-[11px]">
                  <AlertCircle className="w-4 h-4 text-amber-700 shrink-0" />
                  <span>Преміум-фільтри наразі заблоковані. Підбір діє за базовими параметрами.</span>
                </div>
                <button
                  type="button"
                  onClick={() => openPremiumPrompt()}
                  className="px-2.5 py-1 rounded-xl bg-[#F6C12C] hover:bg-[#eab320] border border-black text-black font-black text-[11px] shrink-0 shadow-xs"
                >
                  Спробувати тест
                </button>
              </div>
            ) : (
              <div className="p-2.5 rounded-2xl bg-[#DCF3E5] border border-emerald-300 flex items-center gap-2 text-xs text-emerald-950 font-bold">
                <Check className="w-4 h-4 text-emerald-700 shrink-0 stroke-[3]" />
                <span>ToySwap Premium активний! Усі додаткові параметри будуть враховані при підборі.</span>
              </div>
            )}
          </div>
        </div>

        {/* Callout */}
        <div className="p-4 bg-[#DCF0FA] border-2 border-black rounded-2xl text-xs font-bold text-black flex items-start gap-2.5 shadow-[2px_2px_0px_#000]">
          <Sparkles className="w-4 h-4 text-[#DE3178] shrink-0 mt-0.5" />
          <span>
            Як працює ToySwap: алгоритм знаходить сім'ю, яка пропонує іграшки з вибраних критеріїв і хоче те, що ви віддаєте. Точні фільтри гарантують мінімальну відстань та максимальний комфорт обміну!
          </span>
        </div>

        {/* Save Button */}
        <button
          type="button"
          onClick={handleSave}
          className="w-full py-4 rounded-xl bg-[#DE3178] hover:bg-[#C92268] text-white text-xs sm:text-sm font-black btn-keyboard flex items-center justify-center gap-2 cursor-pointer shadow-[4px_4px_0px_#000]"
        >
          <span>Зберегти хотілки та знайти збіги</span>
          <ArrowRight className="w-4 h-4 stroke-[3]" />
        </button>
      </div>
    </div>
  );
};

