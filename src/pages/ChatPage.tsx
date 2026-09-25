import React, { useState } from 'react';
import { useApp } from '../context/AppContext';
import addToyImage from '../assets/images/addToy.jpg';
import {
  Send,
  Star,
  Check,
  Search,
  ShieldCheck,
  CheckCircle2,
  Clock,
  ArrowRightLeft,
} from 'lucide-react';

export const ChatPage: React.FC = () => {
  const {
    chats,
    messages,
    toys,
    allUsers,
    currentUser,
    activeChatId,
    sendMessage,
    submitReview,
    reviews,
    openUserProfile,
  } = useApp();

  const chat = chats.find(c => c.id === activeChatId) || chats[0];
  const isUser1 = chat.user_1_id === currentUser.id;
  const partnerId = isUser1 ? chat.user_2_id : chat.user_1_id;
  const partner = allUsers.find(u => u.id === partnerId) || allUsers[1];

  const toy1 = toys.find(t => t.user_id === chat.user_1_id) || toys[0];
  const toy2 = toys.find(t => t.user_id === chat.user_2_id) || toys[1];
  const myToy = isUser1 ? toy1 : toy2;
  const partnerToy = isUser1 ? toy2 : toy1;

  // Smooth scroll to top when active chat changes
  React.useEffect(() => {
    window.scrollTo({ top: 0, left: 0, behavior: 'smooth' });
  }, [activeChatId]);

  // Review state
  const existingReview = reviews.find(
    r => r.match_id === chat.match_id && r.reviewer_id === currentUser.id
  );
  const [rating, setRating] = useState<number>(
    existingReview ? existingReview.rating : 5
  );
  const [reviewComment, setReviewComment] = useState<string>(
    existingReview
      ? existingReview.comment
      : 'Все чудово! Іграшка в ідеальному стані, комплект повний, домовилися дуже швидко.'
  );
  const [isReviewSubmitted, setIsReviewSubmitted] =
    useState<boolean>(!!existingReview);

  // Send message state
  const [inputMsg, setInputMsg] = useState('');

  const chatMessages = messages.filter(m => m.chat_id === chat.id);

  const handleSend = (e: React.FormEvent) => {
    e.preventDefault();
    if (!inputMsg.trim()) return;
    sendMessage(chat.id, inputMsg);
    setInputMsg('');
  };

  const handleReviewSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    submitReview({
      match_id: chat.match_id,
      reviewed_user_id: partner.id,
      rating,
      comment: reviewComment,
      tags: ['Ідеальний стан', 'Пунктуальність', 'Чесний обмін'],
    });
    setIsReviewSubmitted(true);
  };

  return (
    <div className="py-4 sm:py-8 max-w-6xl mx-auto space-y-6">
      {/* 2-Column Layout Matching Figma Frame 3 */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
        {/* Left Column: Messages List + Safety Tip */}
        <div className="lg:col-span-4 space-y-4">
          <div className="bg-white rounded-3xl border-2 border-black p-5 shadow-[4px_4px_0px_#000] space-y-4">
            <h2 className="text-xl font-black text-black">Повідомлення</h2>

            {/* Search Input */}
            <div className="relative">
              <Search className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
              <input
                type="text"
                placeholder="Пошук у чатах"
                className="w-full pl-10 pr-3 py-2 rounded-xl border-2 border-black text-xs font-bold text-black placeholder-slate-400 focus:outline-none"
              />
            </div>

            {/* Chats List */}
            <div className="space-y-2">
              {/* Active Chat with Olena (Figma Pink Item) */}
              <div className="p-3 rounded-2xl border-2 border-black bg-[#FEE2EE] shadow-[2px_2px_0px_#000] flex items-center justify-between cursor-pointer">
                <div className="flex items-center gap-2.5">
                  <div className="w-9 h-9 rounded-full bg-[#38BDF8] border-2 border-black flex items-center justify-center font-black text-xs text-black">
                    {partner.full_name.charAt(0)}
                  </div>
                  <div>
                    <div className="text-xs font-black text-black">
                      {partner.full_name}
                    </div>
                    <div className="text-[11px] font-bold text-slate-700 flex items-center gap-1">
                      <span>Обмін завершено</span>
                      <Check className="w-3 h-3 text-emerald-700 stroke-[3]" />
                    </div>
                  </div>
                </div>
                <span className="text-[10px] font-bold text-slate-500">
                  сьогодні
                </span>
              </div>

              {/* Other inactive mock chats matching Figma list */}
              <div className="p-3 rounded-2xl border-2 border-black bg-white hover:bg-slate-50 transition-colors flex items-center justify-between cursor-pointer">
                <div className="flex items-center gap-2.5">
                  <div className="w-9 h-9 rounded-full bg-[#F6C12C] border-2 border-black flex items-center justify-center font-black text-xs text-black">
                    І
                  </div>
                  <div>
                    <div className="text-xs font-black text-black">
                      Ірина К.
                    </div>
                    <div className="text-[11px] font-medium text-slate-500 truncate max-w-[140px]">
                      Можемо завтра після 18:00
                    </div>
                  </div>
                </div>
                <span className="text-[10px] font-bold text-slate-400">
                  вчора
                </span>
              </div>

              <div className="p-3 rounded-2xl border-2 border-black bg-white hover:bg-slate-50 transition-colors flex items-center justify-between cursor-pointer">
                <div className="flex items-center gap-2.5">
                  <div className="w-9 h-9 rounded-full bg-[#4ADE80] border-2 border-black flex items-center justify-center font-black text-xs text-black">
                    С
                  </div>
                  <div>
                    <div className="text-xs font-black text-black">
                      Сергій М.
                    </div>
                    <div className="text-[11px] font-medium text-slate-500 truncate max-w-[140px]">
                      Дякую за фото!
                    </div>
                  </div>
                </div>
                <span className="text-[10px] font-bold text-slate-400">пн</span>
              </div>
            </div>
          </div>

          {/* Safety Tip Box (Matching Figma cyan card) */}
          <div className="bg-[#DCF0FA] rounded-3xl border-2 border-black p-4 shadow-[4px_4px_0px_#000] space-y-1">
            <span className="text-[10px] font-black tracking-wider uppercase text-black block">
              ПІДКАЗКА БЕЗПЕКИ
            </span>
            <p className="text-xs font-bold text-slate-800 leading-relaxed">
              Зустрічайтеся у людному місці та перевіряйте комплектність
              іграшки.
            </p>
          </div>
        </div>

        {/* Right Column: Chat Thread & Review Box (Matching Figma Frame 3) */}
        <div className="lg:col-span-8 bg-white rounded-3xl border-2 border-black p-5 sm:p-6 shadow-[6px_6px_0px_#000] space-y-5">
          {/* Top Chat Header */}
          <div className="flex flex-wrap items-center justify-between gap-3 border-b-2 border-black/10 pb-4">
            <button
              type="button"
              onClick={() => openUserProfile(partner.id)}
              className="flex items-center gap-3 text-left group/partner hover:opacity-85 transition-opacity"
              title={`Переглянути профіль та відгуки: ${partner.full_name}`}
            >
              <div className="w-10 h-10 rounded-full bg-[#38BDF8] border-2 border-black flex items-center justify-center font-black text-sm text-black shadow-[1px_1px_0px_#000]">
                {partner.full_name.charAt(0)}
              </div>
              <div>
                <h2 className="text-base font-black text-black group-hover/partner:text-[#DE3178] transition-colors leading-tight">
                  {partner.full_name}
                </h2>
                <p className="text-xs font-bold text-slate-600 flex items-center gap-1.5">
                  <span>
                    {myToy.title.split(' ')[0]}{' '}
                    {myToy.title.split(' ')[1] || ''}
                  </span>
                  <span>↔</span>
                  <span>
                    {partnerToy.title.split(' ')[0]}{' '}
                    {partnerToy.title.split(' ')[1] || ''}
                  </span>
                </p>
              </div>
            </button>

            {/* Badge matching Figma: ОБМІН ЗАВЕРШЕНО */}
            <div className="px-3.5 py-1 rounded-lg bg-[#DCF3E5] border-2 border-black text-black text-xs font-black shadow-[1px_1px_0px_#000]">
              ОБМІН ЗАВЕРШЕНО
            </div>
          </div>

          {/* Messages Stream */}
          <div className="space-y-3 py-2">
            {/* Inbound Message (Partner - White bubble with border-2 border-black) */}
            <div className="flex justify-start">
              <div className="max-w-[80%] bg-white border-2 border-black rounded-2xl px-4 py-3 shadow-[2px_2px_0px_#000] space-y-1">
                <p className="text-xs font-bold text-black leading-relaxed">
                  Домовились біля головного входу в парк о 17:30.
                </p>
                <div className="text-[10px] font-semibold text-slate-500 text-right">
                  16:42
                </div>
              </div>
            </div>

            {/* Outbound Message (Me - Pink bubble with border-2 border-black) */}
            <div className="flex justify-end">
              <div className="max-w-[80%] bg-[#FEE2EE] border-2 border-black rounded-2xl px-4 py-3 shadow-[2px_2px_0px_#000] space-y-1">
                <p className="text-xs font-bold text-black leading-relaxed">
                  Чудово, я буду з синьою сумкою ToySwap 😊
                </p>
                <div className="text-[10px] font-semibold text-slate-500 text-right">
                  16:44
                </div>
              </div>
            </div>

            {/* Inbound Message 2 */}
            <div className="flex justify-start">
              <div className="max-w-[80%] bg-white border-2 border-black rounded-2xl px-4 py-3 shadow-[2px_2px_0px_#000] space-y-1">
                <p className="text-xs font-bold text-black leading-relaxed">
                  Дякую за обмін! Усе в чудовому стані.
                </p>
                <div className="text-[10px] font-semibold text-slate-500 text-right">
                  18:21
                </div>
              </div>
            </div>

            {/* Outbound Message 2 */}
            <div className="flex justify-end">
              <div className="max-w-[80%] bg-[#FEE2EE] border-2 border-black rounded-2xl px-4 py-3 shadow-[2px_2px_0px_#000] space-y-1">
                <p className="text-xs font-bold text-black leading-relaxed">
                  І вам дякую — малий уже грається з новою іграшкою!
                </p>
                <div className="text-[10px] font-semibold text-slate-500 text-right">
                  18:24
                </div>
              </div>
            </div>

            {/* Additional dynamic sent messages */}
            {chatMessages
              .filter(
                m =>
                  !m.is_system_message &&
                  !m.text.includes('парк о 17:30') &&
                  !m.text.includes('синьою сумкою')
              )
              .map(m => {
                const isMe = m.sender_id === currentUser.id;
                return (
                  <div
                    key={m.id}
                    className={`flex ${isMe ? 'justify-end' : 'justify-start'}`}
                  >
                    <div
                      className={`max-w-[80%] border-2 border-black rounded-2xl px-4 py-3 shadow-[2px_2px_0px_#000] space-y-1 ${
                        isMe ? 'bg-[#FEE2EE]' : 'bg-white'
                      }`}
                    >
                      <p className="text-xs font-bold text-black leading-relaxed">
                        {m.text}
                      </p>
                      <div className="text-[10px] font-semibold text-slate-500 text-right">
                        {new Date(m.created_at).toLocaleTimeString([], {
                          hour: '2-digit',
                          minute: '2-digit',
                        })}
                      </div>
                    </div>
                  </div>
                );
              })}

            {/* System Status Pill (Matching Figma: ✓ Обмін завершено • 23 вересня 2026) */}
            <div className="py-2">
              <div className="w-full py-2.5 rounded-xl bg-[#DCF3E5] border-2 border-black text-black font-black text-xs text-center shadow-[2px_2px_0px_#000] flex items-center justify-center gap-1.5">
                <Check className="w-4 h-4 text-emerald-800 stroke-[3]" />
                <span>Обмін завершено • 23 вересня 2026</span>
              </div>
            </div>
          </div>

          {/* Quick Chat Input */}
          <form onSubmit={handleSend} className="flex gap-2 pt-1">
            <input
              type="text"
              value={inputMsg}
              onChange={e => setInputMsg(e.target.value)}
              placeholder="Написати повідомлення..."
              className="flex-1 px-4 py-2.5 rounded-xl border-2 border-black text-xs font-bold text-black placeholder-slate-400 focus:outline-none bg-white shadow-[2px_2px_0px_#000]"
            />
            <button
              type="submit"
              disabled={!inputMsg.trim()}
              className="px-4 py-2.5 rounded-xl bg-[#DE3178] disabled:opacity-40 text-white font-black text-xs border-2 border-black shadow-[2px_2px_0px_#000] flex items-center justify-center"
            >
              <Send className="w-4 h-4 stroke-[2.5]" />
            </button>
          </form>

          {/* 3. Review Card (Matching Figma Yellow Banner with Drop Mascot!) */}
          <div className="rounded-3xl border-2 border-black bg-[#F6C12C] p-5 sm:p-6 shadow-[5px_5px_0px_#000] relative overflow-hidden">
            <div className="grid grid-cols-1 sm:grid-cols-12 gap-4 items-center">
              {/* Form Side */}
              <div className="sm:col-span-9 space-y-3">
                <div>
                  <span className="text-[10px] font-black tracking-wider uppercase text-black block mb-0.5">
                    ВАШ ВІДГУК БУДУЄ ДОВІРУ
                  </span>
                  <h3 className="text-xl font-black text-black tracking-tight">
                    Як пройшов обмін з {partner.full_name.split(' ')[0]}?
                  </h3>
                </div>

                {/* Interactive Star Rating (Matching Figma pink stars) */}
                <div className="flex items-center gap-1.5">
                  {[1, 2, 3, 4, 5].map(starVal => (
                    <button
                      key={starVal}
                      type="button"
                      onClick={() => setRating(starVal)}
                      className="p-0.5 text-2xl transition-transform hover:scale-110 active:scale-95"
                    >
                      <Star
                        className={`w-7 h-7 stroke-[2] ${
                          starVal <= rating
                            ? 'fill-[#DE3178] text-[#DE3178]'
                            : 'fill-transparent text-black/50'
                        }`}
                      />
                    </button>
                  ))}
                  <span className="text-xs font-black text-black ml-2">
                    {rating} / 5
                  </span>
                </div>

                {/* Feedback Input Field */}
                <div>
                  <input
                    type="text"
                    value={reviewComment}
                    onChange={e => setReviewComment(e.target.value)}
                    placeholder="Напишіть кілька слів про стан іграшки та зустріч..."
                    className="w-full px-4 py-3 rounded-xl border-2 border-black bg-white text-xs font-bold text-black placeholder-slate-400 focus:outline-none shadow-[2px_2px_0px_#000]"
                  />
                </div>

                {/* Bottom line: Disclaimer & Pink Submit button */}
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pt-1">
                  <span className="text-[11px] font-bold text-black/80">
                    Оцінку можна змінити протягом 24 годин
                  </span>

                  <button
                    type="button"
                    onClick={handleReviewSubmit}
                    className="px-6 py-2.5 rounded-xl bg-[#DE3178] hover:bg-[#C92268] text-white text-xs font-black border-2 border-black shadow-[3px_3px_0px_#000] active:translate-x-0.5 active:translate-y-0.5 active:shadow-none transition-all flex items-center justify-center gap-1.5"
                  >
                    <span>
                      {isReviewSubmitted
                        ? 'Оцінку збережено ✓'
                        : 'Надіслати оцінку'}
                    </span>
                  </button>
                </div>
              </div>

              {/* Right Mascot Side (Matching Figma Drop Character) */}
              <div className="hidden sm:flex sm:col-span-3 items-center justify-center">
                <img
                  src={addToyImage}
                  alt="Додати іграшку"
                  className="w-full max-w-32 aspect-square rounded-2xl border-2 border-black object-cover shadow-[2px_2px_0px_#000]"
                />
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
