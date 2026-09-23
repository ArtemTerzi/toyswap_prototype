import React from 'react';
import { useApp } from '../context/AppContext';
import {
  ArrowRightLeft,
  Check,
  Star,
  Lock,
  Sparkles,
  MapPin,
  X,
  CheckCircle2,
} from 'lucide-react';
import { CATEGORY_LABELS, CONDITION_LABELS } from '../data/mockData';

export const MatchesPage: React.FC = () => {
  const {
    matches,
    toys,
    allUsers,
    currentUser,
    acceptMatch,
    declineMatch,
    setActiveScreen,
    setActiveChatId,
    triggerMatchCelebration,
  } = useApp();

  const relevantMatches = matches.filter(
    (m) => m.user_1_id === currentUser.id || m.user_2_id === currentUser.id
  );

  const activeMatch = relevantMatches.find((m) => m.status !== 'declined') || matches[0];

  if (!activeMatch) {
    return (
      <div className="py-16 text-center max-w-md mx-auto space-y-4">
        <div className="w-16 h-16 bg-[#F6C12C] border-2 border-black rounded-3xl flex items-center justify-center mx-auto text-black shadow-[3px_3px_0px_#000]">
          <ArrowRightLeft className="w-8 h-8 stroke-[2.5]" />
        </div>
        <h2 className="text-xl font-black text-black">Немає нових збігів</h2>
        <p className="text-xs text-slate-600 font-medium leading-relaxed">
          Додайте ще одну іграшку або розширте свій вішліст, щоб система підібрала пару для обміну.
        </p>
        <button
          onClick={() => setActiveScreen('add_toy')}
          className="px-5 py-2.5 rounded-xl bg-[#DE3178] text-white text-xs font-black border-2 border-black shadow-[2px_2px_0px_#000]"
        >
          + Додати іграшку
        </button>
      </div>
    );
  }

  // Identify My Toy vs Partner Toy
  const isUser1 = activeMatch.user_1_id === currentUser.id;
  const myToyId = isUser1 ? activeMatch.toy_1_id : activeMatch.toy_2_id;
  const partnerToyId = isUser1 ? activeMatch.toy_2_id : activeMatch.toy_1_id;
  const partnerUserId = isUser1 ? activeMatch.user_2_id : activeMatch.user_1_id;

  const myToy = toys.find((t) => t.id === myToyId) || toys[0];
  const partnerToy = toys.find((t) => t.id === partnerToyId) || toys[1];
  const partnerUser = allUsers.find((u) => u.id === partnerUserId) || allUsers[1];

  const handleConfirmAndGoToChat = () => {
    acceptMatch(activeMatch.id);
    triggerMatchCelebration();
    setActiveChatId('chat-match-1');
    setActiveScreen('chat');
  };

  return (
    <div className="py-6 sm:py-10 max-w-4xl mx-auto space-y-6">
      {/* 1. Header with Yellow Tag (Matching Figma Frame 2) */}
      <div className="text-center space-y-2">
        <div className="inline-flex items-center gap-1.5 px-4 py-1.5 rounded-full bg-[#F6C12C] border-2 border-black text-black text-xs font-black shadow-[2px_2px_0px_#000]">
          <span>ВЗАЄМНИЙ ЗБІГ</span>
        </div>

        <h1 className="text-3xl sm:text-4xl font-black text-black tracking-tight">
          Є Match! Ви хочете іграшки одне одного
        </h1>

        <p className="text-sm text-slate-700 font-medium max-w-md mx-auto">
          Перевірте деталі та підтвердьте обмін.
        </p>
      </div>

      {/* 2. Main Match Card Container (Matching Figma Frame 2) */}
      <div className="bg-white rounded-3xl border-2 border-black shadow-[6px_6px_0px_#000] p-6 sm:p-8 space-y-6">
        {/* Partner Info Header */}
        <div className="flex flex-wrap items-center justify-between gap-3 border-b-2 border-black/10 pb-4">
          <div className="flex items-center gap-3">
            <div className="w-11 h-11 rounded-full bg-[#38BDF8] border-2 border-black flex items-center justify-center font-black text-base text-black shadow-[1px_1px_0px_#000]">
              {partnerUser.full_name.charAt(0)}
            </div>
            <div>
              <div className="text-base font-black text-black">
                {partnerUser.full_name}
              </div>
              <div className="text-xs font-bold text-slate-600 flex items-center gap-1.5">
                <span className="flex items-center gap-0.5 text-amber-600">
                  <Star className="w-3.5 h-3.5 fill-amber-400 text-amber-500" />
                  <span>{partnerUser.rating_avg}</span>
                </span>
                <span>•</span>
                <span>{partnerUser.deals_completed} обмінів</span>
                <span>•</span>
                <span className="flex items-center gap-0.5 text-slate-500">
                  <MapPin className="w-3 h-3" />
                  {partnerUser.city}, {partnerUser.district} (1,8 км)
                </span>
              </div>
            </div>
          </div>

          {/* Right Partner confirmed tag */}
          <div className="px-3 py-1.5 rounded-full bg-[#DCF3E5] border-2 border-black text-black text-xs font-black shadow-[2px_2px_0px_#000] flex items-center gap-1.5">
            <span>{partnerUser.full_name.split(' ')[0]} вже підтвердила</span>
            <Check className="w-3.5 h-3.5 text-emerald-700 stroke-[3]" />
          </div>
        </div>

        {/* 3. Split Comparison View (Pink "Ви віддаєте" ⮂ Green "Ви отримуєте") */}
        <div className="grid grid-cols-1 md:grid-cols-12 gap-5 items-center">
          {/* Left Card: ВИ ВІДДАЄТЕ (Pink) */}
          <div className="md:col-span-5 rounded-2xl border-2 border-black bg-[#FEE2EE] p-4 shadow-[3px_3px_0px_#000] flex flex-col justify-between space-y-3">
            <div>
              <div className="inline-block px-3 py-1 rounded-full bg-[#F6C12C] border-2 border-black text-black text-[10px] font-black shadow-[1px_1px_0px_#000] mb-2.5">
                ВИ ВІДДАЄТЕ
              </div>

              {/* Inner White Frame with Toy Photo */}
              <div className="w-full aspect-[4/3] rounded-xl bg-white border-2 border-black overflow-hidden shadow-[2px_2px_0px_#000] relative">
                <img
                  src={myToy.photos[0]}
                  alt={myToy.title}
                  referrerPolicy="no-referrer"
                  className="w-full h-full object-cover"
                />
                <div className="absolute top-2 right-2 bg-black text-white text-[10px] font-black px-2 py-0.5 rounded-md">
                  0 грн
                </div>
              </div>
            </div>

            <div className="space-y-0.5">
              <h3 className="text-sm font-black text-black line-clamp-1">
                {myToy.title}
              </h3>
              <p className="text-xs font-bold text-slate-600">
                Вік {myToy.target_age_group} р. • {CONDITION_LABELS[myToy.condition]?.label.split(' ')[0]}
              </p>
            </div>
          </div>

          {/* Center Connector: Взаємний Match */}
          <div className="md:col-span-2 flex flex-col items-center justify-center text-center py-2 space-y-1.5">
            <div className="w-12 h-12 rounded-full bg-[#F6C12C] border-2 border-black flex items-center justify-center text-black shadow-[2px_2px_0px_#000] animate-pulse">
              <ArrowRightLeft className="w-6 h-6 stroke-[2.5]" />
            </div>
            <div className="text-xs font-black text-black uppercase tracking-wider">
              Взаємний Match
            </div>
            <div className="text-[11px] font-medium text-slate-600 leading-tight max-w-[130px]">
              Вік, категорія та локація підходять обом сім'ям
            </div>
          </div>

          {/* Right Card: ВИ ОТРИМУЄТЕ (Green) */}
          <div className="md:col-span-5 rounded-2xl border-2 border-black bg-[#DCF3E5] p-4 shadow-[3px_3px_0px_#000] flex flex-col justify-between space-y-3">
            <div>
              <div className="inline-block px-3 py-1 rounded-full bg-[#F6C12C] border-2 border-black text-black text-[10px] font-black shadow-[1px_1px_0px_#000] mb-2.5">
                ВИ ОТРИМУЄТЕ
              </div>

              {/* Inner White Frame with Toy Photo */}
              <div className="w-full aspect-[4/3] rounded-xl bg-white border-2 border-black overflow-hidden shadow-[2px_2px_0px_#000] relative">
                <img
                  src={partnerToy.photos[0]}
                  alt={partnerToy.title}
                  referrerPolicy="no-referrer"
                  className="w-full h-full object-cover"
                />
                <div className="absolute top-2 right-2 bg-emerald-700 text-white text-[10px] font-black px-2 py-0.5 rounded-md">
                  0 грн
                </div>
              </div>
            </div>

            <div className="space-y-0.5">
              <h3 className="text-sm font-black text-black line-clamp-1">
                {partnerToy.title}
              </h3>
              <p className="text-xs font-bold text-slate-600">
                Вік {partnerToy.target_age_group} р. • {CONDITION_LABELS[partnerToy.condition]?.label.split(' ')[0]}
              </p>
            </div>
          </div>
        </div>

        {/* 4. Bottom Action Bar (Matching Figma Frame 2) */}
        <div className="pt-4 border-t-2 border-black/10 flex flex-col sm:flex-row items-center justify-between gap-4">
          <div className="flex items-center gap-2 text-xs font-bold text-slate-600">
            <Lock className="w-4 h-4 text-black stroke-[2.5]" />
            <span>Чат відкриється після взаємного підтвердження</span>
          </div>

          <div className="flex items-center gap-3 w-full sm:w-auto">
            <button
              onClick={() => declineMatch(activeMatch.id)}
              className="flex-1 sm:flex-none px-5 py-3 rounded-xl bg-white hover:bg-slate-50 text-black text-xs sm:text-sm font-black border-2 border-black shadow-[2px_2px_0px_#000] active:translate-x-0.5 active:translate-y-0.5 active:shadow-none transition-all"
            >
              Не підходить
            </button>

            <button
              onClick={handleConfirmAndGoToChat}
              className="flex-1 sm:flex-none px-6 py-3 rounded-xl bg-[#DE3178] hover:bg-[#C92268] text-white text-xs sm:text-sm font-black border-2 border-black shadow-[3px_3px_0px_#000] active:translate-x-0.5 active:translate-y-0.5 active:shadow-none transition-all flex items-center justify-center gap-2"
            >
              <span>Мені підходить</span>
              <Check className="w-4 h-4 stroke-[3]" />
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};
