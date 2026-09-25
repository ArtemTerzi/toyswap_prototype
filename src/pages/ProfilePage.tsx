import React, { useState } from 'react';
import { useApp } from '../context/AppContext';
import {
  Star,
  Package,
  MapPin,
  ArrowRightLeft,
  ArrowLeft,
  Pencil,
  Eye,
  CheckCircle2,
  Trophy,
  Gift,
  Sparkles,
  Heart,
  Check,
  ArrowRight,
  Crown,
} from 'lucide-react';
import { CATEGORY_LABELS } from '../data/mockData';
import { Toy } from '../types';
import { ToyDetailModal } from '../components/ToyDetailModal';
import { EditToyModal } from '../components/EditToyModal';
import { AchievementsModal } from '../components/AchievementsModal';
import { SwapCoin } from '../components/SwapCoin';

export const ProfilePage: React.FC = () => {
  const {
    currentUser,
    allUsers,
    setCurrentUserId,
    viewingUserId,
    setViewingUserId,
    toys,
    reviews,
    setActiveScreen,
    achievements,
    claimAchievement,
    openPremiumPrompt,
  } = useApp();

  // Selected toy for detail or edit modals
  const [selectedToyForModal, setSelectedToyForModal] = useState<Toy | null>(null);
  const [editingToy, setEditingToy] = useState<Toy | null>(null);
  const [isAchievementsModalOpen, setIsAchievementsModalOpen] = useState<boolean>(false);

  // Target user: if viewingUserId is set, show that user, otherwise show currentUser
  const displayedUser =
    (viewingUserId && allUsers.find((u) => u.id === viewingUserId)) || currentUser;
  const isViewingSelf = displayedUser.id === currentUser.id;

  const userToys = toys.filter((t) => t.user_id === displayedUser.id);
  const userReviews = reviews.filter((r) => r.reviewed_user_id === displayedUser.id);

  return (
    <div className="py-6 sm:py-10 max-w-2xl mx-auto space-y-6 pb-20">
      {/* Navigation Header / Back Button when viewing someone else */}
      {!isViewingSelf && (
        <div className="flex items-center justify-between">
          <button
            onClick={() => setViewingUserId(null)}
            className="inline-flex items-center gap-2 px-4 py-2 rounded-xl bg-white hover:bg-slate-50 border-2 border-black text-xs font-black text-black shadow-[2px_2px_0px_#000] active:translate-x-0.5 active:translate-y-0.5 transition-all"
          >
            <ArrowLeft className="w-4 h-4 stroke-[2.5]" />
            <span>Повернутися до мого профілю</span>
          </button>
          <span className="text-xs font-black px-3 py-1 rounded-full bg-[#DCF0FA] border border-black text-sky-950">
            Перегляд автора
          </span>
        </div>
      )}

      {/* Profile Card */}
      <div className="bg-white rounded-3xl border-2 border-black p-6 sm:p-8 shadow-[6px_6px_0px_#000] relative">
        <div className="flex flex-wrap items-start justify-between gap-4">
          <div className="flex items-center gap-4">
            <div className="w-16 h-16 rounded-full bg-[#F6C12C] border-2 border-black flex items-center justify-center font-black text-2xl text-black shadow-[2px_2px_0px_#000]">
              {displayedUser.full_name.charAt(0)}
            </div>
            <div>
              <div className="flex items-center gap-2">
                <h1 className="text-xl sm:text-2xl font-black text-black leading-tight">
                  {displayedUser.full_name}
                </h1>
                {displayedUser.is_premium && (
                  <span className="text-[10px] font-black px-2 py-0.5 bg-gradient-to-r from-amber-400 to-yellow-300 rounded-full border border-black text-black flex items-center gap-1 shadow-xs">
                    <Crown className="w-3 h-3 fill-amber-300" />
                    <span>Premium</span>
                  </span>
                )}
                {isViewingSelf && (
                  <span className="text-[10px] font-black px-2 py-0.5 bg-[#FEE2EE] rounded-full border border-black text-[#DE3178]">
                    Це ви
                  </span>
                )}
              </div>
              <p className="text-xs font-bold text-slate-600 flex items-center gap-1 mt-0.5">
                <MapPin className="w-3.5 h-3.5 text-slate-500" />
                <span>{displayedUser.city}, {displayedUser.district || 'Київ'}</span>
              </p>
              <div className="text-[11px] font-black text-black bg-[#FEE2EE] border border-black px-2.5 py-0.5 rounded-full inline-block mt-1.5">
                Дитина: {displayedUser.child_name || `${displayedUser.child_age} роки`}
              </div>
            </div>
          </div>

          <div className="text-right">
            <div className="flex items-center gap-1 text-amber-500 font-black text-xl justify-end">
              <Star className="w-5 h-5 fill-amber-400 text-amber-500" />
              <span className="text-black font-black">{displayedUser.rating_avg}</span>
            </div>
            <span className="text-[11px] font-bold text-slate-500 block">
              Рейтинг довіри
            </span>
          </div>
        </div>

        {/* User Stats Grid */}
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 mt-6 pt-5 border-t-2 border-black/10">
          <div className="bg-[#DCF3E5] rounded-2xl border-2 border-black p-3 text-center shadow-[2px_2px_0px_#000]">
            <span className="text-2xl font-black text-black block tabular-nums">
              {displayedUser.deals_completed}
            </span>
            <span className="text-[11px] font-bold text-slate-700">Успішних обмінів</span>
          </div>
          <div className="bg-[#DCF0FA] rounded-2xl border-2 border-black p-3 text-center shadow-[2px_2px_0px_#000]">
            <span className="text-2xl font-black text-black block tabular-nums">
              {userToys.length}
            </span>
            <span className="text-[11px] font-bold text-slate-700">Активних іграшок</span>
          </div>
          <div className="bg-[#FFF8E7] rounded-2xl border-2 border-black p-3 text-center shadow-[2px_2px_0px_#000]">
            <span className="text-2xl font-black text-black block tabular-nums flex items-center justify-center gap-1.5">
              <SwapCoin size="md" /> {displayedUser.swapyky_balance || 0}
            </span>
            <span className="text-[11px] font-bold text-slate-700">Баланс (= {displayedUser.swapyky_balance || 0} ₴)</span>
          </div>
          <div className="bg-[#FEE2EE] rounded-2xl border-2 border-black p-3 text-center shadow-[2px_2px_0px_#000]">
            <span className="text-2xl font-black text-[#DE3178] block tabular-nums">
              ❤️ {displayedUser.donated_to_charity_count || 0}
            </span>
            <span className="text-[11px] font-bold text-slate-700">Благодійність</span>
          </div>
        </div>

        {/* Premium Account Tier Banner */}
        {isViewingSelf && (
          <div className="mt-4">
            {displayedUser.is_premium ? (
              <div className="p-3.5 sm:p-4 rounded-2xl bg-gradient-to-r from-amber-100 via-[#FFFDF2] to-yellow-100 border-2 border-black flex flex-wrap items-center justify-between gap-3 shadow-[2px_2px_0px_#000]">
                <div className="flex items-center gap-3">
                  <div className="w-9 h-9 rounded-xl bg-[#F6C12C] border-2 border-black flex items-center justify-center text-black shadow-xs">
                    <Crown className="w-5 h-5 fill-amber-300" />
                  </div>
                  <div>
                    <div className="text-xs font-black text-black flex items-center gap-1.5">
                      <span>ToySwap Premium активний</span>
                      <span className="px-1.5 py-0.2 bg-emerald-100 text-emerald-800 text-[10px] font-black rounded border border-emerald-300">
                        {displayedUser.premium_plan === 'monthly' ? '2$ / місяць' : '20$ / рік'}
                      </span>
                    </div>
                    <div className="text-[11px] text-slate-600 font-medium">
                      Вам доступні преміум-фільтри точності (радіус &lt; 2 км, рейтинг 5.0 ⭐, стан «Як новий»)
                    </div>
                  </div>
                </div>
                <button
                  type="button"
                  onClick={() => openPremiumPrompt()}
                  className="px-3 py-1.5 rounded-xl bg-white hover:bg-slate-50 border-2 border-black text-xs font-black text-black shadow-[2px_2px_0px_#000] cursor-pointer"
                >
                  Керувати
                </button>
              </div>
            ) : (
              <div className="p-3.5 sm:p-4 rounded-2xl bg-[#FFFDF2] border-2 border-black border-dashed flex flex-wrap items-center justify-between gap-3">
                <div className="flex items-center gap-3">
                  <div className="w-9 h-9 rounded-xl bg-amber-100 border border-amber-300 flex items-center justify-center text-amber-800">
                    <Crown className="w-5 h-5 text-amber-600" />
                  </div>
                  <div>
                    <div className="text-xs font-black text-black">
                      Базовий акаунт
                    </div>
                    <div className="text-[11px] text-slate-600 font-medium">
                      Преміум-підписка від 2$/міс або 20$/рік (замість <span className="line-through">24$</span>) для надточності
                    </div>
                  </div>
                </div>
                <button
                  type="button"
                  onClick={() => openPremiumPrompt('Преміум-підписка')}
                  className="px-3.5 py-1.5 rounded-xl bg-[#F6C12C] hover:bg-[#eab320] border-2 border-black text-xs font-black text-black shadow-[2px_2px_0px_#000] flex items-center gap-1.5 cursor-pointer active:translate-x-0.5 active:translate-y-0.5 transition-all"
                >
                  <Crown className="w-3.5 h-3.5" />
                  <span>Отримати Premium (від 2$)</span>
                </button>
              </div>
            )}
          </div>
        )}

        {/* Quick Partner CTA if viewing self */}
        {isViewingSelf && (
          <div className="mt-4 pt-3 border-t border-black/10 flex flex-wrap items-center justify-between gap-3">
            <div className="text-xs font-bold text-slate-700 flex items-center gap-1 flex-wrap">
              <span>Використовуйте свій баланс</span>
              <span className="font-black text-[#DE3178] inline-flex items-center gap-1">
                {currentUser.swapyky_balance || 0}
                <SwapCoin size="xs" />
              </span>
              <span>для покупок у партнерів:</span>
            </div>
            <button
              type="button"
              onClick={() => setActiveScreen('partners')}
              className="px-4 py-2 rounded-xl bg-[#DE3178] hover:bg-[#C92268] text-white text-xs font-black border-2 border-black shadow-[2px_2px_0px_#000] btn-keyboard inline-flex items-center gap-1.5"
            >
              <Gift className="w-4 h-4" />
              <span>Магазин партнерів 🎁</span>
              <ArrowRight className="w-3.5 h-3.5 stroke-[3]" />
            </button>
          </div>
        )}
      </div>

      {/* Interactive Achievements Block (Incentive to swap!) */}
      {isViewingSelf && (
        <div className="bg-white rounded-3xl border-2 border-black p-5 sm:p-6 shadow-[4px_4px_0px_#000] space-y-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2">
              <div className="w-8 h-8 rounded-xl bg-[#F6C12C] border-2 border-black flex items-center justify-center text-base">
                🏆
              </div>
              <div>
                <h3 className="text-base font-black text-black">Ваші ачівки та винагороди</h3>
                <p className="text-[11px] font-medium text-slate-600">
                  Здійснюйте обміни, публікуйте іграшки та отримуйте монети на баланс!
                </p>
              </div>
            </div>

            <button
              type="button"
              onClick={() => setIsAchievementsModalOpen(true)}
              className="px-3 py-1.5 rounded-xl bg-slate-100 hover:bg-slate-200 text-black text-xs font-black border border-black btn-keyboard"
            >
              Всі ачівки ({achievements.length})
            </button>
          </div>

          {/* Quick list of achievements */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            {achievements.slice(0, 4).map((ach) => {
              const isClaimable = ach.is_unlocked && !ach.is_claimed;
              return (
                <div
                  key={ach.id}
                  className={`p-3 rounded-2xl border-2 border-black flex items-center justify-between gap-2.5 transition-all ${
                    ach.is_claimed
                      ? 'bg-[#DCF3E5]/50'
                      : isClaimable
                      ? 'bg-[#FFF8E7] shadow-[2px_2px_0px_#000]'
                      : 'bg-white'
                  }`}
                >
                  <div className="flex items-center gap-2.5 min-w-0">
                    <span className="text-2xl shrink-0">{ach.icon}</span>
                    <div className="min-w-0">
                      <div className="text-xs font-black text-black truncate">{ach.title}</div>
                      <div className="text-[10px] text-slate-500 font-bold flex items-center gap-1">
                        <span>+{ach.reward_swapyky}</span>
                        <SwapCoin size="xs" />
                        <span>• {ach.current_progress}/{ach.target_progress}</span>
                      </div>
                    </div>
                  </div>

                  {ach.is_claimed ? (
                    <span className="px-2 py-0.5 rounded-lg bg-[#DCF3E5] border border-black text-[10px] font-black text-emerald-950 flex items-center gap-0.5">
                      <Check className="w-3 h-3 stroke-[3]" />
                      <span>Отримано</span>
                    </span>
                  ) : isClaimable ? (
                    <button
                      type="button"
                      onClick={() => claimAchievement(ach.id)}
                      className="px-2.5 py-1 rounded-xl bg-[#DE3178] hover:bg-[#C92268] text-white text-[10px] font-black border border-black shadow-xs btn-keyboard shrink-0 flex items-center gap-1 animate-pulse"
                    >
                      <Sparkles className="w-3 h-3 text-[#F6C12C] fill-[#F6C12C]" />
                      <span>Забрати</span>
                    </button>
                  ) : (
                    <span className="text-[10px] font-bold text-slate-400">
                      У процесі
                    </span>
                  )}
                </div>
              );
            })}
          </div>
        </div>
      )}

      {/* Profile Switcher (Clean, allows testing any parent in the app) */}
      <div className="bg-[#DCF0FA] rounded-3xl border-2 border-black p-5 shadow-[4px_4px_0px_#000] space-y-3">
        <div className="flex items-center justify-between">
          <span className="text-xs font-black text-black uppercase tracking-wider flex items-center gap-1.5">
            <ArrowRightLeft className="w-4 h-4 text-[#DE3178]" />
            Переглянути іншого автора або перемкнути активного користувача:
          </span>
        </div>

        <div className="grid grid-cols-2 sm:grid-cols-4 gap-2.5">
          {allUsers.map((u) => {
            const isCurrentActive = currentUser.id === u.id;
            const isCurrentlyShown = displayedUser.id === u.id;
            return (
              <button
                key={u.id}
                onClick={() => {
                  setViewingUserId(u.id);
                }}
                className={`p-2.5 rounded-2xl border-2 border-black text-left transition-all ${
                  isCurrentlyShown
                    ? 'bg-[#FEE2EE] shadow-[3px_3px_0px_#000]'
                    : 'bg-white hover:bg-slate-50'
                }`}
              >
                <div className="text-xs font-black text-black line-clamp-1">{u.full_name}</div>
                <div className="text-[10px] font-bold text-slate-600 line-clamp-1">{u.district}</div>
                <div className="flex items-center justify-between mt-1 pt-1 border-t border-black/10 text-[9px] font-black">
                  <span className="text-amber-600 flex items-center gap-0.5">
                    ★ {u.rating_avg}
                  </span>
                  {isCurrentActive && (
                    <span className="text-[#DE3178]">Активний</span>
                  )}
                </div>
              </button>
            );
          })}
        </div>
      </div>

      {/* User's Toys */}
      <div className="space-y-3">
        <div className="flex items-center justify-between">
          <h2 className="text-base font-black text-black flex items-center gap-2">
            <Package className="w-4 h-4 text-[#DE3178]" />
            <span>
              {isViewingSelf
                ? `Моя поличка (${userToys.length})`
                : `Поличка автора (${userToys.length})`}
            </span>
          </h2>
          {isViewingSelf && (
            <div className="flex items-center gap-3">
              <button
                onClick={() => setActiveScreen('my_toys')}
                className="text-xs font-black text-slate-800 hover:text-[#DE3178] underline flex items-center gap-1"
              >
                <span>Перейти до полички</span>
              </button>
              <button
                onClick={() => setActiveScreen('add_toy')}
                className="text-xs font-black text-[#DE3178] hover:underline"
              >
                + Додати іграшку
              </button>
            </div>
          )}
        </div>

        <div className="space-y-2.5">
          {userToys.length === 0 ? (
            <div className="p-6 bg-white rounded-2xl border-2 border-black text-center text-xs font-bold text-slate-500">
              Наразі немає опублікованих іграшок.
            </div>
          ) : (
            userToys.map((toy) => (
              <div
                key={toy.id}
                onClick={() => setSelectedToyForModal(toy)}
                className="p-3.5 bg-white rounded-2xl border-2 border-black flex items-center justify-between gap-3 shadow-[2px_2px_0px_#000] cursor-pointer hover:shadow-[4px_4px_0px_#000] hover:translate-x-[-1px] hover:translate-y-[-1px] transition-all group"
              >
                <div className="flex items-center gap-3">
                  <img
                    src={toy.photos[0]}
                    alt={toy.title}
                    className="w-14 h-14 rounded-xl object-cover border border-black group-hover:scale-105 transition-transform"
                  />
                  <div>
                    <h3 className="text-xs sm:text-sm font-black text-black line-clamp-1 group-hover:text-[#DE3178] transition-colors">
                      {toy.title}
                    </h3>
                    <p className="text-[11px] font-bold text-slate-500">
                      {CATEGORY_LABELS[toy.category]} • Вік {toy.target_age_group} р.
                    </p>
                  </div>
                </div>

                <div className="flex items-center gap-2 shrink-0">
                  {isViewingSelf ? (
                    <button
                      type="button"
                      onClick={(e) => {
                        e.stopPropagation();
                        setEditingToy(toy);
                      }}
                      className="px-3 py-1.5 rounded-xl bg-[#F6C12C] hover:bg-[#eab320] text-black text-[11px] font-black btn-keyboard flex items-center gap-1"
                    >
                      <Pencil className="w-3 h-3 stroke-[2.5]" />
                      <span>Змінити</span>
                    </button>
                  ) : (
                    <span className="text-[10px] font-black px-2.5 py-1 rounded-full bg-[#DCF3E5] border border-black text-black">
                      В обміні
                    </span>
                  )}
                </div>
              </div>
            ))
          )}
        </div>
      </div>

      {/* Reviews Received */}
      <div className="space-y-3">
        <h2 className="text-base font-black text-black flex items-center gap-2">
          <Star className="w-4 h-4 fill-amber-400 text-amber-500" />
          <span>
            {isViewingSelf
              ? `Відгуки інших батьків (${userReviews.length})`
              : `Відгуки про автора (${userReviews.length})`}
          </span>
        </h2>

        <div className="space-y-3">
          {userReviews.length === 0 ? (
            <div className="p-6 bg-white rounded-2xl border-2 border-black text-center text-xs font-bold text-slate-500">
              Поки що немає відгуків.
            </div>
          ) : (
            userReviews.map((rev) => {
              const reviewer = allUsers.find((u) => u.id === rev.reviewer_id);
              return (
                <div
                  key={rev.id}
                  className="p-4 bg-white rounded-2xl border-2 border-black space-y-2.5 shadow-[3px_3px_0px_#000]"
                >
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-2">
                      <div className="w-7 h-7 rounded-full bg-[#38BDF8] border border-black flex items-center justify-center text-xs font-black text-black">
                        {reviewer?.full_name.charAt(0) || 'Б'}
                      </div>
                      <span className="text-xs font-black text-black">
                        {reviewer?.full_name || 'Батьки з Києва'}
                      </span>
                    </div>
                    <span className="text-[10px] font-bold text-slate-500">
                      {new Date(rev.created_at).toLocaleDateString('uk-UA')}
                    </span>
                  </div>

                  <div className="flex items-center gap-1">
                    {[...Array(rev.rating)].map((_, i) => (
                      <Star key={i} className="w-3.5 h-3.5 fill-[#DE3178] text-[#DE3178]" />
                    ))}
                  </div>

                  <p className="text-xs font-bold text-slate-800 leading-relaxed italic">
                    "{rev.comment}"
                  </p>

                  {rev.tags && rev.tags.length > 0 && (
                    <div className="flex flex-wrap gap-1.5 pt-1">
                      {rev.tags.map((tag, idx) => (
                        <span
                          key={idx}
                          className="px-2 py-0.5 rounded-md bg-[#DCF3E5] border border-black text-[10px] font-black text-emerald-950"
                        >
                          ✓ {tag}
                        </span>
                      ))}
                    </div>
                  )}
                </div>
              );
            })
          )}
        </div>
      </div>

      {/* Toy Detail Modal */}
      <ToyDetailModal
        toy={selectedToyForModal}
        onClose={() => setSelectedToyForModal(null)}
        onInitiateSwap={() => {
          setSelectedToyForModal(null);
          setActiveScreen('matches');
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

      {/* Achievements Modal */}
      <AchievementsModal
        isOpen={isAchievementsModalOpen}
        onClose={() => setIsAchievementsModalOpen(false)}
      />
    </div>
  );
};
