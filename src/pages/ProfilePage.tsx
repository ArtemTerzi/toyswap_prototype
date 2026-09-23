import React from 'react';
import { useApp } from '../context/AppContext';
import {
  User,
  Star,
  CheckCircle2,
  Package,
  MapPin,
  Sparkles,
  ArrowRightLeft,
  Check,
} from 'lucide-react';
import { CATEGORY_LABELS } from '../data/mockData';

export const ProfilePage: React.FC = () => {
  const { currentUser, allUsers, setCurrentUserId, toys, reviews, setActiveScreen } = useApp();

  const myToys = toys.filter((t) => t.user_id === currentUser.id);
  const myReviews = reviews.filter((r) => r.reviewed_user_id === currentUser.id);

  return (
    <div className="py-6 sm:py-10 max-w-2xl mx-auto space-y-6">
      {/* Profile Card */}
      <div className="bg-white rounded-3xl border-2 border-black p-6 sm:p-8 shadow-[6px_6px_0px_#000] relative">
        <div className="flex flex-wrap items-start justify-between gap-4">
          <div className="flex items-center gap-4">
            <div className="w-16 h-16 rounded-full bg-[#F6C12C] border-2 border-black flex items-center justify-center font-black text-2xl text-black shadow-[2px_2px_0px_#000]">
              {currentUser.full_name.charAt(0)}
            </div>
            <div>
              <h1 className="text-xl font-black text-black leading-tight">
                {currentUser.full_name}
              </h1>
              <p className="text-xs font-bold text-slate-600 flex items-center gap-1 mt-0.5">
                <MapPin className="w-3.5 h-3.5" />
                <span>{currentUser.city}, {currentUser.district}</span>
              </p>
              <div className="text-[11px] font-black text-black bg-[#FEE2EE] border border-black px-2.5 py-0.5 rounded-full inline-block mt-1.5">
                Дитина: {currentUser.child_name || `${currentUser.child_age} роки`}
              </div>
            </div>
          </div>

          <div className="text-right">
            <div className="flex items-center gap-1 text-amber-500 font-black text-lg justify-end">
              <Star className="w-5 h-5 fill-amber-400 text-amber-500" />
              <span className="text-black font-black">{currentUser.rating_avg}</span>
            </div>
            <span className="text-[11px] font-bold text-slate-500 block">
              Рейтинг довіри
            </span>
          </div>
        </div>

        {/* User Stats Grid */}
        <div className="grid grid-cols-3 gap-3 mt-6 pt-5 border-t-2 border-black/10">
          <div className="bg-[#DCF3E5] rounded-2xl border-2 border-black p-3 text-center shadow-[2px_2px_0px_#000]">
            <span className="text-2xl font-black text-black block tabular-nums">
              {currentUser.deals_completed}
            </span>
            <span className="text-[11px] font-bold text-slate-700">Обмінів (0 грн)</span>
          </div>
          <div className="bg-[#DCF0FA] rounded-2xl border-2 border-black p-3 text-center shadow-[2px_2px_0px_#000]">
            <span className="text-2xl font-black text-black block tabular-nums">
              {myToys.length}
            </span>
            <span className="text-[11px] font-bold text-slate-700">Активних іграшок</span>
          </div>
          <div className="bg-[#FEE2EE] rounded-2xl border-2 border-black p-3 text-center shadow-[2px_2px_0px_#000]">
            <span className="text-2xl font-black text-black block tabular-nums">
              100%
            </span>
            <span className="text-[11px] font-bold text-slate-700">Чесний бартер</span>
          </div>
        </div>
      </div>

      {/* Profile Switcher (Clean, no 'Pitch' word) */}
      <div className="bg-[#DCF0FA] rounded-3xl border-2 border-black p-5 shadow-[4px_4px_0px_#000] space-y-3">
        <div className="flex items-center justify-between">
          <span className="text-xs font-black text-black uppercase tracking-wider flex items-center gap-1.5">
            <ArrowRightLeft className="w-4 h-4 text-[#DE3178]" />
            Швидкий перехід між користувачами для перевірки:
          </span>
        </div>

        <div className="grid grid-cols-2 gap-3">
          {allUsers.slice(0, 2).map((u) => {
            const isSelected = currentUser.id === u.id;
            return (
              <button
                key={u.id}
                onClick={() => setCurrentUserId(u.id)}
                className={`p-3 rounded-2xl border-2 border-black text-left transition-all ${
                  isSelected
                    ? 'bg-[#FEE2EE] shadow-[3px_3px_0px_#000]'
                    : 'bg-white hover:bg-slate-50'
                }`}
              >
                <div className="text-xs font-black text-black">{u.full_name}</div>
                <div className="text-[11px] font-bold text-slate-600">{u.district}</div>
                <div className="text-[10px] text-slate-500 mt-1">{u.child_name}</div>
              </button>
            );
          })}
        </div>
      </div>

      {/* My Toys */}
      <div className="space-y-3">
        <div className="flex items-center justify-between">
          <h2 className="text-base font-black text-black flex items-center gap-2">
            <Package className="w-4 h-4 text-[#DE3178]" />
            <span>Мої іграшки для обміну ({myToys.length})</span>
          </h2>
          <button
            onClick={() => setActiveScreen('add_toy')}
            className="text-xs font-black text-[#DE3178] hover:underline"
          >
            + Додати іграшку
          </button>
        </div>

        <div className="space-y-2.5">
          {myToys.map((toy) => (
            <div
              key={toy.id}
              className="p-3.5 bg-white rounded-2xl border-2 border-black flex items-center justify-between gap-3 shadow-[2px_2px_0px_#000]"
            >
              <div className="flex items-center gap-3">
                <img
                  src={toy.photos[0]}
                  alt={toy.title}
                  className="w-12 h-12 rounded-xl object-cover border border-black"
                />
                <div>
                  <h3 className="text-xs font-black text-black line-clamp-1">
                    {toy.title}
                  </h3>
                  <p className="text-[11px] font-bold text-slate-500">
                    {CATEGORY_LABELS[toy.category]} • {toy.target_age_group} р.
                  </p>
                </div>
              </div>

              <span className="text-[10px] font-black px-2.5 py-1 rounded-full bg-[#DCF3E5] border border-black text-black">
                В обміні (0 грн)
              </span>
            </div>
          ))}
        </div>
      </div>

      {/* Reviews Received */}
      <div className="space-y-3">
        <h2 className="text-base font-black text-black flex items-center gap-2">
          <Star className="w-4 h-4 fill-amber-400 text-amber-500" />
          <span>Відгуки інших батьків ({myReviews.length})</span>
        </h2>

        <div className="space-y-3">
          {myReviews.map((rev) => (
            <div
              key={rev.id}
              className="p-4 bg-white rounded-2xl border-2 border-black space-y-2 shadow-[3px_3px_0px_#000]"
            >
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-1">
                  {[...Array(rev.rating)].map((_, i) => (
                    <Star key={i} className="w-4 h-4 fill-[#DE3178] text-[#DE3178]" />
                  ))}
                </div>
                <span className="text-[10px] font-bold text-slate-500">
                  {new Date(rev.created_at).toLocaleDateString('uk-UA')}
                </span>
              </div>

              <p className="text-xs font-bold text-slate-800 leading-relaxed italic">
                "{rev.comment}"
              </p>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};
