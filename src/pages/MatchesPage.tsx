import React, { useState } from 'react';
import { useApp } from '../context/AppContext';
import { ToyDetailModal } from '../components/ToyDetailModal';
import { EditToyModal } from '../components/EditToyModal';
import {
  ArrowRightLeft,
  Check,
  Star,
  Lock,
  Sparkles,
  MapPin,
  Eye,
  User as UserIcon,
  CheckCircle2,
  Crown,
} from 'lucide-react';
import { CATEGORY_LABELS, CONDITION_LABELS } from '../data/mockData';
import { Toy } from '../types';

export const MatchesPage: React.FC = () => {
  const {
    matches,
    toys,
    wishlists,
    allUsers,
    currentUser,
    openUserProfile,
    acceptMatch,
    declineMatch,
    switchMatchMyToy,
    switchMatchPartnerToy,
    setActiveScreen,
    setActiveChatId,
    triggerMatchCelebration,
    activeMatchId,
    setActiveMatchId,
    openPremiumPrompt,
  } = useApp();

  const [selectedToyForModal, setSelectedToyForModal] = useState<Toy | null>(null);
  const [editingToy, setEditingToy] = useState<Toy | null>(null);
  const [selectedMatchId, setSelectedMatchId] = useState<string | null>(null);
  const [precisionFilter, setPrecisionFilter] = useState<'all' | 'near_walkable' | 'top_rated' | 'high_score'>('all');

  const isPremium = !!currentUser.is_premium;

  // Smooth scroll to top when active match changes
  React.useEffect(() => {
    window.scrollTo({ top: 0, left: 0, behavior: 'smooth' });
  }, [selectedMatchId, activeMatchId]);

  // Filter matches involving the current user that haven't been declined
  const relevantMatches = matches.filter(
    (m) =>
      (m.user_1_id === currentUser.id || m.user_2_id === currentUser.id) &&
      m.status !== 'declined'
  );

  // Apply precision filters if Premium is active
  const filteredMatches = relevantMatches.filter((m) => {
    if (!isPremium || precisionFilter === 'all') return true;

    const pUserId = m.user_1_id === currentUser.id ? m.user_2_id : m.user_1_id;
    const pUser = allUsers.find((u) => u.id === pUserId);

    if (precisionFilter === 'near_walkable') {
      // Local walkable partner (e.g. Andriy in center/Pechersk 1.8km)
      return pUser?.district?.includes('Печерськ') || pUser?.id === 'user-andriy';
    }
    if (precisionFilter === 'top_rated') {
      // 5.0 star parents only
      return (pUser?.rating_avg || 0) >= 5.0;
    }
    if (precisionFilter === 'high_score') {
      return (m.matchScore || 0) >= 95;
    }
    return true;
  });

  const matchesToDisplay = filteredMatches.length > 0 ? filteredMatches : relevantMatches;

  const activeMatch =
    (selectedMatchId && matchesToDisplay.find((m) => m.id === selectedMatchId)) ||
    (activeMatchId && matchesToDisplay.find((m) => m.id === activeMatchId)) ||
    matchesToDisplay[0] ||
    matches[0];

  const handleFilterSelect = (filterKey: 'near_walkable' | 'top_rated' | 'high_score', filterName: string) => {
    if (!isPremium) {
      openPremiumPrompt(filterName);
      return;
    }
    setPrecisionFilter(precisionFilter === filterKey ? 'all' : filterKey);
  };

  if (!activeMatch || relevantMatches.length === 0) {
    return (
      <div className="py-16 text-center max-w-md mx-auto space-y-4">
        <div className="w-16 h-16 bg-[#F6C12C] border-2 border-black rounded-3xl flex items-center justify-center mx-auto text-black shadow-[3px_3px_0px_#000] animate-bounce-subtle">
          <ArrowRightLeft className="w-8 h-8 stroke-[2.5]" />
        </div>
        <h2 className="text-xl font-black text-black">Наразі немає активних збігів</h2>
        <p className="text-xs text-slate-600 font-medium leading-relaxed">
          Додайте ще одну іграшку або розширте свій список побажань, щоб система підібрала пару для обміну.
        </p>
        <button
          onClick={() => setActiveScreen('add_toy')}
          className="px-5 py-2.5 rounded-xl bg-[#DE3178] hover:bg-[#C92268] text-white text-xs font-black border-2 border-black shadow-[2px_2px_0px_#000] hover:shadow-[4px_4px_0px_#000] transition-all"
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

  // User's wishlist
  const myWishlist = wishlists.find((w) => w.user_id === currentUser.id);
  // Partner's wishlist
  const partnerWishlist = wishlists.find((w) => w.user_id === partnerUserId);

  // All active toys of the partner
  const partnerActiveToys = toys.filter(
    (t) => t.user_id === partnerUserId && t.status !== 'archived'
  );

  // Filter partner toys that match the user's wishlist conditions (category or target age)
  const conditionMatchingPartnerToys = partnerActiveToys.filter((t) => {
    if (!myWishlist) return true;
    const hasCatPref = myWishlist.desired_categories && myWishlist.desired_categories.length > 0;
    const hasAgePref = myWishlist.desired_age_groups && myWishlist.desired_age_groups.length > 0;
    if (!hasCatPref && !hasAgePref) return true;

    const catMatch = hasCatPref ? myWishlist.desired_categories.includes(t.category) : false;
    const ageMatch = hasAgePref ? myWishlist.desired_age_groups.includes(t.target_age_group) : false;
    return catMatch || ageMatch;
  });

  const candidatePartnerToys =
    conditionMatchingPartnerToys.length > 0 ? conditionMatchingPartnerToys : partnerActiveToys;

  // All active toys of the current user
  const myActiveToys = toys.filter(
    (t) => t.user_id === currentUser.id && t.status !== 'archived'
  );

  // Filter my toys that match the partner's wishlist conditions (category or target age)
  const conditionMatchingMyToys = myActiveToys.filter((t) => {
    if (!partnerWishlist) return true;
    const hasCatPref = partnerWishlist.desired_categories && partnerWishlist.desired_categories.length > 0;
    const hasAgePref = partnerWishlist.desired_age_groups && partnerWishlist.desired_age_groups.length > 0;
    if (!hasCatPref && !hasAgePref) return true;

    const catMatch = hasCatPref ? partnerWishlist.desired_categories.includes(t.category) : false;
    const ageMatch = hasAgePref ? partnerWishlist.desired_age_groups.includes(t.target_age_group) : false;
    return catMatch || ageMatch;
  });

  const candidateMyToys =
    conditionMatchingMyToys.length > 0 ? conditionMatchingMyToys : myActiveToys;

  const handleConfirmAndGoToChat = () => {
    acceptMatch(activeMatch.id);
    triggerMatchCelebration();
    setActiveChatId('chat-match-1');
    setActiveScreen('chat');
  };

  return (
    <div className="py-6 sm:py-10 max-w-4xl mx-auto space-y-6">
      {/* 1. Header with Yellow Tag */}
      <div className="text-center space-y-2">
        <div className="inline-flex items-center gap-1.5 px-4 py-1.5 rounded-full bg-[#F6C12C] border-2 border-black text-black text-xs font-black shadow-[2px_2px_0px_#000] animate-float">
          <Sparkles className="w-3.5 h-3.5 fill-[#DE3178] text-[#DE3178]" />
          <span>ВЗАЄМНИЙ ЗБІГ</span>
        </div>

        <h1 className="text-3xl sm:text-4xl font-black text-black tracking-tight">
          Знайдено взаємний збіг! Ви хочете іграшки одне одного
        </h1>

        <p className="text-sm text-slate-700 font-medium max-w-md mx-auto">
          Перевірте деталі обміну, оберіть потрібні іграшки та узгодьте зустріч.
        </p>
      </div>

      {/* Precision Filter Toolbar (ToySwap Premium) */}
      <div className="bg-gradient-to-r from-[#FFFDF2] to-[#FFF6D4] rounded-3xl border-2 border-black p-4 sm:p-5 shadow-[4px_4px_0px_#000] flex flex-col md:flex-row md:items-center justify-between gap-3">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-2xl bg-[#F6C12C] border-2 border-black flex items-center justify-center text-black shrink-0 shadow-[1px_1px_0px_#000]">
            <Crown className="w-5 h-5 fill-amber-300 stroke-[2.2]" />
          </div>
          <div>
            <div className="text-xs sm:text-sm font-black text-black flex items-center gap-2">
              <span>Фільтри точності підбору</span>
              {!isPremium ? (
                <span className="text-[10px] font-black px-2 py-0.5 bg-white rounded-full border border-black text-amber-900 flex items-center gap-1 shadow-xs">
                  <Lock className="w-2.5 h-2.5" />
                  <span>Тільки з Premium</span>
                </span>
              ) : (
                <span className="text-[10px] font-black px-2 py-0.5 bg-[#DCF3E5] rounded-full border border-black text-emerald-950 flex items-center gap-1 shadow-xs">
                  <Check className="w-2.5 h-2.5 stroke-[3]" />
                  <span>Premium активний</span>
                </span>
              )}
            </div>
            <div className="text-[11px] text-slate-600 font-medium">
              Звужуйте перелік взаємних збігів до ідеальної пари поряд із вашим будинком
            </div>
          </div>
        </div>

        {/* Filter Toggle Buttons */}
        <div className="flex flex-wrap items-center gap-2">
          <button
            type="button"
            onClick={() => setPrecisionFilter('all')}
            className={`px-3 py-1.5 rounded-xl border-2 text-xs font-black transition-all ${
              precisionFilter === 'all'
                ? 'bg-black text-white border-black shadow-[2px_2px_0px_#000]'
                : 'bg-white hover:bg-slate-50 text-black border-black shadow-[1px_1px_0px_#000]'
            }`}
          >
            Всі збіги ({relevantMatches.length})
          </button>

          <button
            type="button"
            onClick={() => handleFilterSelect('near_walkable', 'Радіус < 2 км (піша хода)')}
            className={`px-3 py-1.5 rounded-xl border-2 text-xs font-black flex items-center gap-1.5 transition-all ${
              !isPremium
                ? 'bg-white/60 text-slate-600 border-dashed border-black/40 hover:bg-white cursor-pointer'
                : precisionFilter === 'near_walkable'
                ? 'bg-[#DE3178] text-white border-black shadow-[2px_2px_0px_#000]'
                : 'bg-white hover:bg-slate-50 text-black border-black shadow-[1px_1px_0px_#000]'
            }`}
          >
            {!isPremium ? <Lock className="w-3 h-3 text-amber-700" /> : <MapPin className="w-3 h-3" />}
            <span>👑 До 2 км</span>
          </button>

          <button
            type="button"
            onClick={() => handleFilterSelect('top_rated', 'Тільки батьки з рейтингом 5.0 ⭐')}
            className={`px-3 py-1.5 rounded-xl border-2 text-xs font-black flex items-center gap-1.5 transition-all ${
              !isPremium
                ? 'bg-white/60 text-slate-600 border-dashed border-black/40 hover:bg-white cursor-pointer'
                : precisionFilter === 'top_rated'
                ? 'bg-[#DE3178] text-white border-black shadow-[2px_2px_0px_#000]'
                : 'bg-white hover:bg-slate-50 text-black border-black shadow-[1px_1px_0px_#000]'
            }`}
          >
            {!isPremium ? <Lock className="w-3 h-3 text-amber-700" /> : <Star className="w-3 h-3 fill-amber-400" />}
            <span>👑 5.0 ⭐ рейтинг</span>
          </button>

          <button
            type="button"
            onClick={() => handleFilterSelect('high_score', 'Максимальний збіг 95%+')}
            className={`px-3 py-1.5 rounded-xl border-2 text-xs font-black flex items-center gap-1.5 transition-all ${
              !isPremium
                ? 'bg-white/60 text-slate-600 border-dashed border-black/40 hover:bg-white cursor-pointer'
                : precisionFilter === 'high_score'
                ? 'bg-[#DE3178] text-white border-black shadow-[2px_2px_0px_#000]'
                : 'bg-white hover:bg-slate-50 text-black border-black shadow-[1px_1px_0px_#000]'
            }`}
          >
            {!isPremium ? <Lock className="w-3 h-3 text-amber-700" /> : <Sparkles className="w-3 h-3" />}
            <span>👑 Збіг 95%+</span>
          </button>
        </div>
      </div>

      {/* Multiple Active Matches Switcher (if user has matches with multiple parents) */}
      {relevantMatches.length > 1 && (
        <div className="bg-white rounded-3xl border-2 border-black p-4 sm:p-5 shadow-[4px_4px_0px_#000] space-y-2.5">
          <div className="flex items-center justify-between">
            <span className="text-xs font-black uppercase tracking-wider text-black flex items-center gap-1.5">
              <ArrowRightLeft className="w-3.5 h-3.5 text-[#DE3178]" />
              Знайдені збіги для вашої родини ({matchesToDisplay.length}):
            </span>
            <span className="text-[11px] font-bold text-slate-500">
              Оберіть партнера для перегляду
            </span>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-2.5">
            {matchesToDisplay.map((m) => {
              const isCurrentSelected = m.id === activeMatch.id;
              const pUserId = m.user_1_id === currentUser.id ? m.user_2_id : m.user_1_id;
              const pUser = allUsers.find((u) => u.id === pUserId) || allUsers[0];
              const pToyId = m.user_1_id === currentUser.id ? m.toy_2_id : m.toy_1_id;
              const pToy = toys.find((t) => t.id === pToyId);

              return (
                <button
                  key={m.id}
                  type="button"
                  onClick={() => setSelectedMatchId(m.id)}
                  className={`p-3 rounded-2xl border-2 border-black text-left transition-all flex items-center gap-3 ${
                    isCurrentSelected
                      ? 'bg-[#DCF3E5] shadow-[3px_3px_0px_#000] scale-[1.01]'
                      : 'bg-[#FBF8F1] hover:bg-white shadow-[1px_1px_0px_#000]'
                  }`}
                >
                  <div className="w-10 h-10 rounded-full bg-[#38BDF8] border-2 border-black flex items-center justify-center font-black text-xs shrink-0 shadow-[1px_1px_0px_#000]">
                    {pUser.full_name.charAt(0)}
                  </div>
                  <div className="min-w-0 flex-1">
                    <div className="text-xs font-black text-black truncate flex items-center justify-between">
                      <span>{pUser.full_name}</span>
                      <span className="text-[10px] font-black text-emerald-800 bg-emerald-100 px-1.5 py-0.2 rounded border border-emerald-300">
                        {m.matchScore}%
                      </span>
                    </div>
                    <div className="text-[11px] font-bold text-slate-600 truncate mt-0.5">
                      {pUser.district || pUser.city} • {pToy?.title || 'Іграшка'}
                    </div>
                  </div>
                </button>
              );
            })}
          </div>
        </div>
      )}

      {/* 2. Main Match Card Container */}
      <div className="bg-white rounded-3xl border-2 border-black shadow-[6px_6px_0px_#000] p-6 sm:p-8 space-y-6">
        {/* Partner Info Header */}
        <div className="flex flex-wrap items-center justify-between gap-3 border-b-2 border-black/10 pb-4">
          <button
            type="button"
            onClick={() => openUserProfile(partnerUser.id)}
            className="flex items-center gap-3 text-left group/partner hover:opacity-85 transition-opacity"
            title={`Переглянути профіль та відгуки: ${partnerUser.full_name}`}
          >
            <div className="w-11 h-11 rounded-full bg-[#38BDF8] border-2 border-black flex items-center justify-center font-black text-base text-black shadow-[1px_1px_0px_#000]">
              {partnerUser.full_name.charAt(0)}
            </div>
            <div>
              <div className="text-base font-black text-black group-hover/partner:text-[#DE3178] transition-colors flex items-center gap-1.5">
                <span>{partnerUser.full_name}</span>
                <UserIcon className="w-3.5 h-3.5 text-slate-400" />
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
          </button>

          {/* Right Partner status tag */}
          <div className="px-3.5 py-1.5 rounded-full bg-[#DCF3E5] border-2 border-black text-black text-xs font-black shadow-[2px_2px_0px_#000] flex items-center gap-1.5">
            <span>{partnerUser.full_name.split(' ')[0]} очікує підтвердження</span>
            <Check className="w-3.5 h-3.5 text-emerald-700 stroke-[3]" />
          </div>
        </div>

        {/* 3. Split Comparison View (Pink "Ви віддаєте" ⮂ Green "Ви отримуєте") */}
        <div className="grid grid-cols-1 md:grid-cols-12 gap-5 items-center">
          {/* Left Card: ВИ ВІДДАЄТЕ (Pink) */}
          <div
            onClick={() => setSelectedToyForModal(myToy)}
            className="md:col-span-5 rounded-2xl border-2 border-black bg-[#FEE2EE] p-4 shadow-[3px_3px_0px_#000] flex flex-col justify-between space-y-3 cursor-pointer hover:shadow-[5px_5px_0px_#000] hover:translate-x-[-1px] hover:translate-y-[-1px] transition-all group"
          >
            <div>
              <div className="flex items-center justify-between mb-2.5">
                <div className="flex items-center gap-1.5 flex-wrap">
                  <div className="inline-block px-3 py-1 rounded-full bg-[#F6C12C] border-2 border-black text-black text-[10px] font-black shadow-[1px_1px_0px_#000]">
                    ВИ ВІДДАЄТЕ
                  </div>
                  {candidateMyToys.length > 1 && (
                    <span className="text-[10px] font-black px-2 py-0.5 rounded-full bg-white border border-black text-black shadow-[1px_1px_0px_#000]">
                      1 з {candidateMyToys.length} ваших варіантів
                    </span>
                  )}
                </div>
                <span className="text-[11px] font-bold text-slate-600 group-hover:text-black flex items-center gap-1 transition-colors">
                  <Eye className="w-3.5 h-3.5" /> Детальніше
                </span>
              </div>

              {/* Inner White Frame with Toy Photo */}
              <div className="w-full aspect-[4/3] rounded-xl bg-white border-2 border-black overflow-hidden shadow-[2px_2px_0px_#000] relative">
                <img
                  src={myToy.photos[0]}
                  alt={myToy.title}
                  referrerPolicy="no-referrer"
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-200"
                />
              </div>
            </div>

            <div className="space-y-0.5">
              <h3 className="text-sm font-black text-black line-clamp-1 group-hover:text-[#DE3178] transition-colors">
                {myToy.title}
              </h3>
              <p className="text-xs font-bold text-slate-600">
                Вік {myToy.target_age_group} р. • {CONDITION_LABELS[myToy.condition]?.label.split(' ')[0]}
              </p>
            </div>
          </div>

          {/* Center Connector: Взаємний збіг */}
          <div className="md:col-span-2 flex flex-col items-center justify-center text-center py-2 space-y-1.5">
            <div className="w-12 h-12 rounded-full bg-[#F6C12C] border-2 border-black flex items-center justify-center text-black shadow-[2px_2px_0px_#000] animate-bounce-subtle">
              <ArrowRightLeft className="w-6 h-6 stroke-[2.5]" />
            </div>
            <div className="text-xs font-black text-black uppercase tracking-wider">
              Взаємний збіг
            </div>
            <div className="text-[11px] font-medium text-slate-600 leading-tight max-w-[130px]">
              Вік, категорія та локація підходять обом сім'ям
            </div>
          </div>

          {/* Right Card: ВИ ОТРИМУЄТЕ (Green) */}
          <div
            onClick={() => setSelectedToyForModal(partnerToy)}
            className="md:col-span-5 rounded-2xl border-2 border-black bg-[#DCF3E5] p-4 shadow-[3px_3px_0px_#000] flex flex-col justify-between space-y-3 cursor-pointer hover:shadow-[5px_5px_0px_#000] hover:translate-x-[-1px] hover:translate-y-[-1px] transition-all group"
          >
            <div>
              <div className="flex items-center justify-between mb-2.5">
                <div className="flex items-center gap-1.5 flex-wrap">
                  <div className="inline-block px-3 py-1 rounded-full bg-[#F6C12C] border-2 border-black text-black text-[10px] font-black shadow-[1px_1px_0px_#000]">
                    ВИ ОТРИМУЄТЕ
                  </div>
                  {candidatePartnerToys.length > 1 && (
                    <span className="text-[10px] font-black px-2 py-0.5 rounded-full bg-white border border-black text-black shadow-[1px_1px_0px_#000]">
                      1 з {candidatePartnerToys.length} варіантів
                    </span>
                  )}
                </div>
                <span className="text-[11px] font-bold text-slate-600 group-hover:text-black flex items-center gap-1 transition-colors">
                  <Eye className="w-3.5 h-3.5" /> Детальніше
                </span>
              </div>

              {/* Inner White Frame with Toy Photo */}
              <div className="w-full aspect-[4/3] rounded-xl bg-white border-2 border-black overflow-hidden shadow-[2px_2px_0px_#000] relative">
                <img
                  src={partnerToy.photos[0]}
                  alt={partnerToy.title}
                  referrerPolicy="no-referrer"
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-200"
                />
              </div>
            </div>

            <div className="space-y-0.5">
              <h3 className="text-sm font-black text-black line-clamp-1 group-hover:text-[#DE3178] transition-colors">
                {partnerToy.title}
              </h3>
              <p className="text-xs font-bold text-slate-600">
                Вік {partnerToy.target_age_group} р. • {CONDITION_LABELS[partnerToy.condition]?.label.split(' ')[0]}
              </p>
            </div>
          </div>
        </div>

        {/* 4. Action Buttons (Directly below "Ви віддаєте" & "Ви отримуєте") */}
        <div className="pt-4 border-t-2 border-black/10 flex flex-col sm:flex-row items-center justify-between gap-4">
          <div className="flex items-center gap-2 text-xs font-bold text-slate-600">
            <Lock className="w-4 h-4 text-black stroke-[2.5]" />
            <span>Чат для узгодження відкриється після обопільного підтвердження</span>
          </div>

          <div className="flex items-center gap-3 w-full sm:w-auto">
            <button
              type="button"
              onClick={() => declineMatch(activeMatch.id)}
              className="flex-1 sm:flex-none px-5 py-3 rounded-xl bg-white hover:bg-slate-50 text-black text-xs sm:text-sm font-black btn-keyboard"
            >
              Відхилити пропозицію
            </button>

            <button
              type="button"
              onClick={handleConfirmAndGoToChat}
              className="flex-1 sm:flex-none px-6 py-3 rounded-xl bg-[#DE3178] hover:bg-[#C92268] text-white text-xs sm:text-sm font-black btn-keyboard flex items-center justify-center gap-2"
            >
              <span>Підтвердити обмін</span>
              <Check className="w-4 h-4 stroke-[3]" />
            </button>
          </div>
        </div>

        {/* 5. Toy Selection Blocks (Можливість вибору та заміни іграшок) */}
        {(candidateMyToys.length > 1 || candidatePartnerToys.length > 1) && (
          <div className="pt-3 border-t-2 border-dashed border-black/20 space-y-4">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <span className="text-xs font-black uppercase tracking-wider text-black flex items-center gap-1.5">
                <ArrowRightLeft className="w-4 h-4 text-[#DE3178]" />
                Можливість вибору та заміни іграшок для цього обміну
              </span>
              <span className="text-[11px] font-bold text-slate-500">
                Натисніть на іншу іграшку нижче, щоб замінити її в картці вище
              </span>
            </div>

            {/* 5.1 Candidate MY Toys Selector (when user has > 1 toy fitting partner's wishlist) */}
            {candidateMyToys.length > 1 && (
              <div className="bg-[#FFF0F7] rounded-2xl border-2 border-black p-4 sm:p-5 space-y-3.5 shadow-[3px_3px_0px_#000]">
                <div className="flex flex-wrap items-center justify-between gap-2 border-b-2 border-black/10 pb-2.5">
                  <div>
                    <div className="flex items-center gap-2">
                      <span className="text-[11px] font-black uppercase tracking-wider bg-[#DE3178] text-white px-2.5 py-0.5 rounded-full border border-black inline-block shadow-[1px_1px_0px_#000]">
                        Ваші іграшки на вибір ({candidateMyToys.length})
                      </span>
                      <span className="text-xs font-black text-slate-700">
                        підходять для {partnerUser.full_name.split(' ')[0]}
                      </span>
                    </div>
                    <p className="text-xs font-bold text-black mt-1">
                      У вас є декілька іграшок, які відповідають списку побажань {partnerUser.full_name.split(' ')[0]}. Оберіть, яку саме ви бажаєте запропонувати для цього обміну:
                    </p>
                  </div>
                </div>

                {/* Candidate My Toys Grid */}
                <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-3">
                  {candidateMyToys.map((t) => {
                    const isSelected = t.id === myToyId;
                    const isCatMatch = partnerWishlist?.desired_categories?.includes(t.category);
                    const isAgeMatch = partnerWishlist?.desired_age_groups?.includes(t.target_age_group);

                    return (
                      <div
                        key={t.id}
                        onClick={() => {
                          if (!isSelected) {
                            switchMatchMyToy(activeMatch.id, t.id);
                          }
                        }}
                        className={`p-3 rounded-2xl border-2 border-black flex flex-col justify-between transition-all cursor-pointer ${
                          isSelected
                            ? 'bg-[#FEE2EE] shadow-[4px_4px_0px_#000] ring-2 ring-[#DE3178] scale-[1.01]'
                            : 'bg-white hover:bg-slate-50 shadow-[2px_2px_0px_#000]'
                        }`}
                      >
                        <div className="space-y-2">
                          <div className="flex items-start gap-2.5">
                            <img
                              src={t.photos[0]}
                              alt={t.title}
                              className="w-14 h-14 rounded-xl object-cover border border-black shrink-0"
                            />
                            <div className="min-w-0 flex-1">
                              <div className="text-xs font-black text-black line-clamp-2 leading-snug">
                                {t.title}
                              </div>
                              <div className="text-[11px] font-bold text-slate-600 mt-0.5">
                                {CATEGORY_LABELS[t.category]}
                              </div>
                            </div>
                          </div>

                          <div className="flex flex-wrap items-center gap-1 text-[10px]">
                            <span className="px-1.5 py-0.2 rounded bg-slate-100 border border-black font-bold">
                              Вік {t.target_age_group} р.
                            </span>
                            <span className="px-1.5 py-0.2 rounded bg-slate-100 border border-black font-bold">
                              {CONDITION_LABELS[t.condition]?.label.split(' ')[0]}
                            </span>
                            {isCatMatch && (
                              <span className="px-1.5 py-0.2 rounded bg-pink-100 border border-black font-extrabold text-pink-900">
                                Категорія ✓
                              </span>
                            )}
                            {isAgeMatch && (
                              <span className="px-1.5 py-0.2 rounded bg-purple-100 border border-black font-extrabold text-purple-900">
                                Вік ✓
                              </span>
                            )}
                          </div>
                        </div>

                        {/* Action footer */}
                        <div className="mt-3 pt-2 border-t border-black/10 flex items-center justify-between">
                          <button
                            type="button"
                            onClick={(e) => {
                              e.stopPropagation();
                              setSelectedToyForModal(t);
                            }}
                            className="text-[11px] font-bold text-slate-600 hover:text-black flex items-center gap-1"
                          >
                            <Eye className="w-3 h-3" /> Детальніше
                          </button>

                          {isSelected ? (
                            <span className="px-2.5 py-1 rounded-xl bg-[#DE3178] text-white text-[11px] font-black flex items-center gap-1 border border-black shadow-[1px_1px_0px_#000]">
                              <Check className="w-3.5 h-3.5 stroke-[3]" />
                              <span>Запропоновано</span>
                            </span>
                          ) : (
                            <button
                              type="button"
                              onClick={(e) => {
                                e.stopPropagation();
                                switchMatchMyToy(activeMatch.id, t.id);
                              }}
                              className="px-2.5 py-1 rounded-xl bg-[#F6C12C] hover:bg-[#eab320] text-black text-[11px] font-black border border-black shadow-[2px_2px_0px_#000] active:translate-x-0.5 active:translate-y-0.5 transition-all"
                            >
                              Запропонувати цю ⮂
                            </button>
                          )}
                        </div>
                      </div>
                    );
                  })}
                </div>
              </div>
            )}

            {/* 5.2 Candidate Partner Toys Selector (when partner has > 1 toy fitting criteria) */}
            {candidatePartnerToys.length > 1 && (
              <div className="bg-[#F0FAF4] rounded-2xl border-2 border-black p-4 sm:p-5 space-y-3.5 shadow-[3px_3px_0px_#000]">
                <div className="flex flex-wrap items-center justify-between gap-2 border-b-2 border-black/10 pb-2.5">
                  <div>
                    <div className="flex items-center gap-2">
                      <span className="text-[11px] font-black uppercase tracking-wider bg-[#F6C12C] text-black px-2.5 py-0.5 rounded-full border border-black inline-block shadow-[1px_1px_0px_#000]">
                        Іграшки {partnerUser.full_name.split(' ')[0]} на вибір ({candidatePartnerToys.length})
                      </span>
                      <span className="text-xs font-black text-slate-700">
                        підходять під ваш список бажаного
                      </span>
                    </div>
                    <p className="text-xs font-bold text-black mt-1">
                      У {partnerUser.full_name.split(' ')[0]} є декілька іграшок, які підходять під ваші умови! Оберіть ту, яку бажаєте отримати:
                    </p>
                  </div>
                </div>

                {/* Candidate Toys Grid */}
                <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-3">
                  {candidatePartnerToys.map((t) => {
                    const isSelected = t.id === partnerToyId;
                    const isCatMatch = myWishlist?.desired_categories?.includes(t.category);
                    const isAgeMatch = myWishlist?.desired_age_groups?.includes(t.target_age_group);

                    return (
                      <div
                        key={t.id}
                        onClick={() => {
                          if (!isSelected) {
                            switchMatchPartnerToy(activeMatch.id, t.id);
                          }
                        }}
                        className={`p-3 rounded-2xl border-2 border-black flex flex-col justify-between transition-all cursor-pointer ${
                          isSelected
                            ? 'bg-[#DCF3E5] shadow-[4px_4px_0px_#000] ring-2 ring-emerald-600 scale-[1.01]'
                            : 'bg-white hover:bg-slate-50 shadow-[2px_2px_0px_#000]'
                        }`}
                      >
                        <div className="space-y-2">
                          <div className="flex items-start gap-2.5">
                            <img
                              src={t.photos[0]}
                              alt={t.title}
                              className="w-14 h-14 rounded-xl object-cover border border-black shrink-0"
                            />
                            <div className="min-w-0 flex-1">
                              <div className="text-xs font-black text-black line-clamp-2 leading-snug">
                                {t.title}
                              </div>
                              <div className="text-[11px] font-bold text-slate-600 mt-0.5">
                                {CATEGORY_LABELS[t.category]}
                              </div>
                            </div>
                          </div>

                          <div className="flex flex-wrap items-center gap-1 text-[10px]">
                            <span className="px-1.5 py-0.2 rounded bg-slate-100 border border-black font-bold">
                              Вік {t.target_age_group} р.
                            </span>
                            <span className="px-1.5 py-0.2 rounded bg-slate-100 border border-black font-bold">
                              {CONDITION_LABELS[t.condition]?.label.split(' ')[0]}
                            </span>
                            {isCatMatch && (
                              <span className="px-1.5 py-0.2 rounded bg-amber-100 border border-black font-extrabold text-amber-900">
                                Категорія ✓
                              </span>
                            )}
                            {isAgeMatch && (
                              <span className="px-1.5 py-0.2 rounded bg-sky-100 border border-black font-extrabold text-sky-900">
                                Вік ✓
                              </span>
                            )}
                          </div>
                        </div>

                        {/* Action footer */}
                        <div className="mt-3 pt-2 border-t border-black/10 flex items-center justify-between">
                          <button
                            type="button"
                            onClick={(e) => {
                              e.stopPropagation();
                              setSelectedToyForModal(t);
                            }}
                            className="text-[11px] font-bold text-slate-600 hover:text-black flex items-center gap-1"
                          >
                            <Eye className="w-3 h-3" /> Детальніше
                          </button>

                          {isSelected ? (
                            <span className="px-2.5 py-1 rounded-xl bg-emerald-600 text-white text-[11px] font-black flex items-center gap-1 border border-black shadow-[1px_1px_0px_#000]">
                              <Check className="w-3.5 h-3.5 stroke-[3]" />
                              <span>Обрано</span>
                            </span>
                          ) : (
                            <button
                              type="button"
                              onClick={(e) => {
                                e.stopPropagation();
                                switchMatchPartnerToy(activeMatch.id, t.id);
                              }}
                              className="px-2.5 py-1 rounded-xl bg-[#F6C12C] hover:bg-[#eab320] text-black text-[11px] font-black border border-black shadow-[2px_2px_0px_#000] active:translate-x-0.5 active:translate-y-0.5 transition-all"
                            >
                              Обрати цю ⮂
                            </button>
                          )}
                        </div>
                      </div>
                    );
                  })}
                </div>
              </div>
            )}
          </div>
        )}
      </div>

      {/* Toy Detail Modal */}
      <ToyDetailModal
        toy={selectedToyForModal}
        onClose={() => setSelectedToyForModal(null)}
        onInitiateSwap={() => {
          setSelectedToyForModal(null);
          handleConfirmAndGoToChat();
        }}
        onEditToy={(toyToEdit) => {
          setSelectedToyForModal(null);
          setEditingToy(toyToEdit);
        }}
      />

      {/* Edit Toy Modal */}
      <EditToyModal
        toy={editingToy}
        onClose={() => setEditingToy(null)}
      />
    </div>
  );
};
