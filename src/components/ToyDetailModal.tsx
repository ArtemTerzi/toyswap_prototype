import React, { useState } from 'react';
import {
  X,
  MapPin,
  Star,
  ArrowRightLeft,
  Sparkles,
  Pencil,
  User as UserIcon,
  AlertCircle,
  CheckCircle2,
  PlusCircle,
  HelpCircle,
  Layers,
  ChevronLeft,
  ChevronRight,
  Camera,
} from 'lucide-react';
import { Toy } from '../types';
import { CATEGORY_LABELS, CONDITION_LABELS } from '../data/mockData';
import { useApp } from '../context/AppContext';

interface ToyDetailModalProps {
  toy: Toy | null;
  onClose: () => void;
  onInitiateSwap?: (toy: Toy) => void;
  onEditToy?: (toy: Toy) => void;
}

export const ToyDetailModal: React.FC<ToyDetailModalProps> = ({
  toy,
  onClose,
  onInitiateSwap,
  onEditToy,
}) => {
  const {
    allUsers,
    currentUser,
    openUserProfile,
    setActiveScreen,
    toys,
    wishlists,
    matches,
    initiateSwapWithToy,
    setActiveMatchId,
  } = useApp();

  const [activePhotoIdx, setActivePhotoIdx] = useState<number>(0);
  const [selectedOfferedToyId, setSelectedOfferedToyId] = useState<string>('');

  // Active toys of the current user on their shelf
  const myActiveToys = toys.filter(
    (t) => t.user_id === currentUser.id && t.status === 'active'
  );

  // Partner's wishlist
  const ownerWishlist = toy
    ? wishlists.find((w) => w.user_id === toy.user_id)
    : undefined;

  // Identify partner wishlist preferences
  const ownerDesiredCats = ownerWishlist?.desired_categories || [];
  const ownerDesiredAges = ownerWishlist?.desired_age_groups || [];

  // Find eligible toys from current user's shelf that satisfy owner's wishlist
  const directMatchingToys = myActiveToys.filter((myToy) => {
    const catMatch =
      !ownerDesiredCats.length || ownerDesiredCats.includes(myToy.category);
    const ageMatch =
      !ownerDesiredAges.length ||
      ownerDesiredAges.includes(myToy.target_age_group);
    return catMatch && ageMatch;
  });

  const partialMatchingToys = myActiveToys.filter((myToy) => {
    if (directMatchingToys.some((d) => d.id === myToy.id)) return false;
    const catMatch = ownerDesiredCats.includes(myToy.category);
    const ageMatch = ownerDesiredAges.includes(myToy.target_age_group);
    return catMatch || ageMatch;
  });

  const eligibleToys =
    directMatchingToys.length > 0 ? directMatchingToys : partialMatchingToys;

  // Reset active photo index and selected offered toy when toy changes
  React.useEffect(() => {
    if (toy) {
      setActivePhotoIdx(0);
      setSelectedOfferedToyId(eligibleToys[0]?.id || myActiveToys[0]?.id || '');
    }
  }, [toy?.id]);

  if (!toy) return null;

  const owner = allUsers.find((u) => u.id === toy.user_id) || allUsers[0];
  const isMine = toy.user_id === currentUser.id;
  const condition = CONDITION_LABELS[toy.condition];

  // Current user's wishlist
  const myWishlist = wishlists.find((w) => w.user_id === currentUser.id);

  // Check if there is already an active match involving this toy and current user
  const existingMatch = matches.find(
    (m) =>
      ((m.user_1_id === currentUser.id &&
        (m.toy_2_id === toy.id || m.toy_1_id === toy.id)) ||
        (m.user_2_id === currentUser.id &&
          (m.toy_1_id === toy.id || m.toy_2_id === toy.id))) &&
      m.status !== 'declined'
  );

  // If match already exists, get the paired toy
  const myMatchedToyId = existingMatch
    ? existingMatch.user_1_id === currentUser.id
      ? existingMatch.toy_1_id
      : existingMatch.toy_2_id
    : null;
  const myMatchedToy = myMatchedToyId
    ? toys.find((t) => t.id === myMatchedToyId)
    : null;

  // Swap eligibility state
  const hasEligibleToy = eligibleToys.length > 0 || Boolean(existingMatch);
  const hasNoToysAtAll = myActiveToys.length === 0;

  // Owner's preferences formatted readable
  const ownerCatsText =
    ownerDesiredCats.length > 0
      ? ownerDesiredCats.map((c) => CATEGORY_LABELS[c] || c).join(', ')
      : 'Будь-які категорії';
  const ownerAgesText =
    ownerDesiredAges.length > 0
      ? `${ownerDesiredAges.join(', ')} р.`
      : 'Будь-який вік';

  const handleConfirmSwap = () => {
    if (existingMatch) {
      setActiveMatchId(existingMatch.id);
      setActiveScreen('matches');
      onClose();
      return;
    }

    if (selectedOfferedToyId) {
      if (onInitiateSwap) {
        onInitiateSwap(toy);
      } else {
        const matchId = initiateSwapWithToy(toy.id, selectedOfferedToyId);
        if (matchId) {
          setActiveMatchId(matchId);
        }
        setActiveScreen('matches');
      }
      onClose();
    }
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-4 bg-black/65 backdrop-blur-xs animate-in fade-in duration-150">
      <div className="bg-[#FBF8F1] rounded-3xl border-2 border-black max-w-xl w-full max-h-[92vh] overflow-y-auto custom-scrollbar shadow-[8px_8px_0px_#000] relative animate-in zoom-in-95 duration-150 p-5 sm:p-6 space-y-5">
        {/* Close Button */}
        <button
          onClick={onClose}
          className="absolute top-4 right-4 z-10 w-9 h-9 rounded-full bg-white border-2 border-black flex items-center justify-center hover:bg-slate-100 text-black shadow-[2px_2px_0px_#000] btn-keyboard"
          aria-label="Закрити"
        >
          <X className="w-5 h-5 stroke-[2.5]" />
        </button>

        {/* Toy Image Container with Badges */}
        <div className="space-y-2">
          <div className="relative w-full aspect-[4/3] rounded-2xl border-2 border-black overflow-hidden bg-white shadow-[3px_3px_0px_#000] group">
            <img
              src={toy.photos[activePhotoIdx] || toy.photos[0]}
              alt={toy.title}
              className="w-full h-full object-cover transition-all duration-200"
            />
            <div className="absolute top-3 left-3 bg-[#F6C12C] text-black text-xs font-black px-3 py-1 rounded-full border-2 border-black shadow-[1px_1px_0px_#000]">
              {CATEGORY_LABELS[toy.category] || toy.category}
            </div>
            <div className="absolute top-3 right-14 bg-white text-black text-xs font-black px-3 py-1 rounded-full border-2 border-black shadow-[1px_1px_0px_#000]">
              Бартер 0 грн
            </div>
            <div className="absolute bottom-3 left-3 bg-black/85 text-white text-xs font-bold px-3 py-1 rounded-lg backdrop-blur-xs">
              Вік: {toy.target_age_group} років
            </div>

            {toy.photos.length > 1 && (
              <>
                <div className="absolute bottom-3 right-3 bg-black/85 text-white text-[11px] font-black px-2.5 py-1 rounded-lg backdrop-blur-xs flex items-center gap-1.5">
                  <Camera className="w-3.5 h-3.5" />
                  <span>
                    {activePhotoIdx + 1} з {toy.photos.length}
                  </span>
                </div>

                <button
                  type="button"
                  onClick={() =>
                    setActivePhotoIdx((prev) =>
                      prev > 0 ? prev - 1 : toy.photos.length - 1
                    )
                  }
                  className="absolute left-2.5 top-1/2 -translate-y-1/2 w-8 h-8 rounded-full bg-white/90 hover:bg-white border-2 border-black flex items-center justify-center text-black shadow-[2px_2px_0px_#000] btn-keyboard"
                  aria-label="Попереднє фото"
                >
                  <ChevronLeft className="w-4 h-4 stroke-[3]" />
                </button>
                <button
                  type="button"
                  onClick={() =>
                    setActivePhotoIdx((prev) =>
                      prev < toy.photos.length - 1 ? prev + 1 : 0
                    )
                  }
                  className="absolute right-2.5 top-1/2 -translate-y-1/2 w-8 h-8 rounded-full bg-white/90 hover:bg-white border-2 border-black flex items-center justify-center text-black shadow-[2px_2px_0px_#000] btn-keyboard"
                  aria-label="Наступне фото"
                >
                  <ChevronRight className="w-4 h-4 stroke-[3]" />
                </button>
              </>
            )}
          </div>

          {/* Thumbnails row if multiple photos */}
          {toy.photos.length > 1 && (
            <div className="flex items-center gap-2 overflow-x-auto pb-1 scrollbar-none">
              {toy.photos.map((p, idx) => (
                <button
                  key={idx}
                  type="button"
                  onClick={() => setActivePhotoIdx(idx)}
                  className={`shrink-0 w-14 h-14 rounded-xl border-2 overflow-hidden transition-all ${
                    activePhotoIdx === idx
                      ? 'border-black ring-2 ring-[#DE3178] shadow-[2px_2px_0px_#000]'
                      : 'border-black/40 opacity-70 hover:opacity-100 hover:border-black'
                  }`}
                >
                  <img src={p} alt="" className="w-full h-full object-cover" />
                </button>
              ))}
            </div>
          )}
        </div>

        {/* Title & Basic Info */}
        <div className="space-y-1.5">
          <div className="flex items-center justify-between gap-2">
            <span className="text-[11px] font-black uppercase tracking-wider text-slate-500">
              КАРТКА ІГРАШКИ
            </span>
            <span className="text-xs font-black px-2.5 py-0.5 rounded-full bg-[#DCF3E5] border border-black text-emerald-900">
              {condition?.label || 'Відмінний стан'}
            </span>
          </div>
          <h2 className="text-xl sm:text-2xl font-black text-black leading-tight">
            {toy.title}
          </h2>
        </div>

        {/* Description & Characteristics */}
        <div className="bg-white rounded-2xl border-2 border-black p-4 shadow-[3px_3px_0px_#000] space-y-3">
          <h3 className="text-xs font-black uppercase tracking-wider text-black">
            Опис та комплектність
          </h3>
          <p className="text-xs sm:text-sm font-medium text-slate-800 leading-relaxed">
            {toy.defects_description ||
              'Іграшка чиста, всі деталі на місці, без дефектів і пошкоджень.'}
          </p>

          <div className="grid grid-cols-2 gap-2 pt-2 border-t border-black/10 text-xs">
            <div className="bg-[#FEE2EE] p-2.5 rounded-xl border border-black">
              <span className="text-[10px] font-black text-slate-600 block">
                СТАН
              </span>
              <span className="font-bold text-black">
                {condition?.desc || 'Гарний стан'}
              </span>
            </div>
            <div className="bg-[#DCF0FA] p-2.5 rounded-xl border border-black">
              <span className="text-[10px] font-black text-slate-600 block">
                КАТЕГОРІЯ
              </span>
              <span className="font-bold text-black line-clamp-1">
                {CATEGORY_LABELS[toy.category]}
              </span>
            </div>
          </div>
        </div>

        {/* Owner Information */}
        <div className="bg-white rounded-2xl border-2 border-black p-4 shadow-[3px_3px_0px_#000] flex flex-col sm:flex-row sm:items-center justify-between gap-3">
          <button
            type="button"
            onClick={() => {
              onClose();
              openUserProfile(owner.id);
            }}
            className="flex items-center gap-3 text-left group/author hover:opacity-85 transition-opacity"
            title="Переглянути профіль та відгуки власника"
          >
            <div className="w-11 h-11 rounded-full bg-[#38BDF8] border-2 border-black flex items-center justify-center font-black text-base text-black shadow-[1px_1px_0px_#000]">
              {owner.full_name.charAt(0)}
            </div>
            <div>
              <div className="text-sm font-black text-black group-hover/author:text-[#DE3178] transition-colors flex items-center gap-1.5">
                <span>{owner.full_name}</span>
                {isMine && (
                  <span className="text-[10px] font-black px-1.5 py-0.5 bg-[#F6C12C] rounded border border-black">
                    Ваша іграшка
                  </span>
                )}
              </div>
              <div className="text-xs font-bold text-slate-600 flex items-center gap-1.5 mt-0.5">
                <span className="flex items-center gap-0.5 text-amber-600">
                  <Star className="w-3.5 h-3.5 fill-amber-400 text-amber-500" />
                  {owner.rating_avg}
                </span>
                <span>•</span>
                <span>{owner.deals_completed} обмінів</span>
                <span>•</span>
                <span className="flex items-center gap-0.5 text-slate-500">
                  <MapPin className="w-3 h-3" />
                  {owner.city}, {owner.district || 'Київ'}
                </span>
              </div>
            </div>
          </button>

          <button
            type="button"
            onClick={() => {
              onClose();
              openUserProfile(owner.id);
            }}
            className="px-3 py-1.5 self-start sm:self-auto rounded-xl bg-slate-100 hover:bg-slate-200 text-black text-xs font-black border border-black flex items-center gap-1 transition-colors btn-keyboard"
          >
            <UserIcon className="w-3 h-3" />
            <span>Профіль</span>
          </button>
        </div>

        {/* ─── SPECIFIC MATCH ANALYSIS & STATUS SECTION ─── */}
        {!isMine && (
          <div className="rounded-2xl border-2 border-black p-4 space-y-3 transition-all bg-white shadow-[3px_3px_0px_#000]">
            <div className="flex items-center justify-between">
              <span className="text-xs font-black uppercase tracking-wider text-black flex items-center gap-1.5">
                <ArrowRightLeft className="w-4 h-4 text-[#DE3178]" />
                <span>Аналіз взаємного збігу</span>
              </span>
              {existingMatch ? (
                <span className="text-[10px] font-black px-2 py-0.5 rounded-full bg-[#DCF3E5] border border-black text-emerald-950 flex items-center gap-1">
                  <CheckCircle2 className="w-3 h-3 text-emerald-600" />
                  <span>Активний збіг</span>
                </span>
              ) : hasEligibleToy ? (
                <span className="text-[10px] font-black px-2 py-0.5 rounded-full bg-[#DCF0FA] border border-black text-sky-950 flex items-center gap-1">
                  <Sparkles className="w-3 h-3 text-sky-600" />
                  <span>Обмін можливий</span>
                </span>
              ) : (
                <span className="text-[10px] font-black px-2 py-0.5 rounded-full bg-[#FEE2EE] border border-black text-[#DE3178] flex items-center gap-1">
                  <AlertCircle className="w-3 h-3" />
                  <span>Умови не збігаються</span>
                </span>
              )}
            </div>

            {/* Owner Wishlist Requirement Hint */}
            <div className="text-xs bg-[#FBF8F1] p-2.5 rounded-xl border border-black/20 space-y-1">
              <div className="flex items-center gap-1.5 text-slate-700 font-bold">
                <span className="text-[10px] uppercase font-black text-slate-500">
                  Побажання {owner.full_name.split(' ')[0]}:
                </span>
                <span className="text-black font-extrabold">{ownerCatsText}</span>
              </div>
              <div className="text-[11px] text-slate-600 font-medium">
                Бажаний вік для обміну: <span className="font-bold text-black">{ownerAgesText}</span>
              </div>
            </div>

            {/* Case 1: Already has an active match */}
            {existingMatch && myMatchedToy && (
              <div className="bg-[#DCF3E5] p-3 rounded-xl border-2 border-black space-y-2">
                <div className="flex items-center justify-between text-xs font-black text-emerald-950">
                  <span>🎉 У вас вже є збіг на цю іграшку!</span>
                  <span className="bg-emerald-200 px-2 py-0.5 rounded-md border border-black text-[10px]">
                    98% сумісність
                  </span>
                </div>
                <div className="text-xs text-slate-800 font-medium flex items-center justify-between gap-2 pt-1 border-t border-black/10">
                  <div className="flex items-center gap-2">
                    <img
                      src={myMatchedToy.photos[0]}
                      alt={myMatchedToy.title}
                      className="w-10 h-10 object-cover rounded-lg border border-black"
                    />
                    <div>
                      <div className="text-[10px] font-black text-slate-600">
                        Ваша іграшка з полички:
                      </div>
                      <div className="font-black text-black line-clamp-1">
                        {myMatchedToy.title}
                      </div>
                    </div>
                  </div>
                  <ArrowRightLeft className="w-4 h-4 text-emerald-700 shrink-0" />
                </div>
              </div>
            )}

            {/* Case 2: No active match yet, but eligible toys exist */}
            {!existingMatch && hasEligibleToy && (
              <div className="space-y-2.5">
                <p className="text-xs font-bold text-slate-700 leading-snug">
                  ✨ На вашій поличці є іграшка, яка відповідає побажанням власника! Оберіть, що ви готові запропонувати:
                </p>

                {eligibleToys.length === 1 ? (
                  <div className="flex items-center gap-2.5 p-2 bg-[#FEE2EE] rounded-xl border-2 border-black">
                    <img
                      src={eligibleToys[0].photos[0]}
                      alt={eligibleToys[0].title}
                      className="w-11 h-11 object-cover rounded-lg border border-black shrink-0"
                    />
                    <div className="min-w-0 flex-1">
                      <span className="text-[10px] font-black text-[#DE3178] uppercase block">
                        Ваша пропозиція для обміну:
                      </span>
                      <span className="text-xs font-black text-black truncate block">
                        {eligibleToys[0].title}
                      </span>
                      <span className="text-[10px] text-slate-600 font-bold block">
                        {CATEGORY_LABELS[eligibleToys[0].category]} • Вік {eligibleToys[0].target_age_group} р.
                      </span>
                    </div>
                  </div>
                ) : (
                  <div className="space-y-1.5">
                    <label className="text-[11px] font-black text-black block">
                      Оберіть вашу іграшку для пропозиції ({eligibleToys.length} підходящих):
                    </label>
                    <select
                      value={selectedOfferedToyId}
                      onChange={(e) => setSelectedOfferedToyId(e.target.value)}
                      className="w-full p-2.5 bg-white border-2 border-black rounded-xl text-xs font-bold text-black focus:outline-none shadow-[2px_2px_0px_#000]"
                    >
                      {eligibleToys.map((t) => (
                        <option key={t.id} value={t.id}>
                          {t.title} ({CATEGORY_LABELS[t.category]} • {t.target_age_group} р.)
                        </option>
                      ))}
                    </select>
                  </div>
                )}
              </div>
            )}

            {/* Case 3: No toys on shelf at all */}
            {!existingMatch && hasNoToysAtAll && (
              <div className="bg-[#FEF3C7] p-3.5 rounded-xl border-2 border-black space-y-2">
                <div className="flex items-start gap-2">
                  <AlertCircle className="w-4 h-4 text-amber-700 shrink-0 mt-0.5" />
                  <div className="space-y-1">
                    <div className="text-xs font-black text-amber-950">
                      Ваша поличка наразі порожня
                    </div>
                    <p className="text-[11px] text-amber-900 font-medium leading-relaxed">
                      У ToySwap діє принцип безгрошового 1-до-1 бартеру. Щоб запропонувати обмін, додайте хоча б одну іграшку, якою ваша дитина вже не грається.
                    </p>
                  </div>
                </div>
                <button
                  type="button"
                  onClick={() => {
                    onClose();
                    setActiveScreen('add_toy');
                  }}
                  className="w-full py-2 rounded-xl bg-[#F6C12C] hover:bg-[#eab320] text-black text-xs font-black border border-black flex items-center justify-center gap-1.5 btn-keyboard"
                >
                  <PlusCircle className="w-3.5 h-3.5 stroke-[2.5]" />
                  <span>Додати першу іграшку на поличку</span>
                </button>
              </div>
            )}

            {/* Case 4: Has toys, but none satisfy conditions */}
            {!existingMatch && !hasNoToysAtAll && !hasEligibleToy && (
              <div className="bg-[#FFF1F2] p-3.5 rounded-xl border-2 border-black space-y-2">
                <div className="flex items-start gap-2">
                  <AlertCircle className="w-4 h-4 text-[#DE3178] shrink-0 mt-0.5" />
                  <div className="space-y-1">
                    <div className="text-xs font-black text-[#DE3178]">
                      Умови обміну наразі не збігаються
                    </div>
                    <p className="text-[11px] text-slate-700 font-medium leading-relaxed">
                      Власник шукає: <span className="font-black text-black">{ownerCatsText}</span> (вік {ownerAgesText}).
                      Серед ваших {myActiveToys.length} іграшок на поличці поки немає такої, що задовольняє ці побажання.
                    </p>
                  </div>
                </div>
                <div className="flex gap-2 pt-1">
                  <button
                    type="button"
                    onClick={() => {
                      onClose();
                      setActiveScreen('add_toy');
                    }}
                    className="flex-1 py-2 rounded-xl bg-white hover:bg-slate-50 text-black text-[11px] font-black border border-black flex items-center justify-center gap-1 btn-keyboard"
                  >
                    <PlusCircle className="w-3 h-3 stroke-[2.5]" />
                    <span>Додати підходящу іграшку</span>
                  </button>
                  <button
                    type="button"
                    onClick={() => {
                      onClose();
                      setActiveScreen('my_toys');
                    }}
                    className="px-3 py-2 rounded-xl bg-white hover:bg-slate-50 text-black text-[11px] font-black border border-black flex items-center justify-center gap-1 btn-keyboard"
                  >
                    <Layers className="w-3 h-3" />
                    <span>Поличка ({myActiveToys.length})</span>
                  </button>
                </div>
              </div>
            )}
          </div>
        )}

        {/* ─── ACTION BUTTONS (Tactile Keyboard Press) ─── */}
        <div className="flex flex-col sm:flex-row gap-3 pt-2">
          {/* Close secondary button */}
          <button
            type="button"
            onClick={onClose}
            className="sm:w-32 py-3 rounded-xl bg-white hover:bg-slate-50 border-2 border-black text-xs font-black text-black btn-keyboard"
          >
            Закрити
          </button>

          {/* Primary Action Button */}
          {isMine ? (
            <button
              type="button"
              onClick={() => {
                if (onEditToy) {
                  onEditToy(toy);
                } else {
                  onClose();
                  setActiveScreen('my_toys');
                }
              }}
              className="flex-1 py-3 rounded-xl bg-[#F6C12C] hover:bg-[#e4b025] text-black text-xs sm:text-sm font-black border-2 border-black flex items-center justify-center gap-2 btn-keyboard"
            >
              <Pencil className="w-4 h-4 stroke-[2.5]" />
              <span>Змінити параметри на поличці</span>
            </button>
          ) : existingMatch ? (
            <button
              type="button"
              onClick={handleConfirmSwap}
              className="flex-1 py-3 rounded-xl bg-[#DE3178] hover:bg-[#C92268] text-white text-xs sm:text-sm font-black border-2 border-black flex items-center justify-center gap-2 btn-keyboard"
            >
              <ArrowRightLeft className="w-4 h-4 stroke-[2.5]" />
              <span>Перейти до взаємного збігу ⮂</span>
            </button>
          ) : hasEligibleToy ? (
            <button
              type="button"
              onClick={handleConfirmSwap}
              className="flex-1 py-3 rounded-xl bg-[#DE3178] hover:bg-[#C92268] text-white text-xs sm:text-sm font-black border-2 border-black flex items-center justify-center gap-2 btn-keyboard"
            >
              <ArrowRightLeft className="w-4 h-4 stroke-[2.5]" />
              <span>Запропонувати обмін ⮂</span>
            </button>
          ) : (
            <button
              type="button"
              disabled
              title="На вашій поличці немає іграшки, яка відповідає умовам обміну власника"
              className="flex-1 py-3 rounded-xl bg-slate-200 text-slate-500 text-xs sm:text-sm font-black border-2 border-slate-400 flex items-center justify-center gap-2 btn-keyboard cursor-not-allowed"
            >
              <ArrowRightLeft className="w-4 h-4 stroke-[2]" />
              <span>Обмін поки недоступний</span>
            </button>
          )}
        </div>
      </div>
    </div>
  );
};
