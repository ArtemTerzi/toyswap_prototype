import React, { useState } from 'react';
import { useApp } from '../context/AppContext';
import { HeroCityIllustration } from '../components/HeroCityIllustration';
import { Mascot } from '../components/Mascot';
import {
  ArrowRight,
  ArrowRightLeft,
  Sparkles,
  MapPin,
  Star,
  Check,
  Search,
  Filter,
} from 'lucide-react';
import { CATEGORY_LABELS, CONDITION_LABELS } from '../data/mockData';
import { ToyCategory } from '../types';
import addToyImage from '../assets/images/addToy.jpg';
import getMatchImage from '../assets/images/getMatch.jpg';
import whatYouWantImage from '../assets/images/WhatYouWant.jpg';

export const LandingPage: React.FC = () => {
  const { toys, allUsers, setActiveScreen } = useApp();
  const [selectedCategory, setSelectedCategory] = useState<string>('all');
  const [searchQuery, setSearchQuery] = useState<string>('');

  const filteredToys = toys.filter(t => {
    const matchesCat =
      selectedCategory === 'all' || t.category === selectedCategory;
    const matchesSearch =
      t.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      CATEGORY_LABELS[t.category]
        .toLowerCase()
        .includes(searchQuery.toLowerCase());
    return matchesCat && matchesSearch;
  });

  return (
    <div className="space-y-12 pb-20">
      {/* 1. HERO SECTION (Matching Figma Frame 1) */}
      <section className="pt-6 sm:pt-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center">
          {/* Left Column: Headline, subtext, actions */}
          <div className="lg:col-span-6 space-y-6">
            {/* Top Yellow Tag */}
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[#F6C12C] border-2 border-black text-black text-xs font-black shadow-[2px_2px_0px_#000]">
              <span className="w-2 h-2 rounded-full bg-black inline-block" />
              <span>БЕЗ ПРОДАЖУ • ТІЛЬКИ ОБМІН</span>
            </div>

            {/* Main Headline */}
            <h1 className="text-4xl sm:text-5xl xl:text-6xl font-black text-black tracking-tight leading-[1.08]">
              Іграшки змінюють дітей — <br />
              діти змінюють іграшки.
            </h1>

            {/* Subtitle */}
            <p className="text-base sm:text-lg text-slate-700 font-medium leading-relaxed max-w-xl">
              Додайте іграшку, якою дитина вже не грається. ToySwap автоматично
              знайде сім'ю для чесного взаємного обміну.
            </p>

            {/* Buttons matching Figma */}
            <div className="flex flex-wrap items-center gap-3 pt-2">
              <button
                onClick={() => setActiveScreen('add_toy')}
                className="px-6 py-3.5 rounded-xl bg-[#DE3178] hover:bg-[#C92268] text-white text-sm font-black border-2 border-black shadow-[3px_3px_0px_#000] active:translate-x-0.5 active:translate-y-0.5 active:shadow-none transition-all flex items-center gap-2"
              >
                <span>Почати обмін</span>
                <ArrowRight className="w-4 h-4 stroke-[3]" />
              </button>

              <button
                onClick={() => {
                  const el = document.getElementById('how-it-works');
                  el?.scrollIntoView({ behavior: 'smooth' });
                }}
                className="px-6 py-3.5 rounded-xl bg-white hover:bg-slate-50 text-black text-sm font-bold border-2 border-black shadow-[3px_3px_0px_#000] active:translate-x-0.5 active:translate-y-0.5 active:shadow-none transition-all"
              >
                Як це працює
              </button>
            </div>

            {/* Mini feature pills below */}
            <div className="flex flex-wrap items-center gap-2.5 pt-1">
              <span className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-white border-2 border-black text-black text-xs font-bold shadow-[2px_2px_0px_#000]">
                <span>📍</span>
                <span>поруч</span>
              </span>

              <span className="inline-flex items-center gap-1 px-3 py-1.5 rounded-full bg-white border-2 border-black text-black text-xs font-bold shadow-[2px_2px_0px_#000]">
                <span>0 грн</span>
              </span>

              <span className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-white border-2 border-black text-black text-xs font-bold shadow-[2px_2px_0px_#000]">
                <Check className="w-3.5 h-3.5 text-emerald-600 stroke-[3]" />
                <span>безпечний чат</span>
              </span>
            </div>
          </div>

          {/* Right Column: Hero Illustration Container with bouncing match badge */}
          <div className="lg:col-span-6">
            <HeroCityIllustration />
          </div>
        </div>
      </section>

      {/* 2. HOW IT WORKS 3 STEPS (Matching Figma Frame 1) */}
      <section id="how-it-works" className="pt-4 space-y-6">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-2 border-b-2 border-black pb-4">
          <h2 className="text-2xl sm:text-3xl font-black text-black tracking-tight">
            Обмін у три прості кроки
          </h2>
          <span className="text-sm font-black text-[#DE3178] tracking-wide">
            Віддаю → хочу → match
          </span>
        </div>

        {/* 3 Figma Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
          {/* Step 1: Pink Card */}
          <div className="rounded-3xl border-2 border-black bg-[#FEE2EE] p-5 shadow-[4px_4px_0px_#000] flex flex-col justify-between space-y-4">
            <div>
              {/* Yellow Number Badge */}
              <div className="w-8 h-8 rounded-full bg-[#F6C12C] border-2 border-black flex items-center justify-center font-black text-xs text-black mb-3 shadow-[1px_1px_0px_#000]">
                01
              </div>
              <h3 className="text-base font-black text-black mb-1">
                Додайте іграшку
              </h3>
              <p className="text-xs text-slate-700 leading-relaxed font-medium">
                Фото, вік і стан — публікація займає близько хвилини.
              </p>
            </div>

            {/* Inner mascot container */}
            <div className="w-full aspect-[4/3] rounded-2xl bg-white border-2 border-black flex items-center justify-center p-3 shadow-[2px_2px_0px_#000] overflow-hidden">
              <img
                src={addToyImage}
                alt="Додати іграшку"
                className="w-full h-full object-cover rounded-xl"
              />
            </div>
          </div>

          {/* Step 2: Cyan/Blue Card */}
          <div className="rounded-3xl border-2 border-black bg-[#DCF0FA] p-5 shadow-[4px_4px_0px_#000] flex flex-col justify-between space-y-4">
            <div>
              <div className="w-8 h-8 rounded-full bg-[#F6C12C] border-2 border-black flex items-center justify-center font-black text-xs text-black mb-3 shadow-[1px_1px_0px_#000]">
                02
              </div>
              <h3 className="text-base font-black text-black mb-1">
                Скажіть, що хочете
              </h3>
              <p className="text-xs text-slate-700 leading-relaxed font-medium">
                Оберіть категорію, вік дитини та радіус пошуку.
              </p>
            </div>

            {/* Inner Puzzle Graphic */}
            <div className="w-full aspect-[4/3] rounded-2xl bg-white border-2 border-black flex items-center justify-center p-3 shadow-[2px_2px_0px_#000] overflow-hidden">
              <img
                src={whatYouWantImage}
                alt="Скажіть, чого хочете"
                className="w-full h-full object-cover rounded-xl"
              />
              <div className="hidden relative flex items-center justify-center">
                {/* Puzzle SVG illustration */}
                <div className="flex gap-1">
                  <div className="w-12 h-12 rounded-lg bg-[#E33A7D] border-2 border-black flex items-center justify-center shadow-[2px_2px_0px_#000]">
                    <div className="w-3 h-3 bg-white rounded-full border border-black" />
                  </div>
                  <div className="w-12 h-12 rounded-lg bg-[#F97316] border-2 border-black flex items-center justify-center shadow-[2px_2px_0px_#000]">
                    <div className="w-3 h-3 bg-white rounded-full border border-black" />
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Step 3: Mint/Green Card */}
          <div className="rounded-3xl border-2 border-black bg-[#DCF3E5] p-5 shadow-[4px_4px_0px_#000] flex flex-col justify-between space-y-4">
            <div>
              <div className="w-8 h-8 rounded-full bg-[#F6C12C] border-2 border-black flex items-center justify-center font-black text-xs text-black mb-3 shadow-[1px_1px_0px_#000]">
                03
              </div>
              <h3 className="text-base font-black text-black mb-1">
                Отримайте Match
              </h3>
              <p className="text-xs text-slate-700 leading-relaxed font-medium">
                Підтвердьте взаємний обмін і домовтеся в чаті.
              </p>
            </div>

            {/* Inner Lego/Blocks Graphic */}
            <div className="w-full aspect-[4/3] rounded-2xl bg-white border-2 border-black flex items-center justify-center p-3 shadow-[2px_2px_0px_#000] overflow-hidden">
              <img
                src={getMatchImage}
                alt="Отримайте Match"
                className="w-full h-full object-cover rounded-xl"
              />
              <div className="hidden flex items-center gap-1.5">
                <div className="w-10 h-10 rounded-lg bg-[#38BDF8] border-2 border-black shadow-[2px_2px_0px_#000] flex items-center justify-center">
                  <div className="w-2.5 h-2.5 bg-white/60 rounded-full" />
                </div>
                <div className="w-10 h-10 rounded-lg bg-[#4ADE80] border-2 border-black shadow-[2px_2px_0px_#000] flex items-center justify-center">
                  <Sparkles className="w-5 h-5 text-amber-300 stroke-[2.5]" />
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 3. ACTIVE TOY FEED IN CIRCULATION (Preserving real examples as requested) */}
      <section className="space-y-6 pt-4">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b-2 border-black pb-4">
          <div>
            <h2 className="text-2xl font-black text-black tracking-tight flex items-center gap-2">
              <span>Іграшки у вашому місті</span>
              <span className="text-xs font-black px-2.5 py-0.5 rounded-full bg-[#F6C12C] border border-black text-black">
                Київ
              </span>
            </h2>
            <p className="text-xs text-slate-600 font-medium mt-0.5">
              Всі іграшки доступні виключно для взаємного обміну за 0 грн
            </p>
          </div>

          <button
            onClick={() => setActiveScreen('matches')}
            className="self-start sm:self-auto px-4 py-2 rounded-xl bg-[#DCF3E5] hover:bg-[#c9efd7] text-black text-xs font-black border-2 border-black shadow-[2px_2px_0px_#000] flex items-center gap-1.5 transition-all"
          >
            <ArrowRightLeft className="w-4 h-4 text-emerald-700 stroke-[2.5]" />
            <span>Переглянути готові Match (1-до-1)</span>
          </button>
        </div>

        {/* Search & Categories Bar */}
        <div className="flex flex-col sm:flex-row gap-3">
          <div className="relative flex-1">
            <Search className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
            <input
              type="text"
              value={searchQuery}
              onChange={e => setSearchQuery(e.target.value)}
              placeholder="Пошук конструкторів, сортерів, настільних ігор..."
              className="w-full pl-10 pr-4 py-2.5 rounded-xl border-2 border-black bg-white text-xs font-bold text-black focus:outline-none shadow-[2px_2px_0px_#000]"
            />
          </div>

          {/* Category Chips */}
          <div className="flex items-center gap-1.5 overflow-x-auto pb-1 scrollbar-none">
            <button
              onClick={() => setSelectedCategory('all')}
              className={`px-3 py-2 rounded-xl text-xs font-bold border-2 border-black whitespace-nowrap transition-all ${
                selectedCategory === 'all'
                  ? 'bg-black text-white shadow-[2px_2px_0px_#000]'
                  : 'bg-white text-black hover:bg-slate-50'
              }`}
            >
              Всі іграшки
            </button>
            {Object.entries(CATEGORY_LABELS).map(([catKey, label]) => (
              <button
                key={catKey}
                onClick={() => setSelectedCategory(catKey)}
                className={`px-3 py-2 rounded-xl text-xs font-bold border-2 border-black whitespace-nowrap transition-all ${
                  selectedCategory === catKey
                    ? 'bg-[#DE3178] text-white shadow-[2px_2px_0px_#000]'
                    : 'bg-white text-black hover:bg-slate-50'
                }`}
              >
                {label.split(' ')[0]}
              </button>
            ))}
          </div>
        </div>

        {/* Toys Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {filteredToys.map(toy => {
            const owner =
              allUsers.find(u => u.id === toy.user_id) || allUsers[0];
            const cond = CONDITION_LABELS[toy.condition];

            return (
              <div
                key={toy.id}
                className="bg-white rounded-3xl border-2 border-black shadow-[4px_4px_0px_#000] p-4 flex flex-col justify-between hover:translate-x-[-2px] hover:translate-y-[-2px] hover:shadow-[6px_6px_0px_#000] transition-all"
              >
                <div>
                  {/* Photo with tags */}
                  <div className="aspect-[4/3] rounded-2xl border-2 border-black overflow-hidden relative mb-3 bg-slate-100 shadow-[2px_2px_0px_#000]">
                    <img
                      src={toy.photos[0]}
                      alt={toy.title}
                      referrerPolicy="no-referrer"
                      className="w-full h-full object-cover"
                    />
                    <div className="absolute top-2 left-2 bg-[#F6C12C] text-black text-[10px] font-black px-2.5 py-0.5 rounded-full border border-black shadow-xs">
                      {CATEGORY_LABELS[toy.category]?.split('&')[0]}
                    </div>
                    <div className="absolute top-2 right-2 bg-white text-black text-[10px] font-black px-2 py-0.5 rounded-full border border-black shadow-xs">
                      0 грн
                    </div>
                    <div className="absolute bottom-2 left-2 bg-black/80 text-white text-[10px] font-bold px-2 py-0.5 rounded-md backdrop-blur-xs">
                      Вік {toy.target_age_group} р.
                    </div>
                  </div>

                  <h3 className="text-sm font-black text-black leading-snug line-clamp-1 mb-1">
                    {toy.title}
                  </h3>
                  <p className="text-[11px] text-slate-600 line-clamp-2 leading-relaxed">
                    {toy.defects_description ||
                      'Іграшка чиста, повний комплект деталей.'}
                  </p>
                </div>

                <div className="mt-4 pt-3 border-t-2 border-black/10 flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    <div className="w-6 h-6 rounded-full bg-[#F6C12C] border border-black flex items-center justify-center font-bold text-[10px]">
                      {owner.full_name.charAt(0)}
                    </div>
                    <div className="text-[11px]">
                      <div className="font-bold text-black">
                        {owner.full_name.split(' ')[0]}
                      </div>
                      <div className="text-slate-500 text-[10px] flex items-center gap-0.5">
                        <MapPin className="w-2.5 h-2.5" />
                        {owner.district}
                      </div>
                    </div>
                  </div>

                  <button
                    onClick={() => setActiveScreen('matches')}
                    className="px-3 py-1.5 rounded-xl bg-[#FEE2EE] hover:bg-[#fcd0e3] text-black text-[11px] font-black border-2 border-black shadow-[2px_2px_0px_#000] active:translate-x-0.5 active:translate-y-0.5 active:shadow-none transition-all"
                  >
                    Обміняти ⮂
                  </button>
                </div>
              </div>
            );
          })}
        </div>
      </section>
    </div>
  );
};
