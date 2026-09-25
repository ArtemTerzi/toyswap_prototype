import React, { useState } from 'react';
import { useApp } from '../context/AppContext';
import { Star, X, Check, Heart, Sparkles } from 'lucide-react';
import { Mascot } from './Mascot';
import addToyImage from '../assets/images/addToy.jpg';

export const ReviewModal: React.FC = () => {
  const {
    openReviewModal,
    setOpenReviewModal,
    submitReview,
    activeChatId,
    chats,
    allUsers,
    currentUser,
  } = useApp();

  const chat = chats.find(c => c.id === activeChatId) || chats[0];
  const isUser1 = chat.user_1_id === currentUser.id;
  const partnerId = isUser1 ? chat.user_2_id : chat.user_1_id;
  const partner = allUsers.find(u => u.id === partnerId) || allUsers[1];

  const [rating, setRating] = useState<number>(5);
  const [comment, setComment] = useState<string>(
    'Все пройшло чудово! Іграшка в бездоганному стані, дитина у захваті.'
  );

  const TAGS = [
    'Ідеальний стан',
    'Повний комплект',
    'Пунктуальність',
    'Чиста та безпечна',
    'Чесний обмін',
  ];
  const [selectedTags, setSelectedTags] = useState<string[]>([
    'Ідеальний стан',
    'Чиста та безпечна',
  ]);

  if (!openReviewModal) return null;

  const toggleTag = (t: string) => {
    if (selectedTags.includes(t)) {
      setSelectedTags(selectedTags.filter(tag => tag !== t));
    } else {
      setSelectedTags([...selectedTags, t]);
    }
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    submitReview({
      match_id: chat.match_id,
      reviewed_user_id: partner.id,
      rating,
      comment,
      tags: selectedTags,
    });
    setOpenReviewModal(false);
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-xs animate-in fade-in duration-150">
      <div className="bg-[#FBF8F1] rounded-3xl border-2 border-black max-w-lg w-full p-6 sm:p-7 shadow-[8px_8px_0px_#000] relative space-y-5 animate-in zoom-in-95 duration-150">
        {/* Close Button */}
        <button
          onClick={() => setOpenReviewModal(false)}
          className="absolute top-5 right-5 w-8 h-8 rounded-full bg-white border-2 border-black flex items-center justify-center hover:bg-slate-100 text-black shadow-[2px_2px_0px_#000] active:translate-x-0.5 active:translate-y-0.5"
          aria-label="Закрити"
        >
          <X className="w-4 h-4 stroke-[3]" />
        </button>

        {/* Modal Header */}
        <div className="flex items-center gap-3">
          <div className="w-12 h-12 rounded-full bg-[#38BDF8] border-2 border-black flex items-center justify-center font-black text-lg text-black shadow-[2px_2px_0px_#000]">
            {partner.full_name.charAt(0)}
          </div>
          <div>
            <div className="text-[10px] font-black uppercase tracking-wider text-black">
              ОЦІНКА ОБМІНУ
            </div>
            <h2 className="text-xl font-black text-black leading-tight">
              Як пройшов обмін з {partner.full_name.split(' ')[0]}?
            </h2>
          </div>
        </div>

        {/* Form Container */}
        <form onSubmit={handleSubmit} className="space-y-4">
          {/* Star Rating (Figma Pink Stars) */}
          <div className="p-4 bg-[#F6C12C] rounded-2xl border-2 border-black shadow-[3px_3px_0px_#000] text-center space-y-2">
            <img
              src={addToyImage}
              alt="Обмін іграшками"
              className="mx-auto h-24 w-full rounded-xl border-2 border-black object-cover"
            />
            <span className="text-xs font-black text-black uppercase tracking-wider block">
              Оберіть кількість зірочок
            </span>
            <div className="flex items-center justify-center gap-2">
              {[1, 2, 3, 4, 5].map(val => (
                <button
                  key={val}
                  type="button"
                  onClick={() => setRating(val)}
                  className="p-1 transition-transform hover:scale-125 active:scale-95"
                >
                  <Star
                    className={`w-9 h-9 stroke-[2.5] ${
                      val <= rating
                        ? 'fill-[#DE3178] text-[#DE3178]'
                        : 'fill-transparent text-black/50'
                    }`}
                  />
                </button>
              ))}
            </div>
            <div className="text-xs font-black text-black">
              {rating === 5 && '🌟 Бездоганний обмін!'}
              {rating === 4 && '👍 Дуже добре'}
              {rating === 3 && '👌 Все нормально'}
              {rating === 2 && '⚠️ Були зауваження'}
              {rating === 1 && '❌ Не сподобалося'}
            </div>
          </div>

          {/* Quick Tag Pills */}
          <div>
            <label className="text-xs font-black text-black block mb-1.5">
              Швидкі відгуки про партнера:
            </label>
            <div className="flex flex-wrap gap-2">
              {TAGS.map(t => {
                const isSelected = selectedTags.includes(t);
                return (
                  <button
                    key={t}
                    type="button"
                    onClick={() => toggleTag(t)}
                    className={`px-3 py-1.5 rounded-full border-2 border-black text-xs font-black transition-all ${
                      isSelected
                        ? 'bg-[#DE3178] text-white shadow-[2px_2px_0px_#000]'
                        : 'bg-white text-black hover:bg-slate-50'
                    }`}
                  >
                    {t}
                  </button>
                );
              })}
            </div>
          </div>

          {/* Comment */}
          <div>
            <label className="text-xs font-black text-black block mb-1">
              Ваш відгук:
            </label>
            <textarea
              value={comment}
              onChange={e => setComment(e.target.value)}
              rows={3}
              placeholder="Напишіть кілька слів про стан іграшки та зустріч..."
              className="w-full px-4 py-2.5 rounded-xl border-2 border-black text-xs font-bold text-black focus:outline-none bg-white shadow-[2px_2px_0px_#000]"
            />
          </div>

          {/* Buttons */}
          <div className="flex gap-3 pt-2">
            <button
              type="button"
              onClick={() => setOpenReviewModal(false)}
              className="py-3 px-5 rounded-xl bg-white hover:bg-slate-50 border-2 border-black text-xs font-black text-black shadow-[2px_2px_0px_#000]"
            >
              Скасувати
            </button>

            <button
              type="submit"
              className="flex-1 py-3 rounded-xl bg-[#DE3178] hover:bg-[#C92268] text-white text-xs font-black border-2 border-black shadow-[3px_3px_0px_#000] flex items-center justify-center gap-2 active:translate-x-0.5 active:translate-y-0.5"
            >
              <Check className="w-4 h-4 stroke-[3]" />
              <span>Зберегти відгук (+1 успішна угода)</span>
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};
