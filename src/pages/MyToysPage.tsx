import React, { useState } from 'react';
import { useApp } from '../context/AppContext';
import {
  Package,
  Plus,
  Pencil,
  Trash2,
  Eye,
  AlertTriangle,
  ArrowRightLeft,
  CheckCircle2,
  Sparkles,
  MapPin,
  Clock,
  Camera,
  Heart,
  Gift,
  Trophy,
  ArrowRight,
} from 'lucide-react';
import { CATEGORY_LABELS, CONDITION_LABELS } from '../data/mockData';
import { Toy } from '../types';
import { ToyDetailModal } from '../components/ToyDetailModal';
import { EditToyModal } from '../components/EditToyModal';
import { CharityDonationModal } from '../components/CharityDonationModal';
import { AchievementsModal } from '../components/AchievementsModal';
import { SwapCoin } from '../components/SwapCoin';

export const MyToysPage: React.FC = () => {
  const {
    currentUser,
    toys,
    deleteToy,
    setActiveScreen,
  } = useApp();

  const [selectedToyForModal, setSelectedToyForModal] = useState<Toy | null>(null);
  const [editingToy, setEditingToy] = useState<Toy | null>(null);
  const [toyToDelete, setToyToDelete] = useState<Toy | null>(null);
  const [charityToy, setCharityToy] = useState<Toy | null>(null);
  const [isAchievementsOpen, setIsAchievementsOpen] = useState<boolean>(false);

  // Filter only toys belonging to current user
  const myToys = toys.filter((t) => t.user_id === currentUser.id);

  const handleDeleteConfirm = () => {
    if (toyToDelete) {
      deleteToy(toyToDelete.id);
      setToyToDelete(null);
    }
  };

  return (
    <div className="py-6 sm:py-10 max-w-4xl mx-auto space-y-6 pb-20">
      {/* 1. Header & Quick Actions */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b-2 border-black pb-4">
        <div>
          <div className="flex items-center gap-2 mb-1">
            <span className="text-[11px] font-black uppercase tracking-wider bg-[#F6C12C] text-black px-2.5 py-0.5 rounded-full border border-black inline-block">
              Моя дитяча поличка
            </span>
            <span className="text-xs font-black text-slate-600">
              {currentUser.full_name} ({currentUser.city}, {currentUser.district})
            </span>
          </div>
          <h1 className="text-2xl sm:text-3xl font-black text-black tracking-tight flex items-center gap-2">
            <Package className="w-7 h-7 text-[#DE3178]" />
            <span>Поличка</span>
            <span className="text-sm font-black px-2.5 py-0.5 rounded-full bg-[#DCF0FA] border border-black text-sky-950">
              {myToys.length}
            </span>
          </h1>
          <p className="text-xs text-slate-600 font-medium mt-1">
            Керуйте іграшками, які виставили для чесного 1-до-1 обміну іншим батькам.
          </p>
        </div>

        <button
          onClick={() => setActiveScreen('add_toy')}
          className="self-start sm:self-auto px-5 py-2.5 rounded-2xl bg-[#DE3178] hover:bg-[#C92268] text-white text-xs sm:text-sm font-black btn-keyboard flex items-center gap-2"
        >
          <Plus className="w-4 h-4 stroke-[3]" />
          <span>+ Додати іграшку на поличку</span>
        </button>
      </div>

      {/* Balance & Partners Bar Banner */}
      <div className="bg-gradient-to-r from-[#FFF8E7] via-white to-[#FEE2EE] rounded-3xl border-2 border-black p-4 sm:p-5 shadow-[4px_4px_0px_#000] flex flex-wrap items-center justify-between gap-4">
        <div className="flex items-center gap-3">
          <SwapCoin size="2xl" />
          <div>
            <div className="text-[10px] font-bold text-slate-500 uppercase tracking-wider">
              Ваш поточний баланс
            </div>
            <div className="text-xl font-black text-black leading-none flex items-center gap-1.5 mt-0.5">
              <span>{currentUser.swapyky_balance || 0}</span>
              <SwapCoin size="sm" />
              <span className="text-xs text-slate-500 font-bold ml-1">(= {currentUser.swapyky_balance || 0} ₴)</span>
            </div>
            <div className="text-[11px] text-slate-600 font-medium mt-1 flex items-center gap-1">
              <span>Іграшки 120+ днів можна здати на благодійність та отримати +100</span>
              <SwapCoin size="xs" />
            </div>
          </div>
        </div>

        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={() => setIsAchievementsOpen(true)}
            className="px-3.5 py-2 rounded-xl bg-white hover:bg-slate-50 border-2 border-black text-xs font-black shadow-[2px_2px_0px_#000] btn-keyboard inline-flex items-center gap-1.5"
          >
            <Trophy className="w-4 h-4 text-amber-500" />
            <span>Ачівки</span>
          </button>

          <button
            type="button"
            onClick={() => setActiveScreen('partners')}
            className="px-3.5 py-2 rounded-xl bg-[#DE3178] hover:bg-[#C92268] text-white text-xs font-black border-2 border-black shadow-[2px_2px_0px_#000] btn-keyboard inline-flex items-center gap-1.5"
          >
            <Gift className="w-4 h-4" />
            <span>Витратити у партнерів</span>
            <ArrowRight className="w-3.5 h-3.5 stroke-[3]" />
          </button>
        </div>
      </div>

      {/* 2. Stats bar */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
        <div className="bg-white rounded-2xl border-2 border-black p-4 shadow-[2px_2px_0px_#000] flex items-center gap-3">
          <div className="w-10 h-10 rounded-xl bg-[#DCF0FA] border border-black flex items-center justify-center font-black text-base">
            📦
          </div>
          <div>
            <div className="text-xl font-black text-black">{myToys.length}</div>
            <div className="text-[11px] font-bold text-slate-500">Всього іграшок на полиці</div>
          </div>
        </div>

        <div className="bg-white rounded-2xl border-2 border-black p-4 shadow-[2px_2px_0px_#000] flex items-center gap-3">
          <div className="w-10 h-10 rounded-xl bg-[#DCF3E5] border border-black flex items-center justify-center font-black text-base">
            🟢
          </div>
          <div>
            <div className="text-xl font-black text-emerald-800">
              {myToys.filter((t) => t.status === 'active').length}
            </div>
            <div className="text-[11px] font-bold text-slate-500">Доступні в каталозі</div>
          </div>
        </div>

        <div className="bg-white rounded-2xl border-2 border-black p-4 shadow-[2px_2px_0px_#000] flex items-center gap-3">
          <div className="w-10 h-10 rounded-xl bg-[#FEE2EE] border border-black flex items-center justify-center font-black text-base">
            ⮂
          </div>
          <div>
            <div className="text-xl font-black text-[#DE3178]">
              {currentUser.deals_completed}
            </div>
            <div className="text-[11px] font-bold text-slate-500">Успішних обмінів у системі</div>
          </div>
        </div>
      </div>

      {/* 3. Toys List or Empty State */}
      {myToys.length === 0 ? (
        <div className="bg-white rounded-3xl border-2 border-black shadow-[6px_6px_0px_#000] p-8 sm:p-12 text-center space-y-4 max-w-lg mx-auto my-8">
          <div className="w-16 h-16 rounded-full bg-[#FEE2EE] border-2 border-black flex items-center justify-center mx-auto text-2xl">
            🧸
          </div>
          <h2 className="text-xl font-black text-black">Ваша поличка порожня</h2>
          <p className="text-xs text-slate-600 font-medium leading-relaxed">
            Ви видалили всі іграшки або ще не додали жодної. Додайте першу іграшку своєї дитини, щоб інші батьки могли запропонувати вам обмін!
          </p>
          <div className="pt-2">
            <button
              onClick={() => setActiveScreen('add_toy')}
              className="px-6 py-3 rounded-2xl bg-[#DE3178] hover:bg-[#C92268] text-white text-xs sm:text-sm font-black border-2 border-black shadow-[3px_3px_0px_#000] active:translate-x-0.5 active:translate-y-0.5 transition-all inline-flex items-center gap-2"
            >
              <Plus className="w-4 h-4 stroke-[3]" />
              <span>Додати першу іграшку</span>
            </button>
          </div>
        </div>
      ) : (
        <div className="space-y-4">
          <div className="flex items-center justify-between">
            <span className="text-xs font-black uppercase tracking-wider text-slate-500">
              Ваші іграшки ({myToys.length})
            </span>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {myToys.map((toy) => {
              const cond = CONDITION_LABELS[toy.condition];
              const daysListed = Math.floor(
                (Date.now() - new Date(toy.created_at).getTime()) / (1000 * 60 * 60 * 24)
              );
              const isEligibleForCharity = daysListed >= 120 && toy.status === 'active';
              const isDonated = toy.status === 'donated_charity';

              return (
                <div
                  key={toy.id}
                  className={`bg-white rounded-3xl border-2 border-black p-4 sm:p-5 shadow-[4px_4px_0px_#000] flex flex-col justify-between space-y-4 toy-card-interactive transition-all ${
                    isEligibleForCharity ? 'ring-2 ring-[#F6C12C] bg-[#FFFDF7]' : ''
                  }`}
                >
                  <div className="space-y-3">
                    {/* Top Status & Badge */}
                    <div className="flex items-center justify-between gap-2">
                      {isDonated ? (
                        <span className="px-2.5 py-0.5 rounded-full bg-[#DCF3E5] border border-black text-[11px] font-black text-emerald-950 flex items-center gap-1">
                          <Heart className="w-3 h-3 fill-emerald-600 text-emerald-600" />
                          <span className="inline-flex items-center gap-1">
                            <span>Передано на благодійність (+100</span>
                            <SwapCoin size="xs" />
                            <span>)</span>
                          </span>
                        </span>
                      ) : isEligibleForCharity ? (
                        <span className="px-2.5 py-0.5 rounded-full bg-[#FFF8E7] border border-amber-500 text-[11px] font-black text-amber-950 flex items-center gap-1">
                          <Heart className="w-3 h-3 fill-rose-500 text-rose-500 animate-pulse" />
                          <span>120+ днів • Доступна благодійність</span>
                        </span>
                      ) : (
                        <span className="px-2.5 py-0.5 rounded-full bg-[#DCF3E5] border border-black text-[11px] font-black text-emerald-950 flex items-center gap-1">
                          <span className="w-2 h-2 rounded-full bg-emerald-600 animate-pulse" />
                          <span>Активна в каталозі</span>
                        </span>
                      )}

                      <div className="flex items-center gap-1.5 text-[10px] font-bold text-slate-500">
                        <Clock className="w-3 h-3" />
                        <span>{daysListed} дн. на полиці</span>
                      </div>
                    </div>

                    {/* Toy Photo & Info */}
                    <div className="flex items-start gap-3.5">
                      <div className="relative group/img cursor-pointer" onClick={() => setSelectedToyForModal(toy)}>
                        <img
                          src={toy.photos[0]}
                          alt={toy.title}
                          className="w-20 h-20 sm:w-24 sm:h-24 rounded-2xl object-cover border-2 border-black shrink-0 shadow-[2px_2px_0px_#000] group-hover/img:scale-105 transition-transform"
                        />
                        <div className="absolute inset-0 bg-black/20 rounded-2xl opacity-0 group-hover/img:opacity-100 flex items-center justify-center transition-opacity text-white text-xs font-bold">
                          <Eye className="w-4 h-4" />
                        </div>
                        {toy.photos && toy.photos.length > 1 && (
                          <div className="absolute -bottom-1 -right-1 bg-black/85 text-white text-[9px] font-black px-1.5 py-0.5 rounded-md border border-black backdrop-blur-xs flex items-center gap-0.5 shadow-xs">
                            <Camera className="w-2.5 h-2.5" />
                            <span>{toy.photos.length}</span>
                          </div>
                        )}
                      </div>

                      <div className="min-w-0 flex-1 space-y-1">
                        <h3
                          onClick={() => setSelectedToyForModal(toy)}
                          className="text-sm font-black text-black line-clamp-2 cursor-pointer hover:text-[#DE3178] transition-colors"
                        >
                          {toy.title}
                        </h3>
                        <p className="text-xs font-bold text-slate-600">
                          {CATEGORY_LABELS[toy.category]}
                        </p>
                        <div className="flex flex-wrap items-center gap-1.5 pt-1 text-[11px]">
                          <span className="px-2 py-0.5 rounded-lg bg-[#DCF0FA] border border-black font-extrabold text-sky-950">
                            Вік {toy.target_age_group} р.
                          </span>
                          <span className="px-2 py-0.5 rounded-lg bg-[#FEE2EE] border border-black font-extrabold text-[#DE3178]">
                            {cond.label.split(' ')[0]}
                          </span>
                        </div>
                      </div>
                    </div>

                    {/* Defects preview */}
                    {toy.defects_description && (
                      <p className="text-[11px] font-medium text-slate-600 bg-slate-50 p-2.5 rounded-xl border border-black/10 line-clamp-2">
                        {toy.defects_description}
                      </p>
                    )}

                    {/* Special Charity 120-Day Callout Box */}
                    {isEligibleForCharity && (
                      <div className="p-3 rounded-2xl bg-[#FFF8E7] border-2 border-black space-y-2 shadow-[2px_2px_0px_#000]">
                        <div className="flex items-start gap-2">
                          <Heart className="w-4 h-4 fill-[#DE3178] text-[#DE3178] shrink-0 mt-0.5" />
                          <p className="text-[11px] text-slate-800 font-bold leading-tight">
                            Іграшка на поличці вже понад 120 днів без обміну. Ви можете передати її дітям у благодійний фонд і отримати <span className="text-[#DE3178] font-black inline-flex items-center gap-1">+100 <SwapCoin size="xs" /></span> на нові іграшки!
                          </p>
                        </div>
                        <button
                          type="button"
                          onClick={() => setCharityToy(toy)}
                          className="w-full py-2 rounded-xl bg-[#DE3178] hover:bg-[#C92268] text-white text-xs font-black border-2 border-black shadow-[2px_2px_0px_#000] btn-keyboard flex items-center justify-center gap-1.5"
                        >
                          <Gift className="w-3.5 h-3.5" />
                          <span className="inline-flex items-center gap-1">
                            <span>Здати на благодійність (+100</span>
                            <SwapCoin size="xs" />
                            <span>)</span>
                          </span>
                        </button>
                      </div>
                    )}
                  </div>

                  {/* Actions Toolbar */}
                  <div className="pt-3 border-t-2 border-black/10 flex items-center justify-between gap-2">
                    <button
                      type="button"
                      onClick={() => setSelectedToyForModal(toy)}
                      className="px-3 py-1.5 rounded-xl bg-slate-100 hover:bg-slate-200 text-black text-xs font-bold border border-black flex items-center gap-1 btn-keyboard"
                    >
                      <Eye className="w-3.5 h-3.5" />
                      <span>Переглянути</span>
                    </button>

                    <div className="flex items-center gap-1.5">
                      <button
                        type="button"
                        onClick={() => setEditingToy(toy)}
                        className="px-3 py-1.5 rounded-xl bg-[#F6C12C] hover:bg-[#eab320] text-black text-xs font-black btn-keyboard flex items-center gap-1"
                      >
                        <Pencil className="w-3.5 h-3.5 stroke-[2.5]" />
                        <span>Змінити</span>
                      </button>

                      <button
                        type="button"
                        onClick={() => setToyToDelete(toy)}
                        className="px-3 py-1.5 rounded-xl bg-rose-50 hover:bg-rose-100 text-rose-700 text-xs font-black border-2 border-rose-600 btn-keyboard flex items-center gap-1"
                        title="Видалити іграшку"
                      >
                        <Trash2 className="w-3.5 h-3.5" />
                        <span>Видалити</span>
                      </button>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      )}

      {/* Delete Confirmation Modal */}
      {toyToDelete && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-xs animate-in fade-in duration-150">
          <div className="bg-[#FBF8F1] rounded-3xl border-2 border-black max-w-sm w-full p-6 space-y-4 shadow-[8px_8px_0px_#000] animate-in zoom-in-95 duration-150">
            <div className="w-12 h-12 rounded-2xl bg-rose-100 border-2 border-black flex items-center justify-center mx-auto text-rose-600">
              <AlertTriangle className="w-6 h-6 stroke-[2.5]" />
            </div>
            <div className="text-center space-y-1">
              <h3 className="text-base font-black text-black">Видалити іграшку з полички?</h3>
              <p className="text-xs text-slate-600 font-medium">
                «{toyToDelete.title}» більше не показуватиметься у каталозі та у збігах інших батьків.
              </p>
            </div>
            <div className="flex gap-2 pt-2">
              <button
                type="button"
                onClick={() => setToyToDelete(null)}
                className="flex-1 py-2.5 rounded-xl bg-white hover:bg-slate-50 border-2 border-black text-xs font-black text-black btn-keyboard"
              >
                Скасувати
              </button>
              <button
                type="button"
                onClick={handleDeleteConfirm}
                className="flex-1 py-2.5 rounded-xl bg-rose-600 hover:bg-rose-700 border-2 border-black text-xs font-black text-white btn-keyboard shadow-[2px_2px_0px_#000]"
              >
                Так, видалити
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Detail Modal */}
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

      {/* Edit Modal */}
      <EditToyModal toy={editingToy} onClose={() => setEditingToy(null)} />

      {/* Charity Donation Modal */}
      <CharityDonationModal toy={charityToy} onClose={() => setCharityToy(null)} />

      {/* Achievements Modal */}
      <AchievementsModal isOpen={isAchievementsOpen} onClose={() => setIsAchievementsOpen(false)} />
    </div>
  );
};
