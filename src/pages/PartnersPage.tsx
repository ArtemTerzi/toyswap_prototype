import React, { useState } from 'react';
import {
  Gift,
  Sparkles,
  ArrowRight,
  Check,
  Tag,
  Copy,
  ExternalLink,
  ShieldCheck,
  ChevronRight,
  Clock,
  Heart,
  Trophy,
  ShoppingBag,
  Sliders,
  X,
} from 'lucide-react';
import { useApp } from '../context/AppContext';
import { PartnerItem, PartnerVoucher } from '../types';
import { CATEGORY_LABELS } from '../data/mockData';
import { AchievementsModal } from '../components/AchievementsModal';
import { SwapCoin } from '../components/SwapCoin';

export const PartnersPage: React.FC = () => {
  const {
    currentUser,
    partnerItems,
    userVouchers,
    spendSwapykyOnPartner,
    setActiveScreen,
  } = useApp();

  const [selectedCategory, setSelectedCategory] = useState<string>('all');
  const [selectedPartner, setSelectedPartner] = useState<string>('all');
  const [activeTab, setActiveTab] = useState<'catalog' | 'vouchers'>('catalog');
  const [selectedItemToBuy, setSelectedItemToBuy] = useState<PartnerItem | null>(null);
  const [customSpendAmount, setCustomSpendAmount] = useState<number>(100);
  const [justGeneratedVoucher, setJustGeneratedVoucher] = useState<PartnerVoucher | null>(null);
  const [copiedCode, setCopiedCode] = useState<boolean>(false);
  const [isAchievementsOpen, setIsAchievementsOpen] = useState<boolean>(false);

  const userBalance = currentUser.swapyky_balance || 0;

  const PARTNERS_LIST = [
    { name: 'Будинок Іграшок', logoText: 'БІ', desc: 'Найбільша мережа дитячих магазинів' },
    { name: 'Антошка', logoText: 'АНТ', desc: 'Дитячий супермаркет іграшок та одягу' },
    { name: 'Kiddisvit', logoText: 'KID', desc: 'Офіційний дистриб’ютор розвиваючих ігор' },
    { name: 'Bi.ua', logoText: 'BI', desc: 'Онлайн-магазин брендових іграшок' },
    { name: 'Panama.ua', logoText: 'PAN', desc: 'Швидка безкоштовна доставка' },
  ];

  const filteredItems = partnerItems.filter((item) => {
    const matchesCategory =
      selectedCategory === 'all' ||
      (selectedCategory === 'Vouchers' ? item.category === 'Vouchers' : item.category === selectedCategory);
    const matchesPartner =
      selectedPartner === 'all' || item.partner_name === selectedPartner;
    return matchesCategory && matchesPartner;
  });

  const handleOpenBuyModal = (item: PartnerItem) => {
    setSelectedItemToBuy(item);
    const initialSpend = Math.min(userBalance, item.swapyky_discount_max, item.price_uah);
    setCustomSpendAmount(Math.max(10, initialSpend));
    setJustGeneratedVoucher(null);
    setCopiedCode(false);
  };

  const handleConfirmSpend = () => {
    if (!selectedItemToBuy) return;
    try {
      const voucher = spendSwapykyOnPartner(selectedItemToBuy, customSpendAmount);
      setJustGeneratedVoucher(voucher);
    } catch {
      // Handled via toast
    }
  };

  const handleCopyVoucher = (code: string) => {
    navigator.clipboard.writeText(code);
    setCopiedCode(true);
    setTimeout(() => setCopiedCode(false), 2500);
  };

  return (
    <div className="py-6 sm:py-10 space-y-8 pb-20">
      {/* 1. Header Banner & Coin Balance */}
      <div className="bg-gradient-to-r from-[#FEE2EE] via-[#FFF8E7] to-[#DCF0FA] rounded-3xl border-2 border-black p-6 sm:p-8 shadow-[6px_6px_0px_#000] relative overflow-hidden">
        <div className="max-w-2xl space-y-3 relative z-10">
          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#F6C12C] border-2 border-black text-xs font-black shadow-[2px_2px_0px_#000]">
            <Gift className="w-3.5 h-3.5 text-black" />
            <span>ОФІЦІЙНІ ПАРТНЕРИ • СЕРТИФІКАТИ & НОВІ ІГРАШКИ</span>
          </div>

          <h1 className="text-2xl sm:text-4xl font-black text-black tracking-tight leading-tight flex flex-wrap items-center gap-2">
            <span>Обирайте нові іграшки за накопичені монети</span>
            <SwapCoin size="lg" />
          </h1>

          <p className="text-xs sm:text-sm font-medium text-slate-800 leading-relaxed">
            Витрачайте накопичені монети для повної оплати іграшок або покривайте частину ціни (до 50%) у партнерських магазинах України: «Будинок Іграшок», «Антошка», «Kiddisvit» та інших.
          </p>

          {/* Quick Balance Bar inside Banner */}
          <div className="pt-2 flex flex-wrap items-center gap-3">
            <div className="bg-white px-4 py-2.5 rounded-2xl border-2 border-black shadow-[3px_3px_0px_#000] flex items-center gap-3">
              <SwapCoin size="xl" />
              <div>
                <div className="text-[10px] font-bold text-slate-500 uppercase tracking-wider">
                  Ваш баланс
                </div>
                <div className="text-lg font-black text-black leading-none flex items-center gap-1.5 mt-0.5">
                  <span>{userBalance}</span>
                  <SwapCoin size="xs" />
                </div>
              </div>
              <span className="text-[11px] font-extrabold px-2 py-0.5 rounded-lg bg-[#DCF3E5] border border-black text-emerald-900 ml-1">
                = {userBalance} ₴
              </span>
            </div>

            <button
              type="button"
              onClick={() => setIsAchievementsOpen(true)}
              className="px-4 py-2.5 rounded-2xl bg-white hover:bg-slate-50 border-2 border-black text-xs font-black shadow-[2px_2px_0px_#000] btn-keyboard inline-flex items-center gap-1.5"
            >
              <Trophy className="w-4 h-4 text-amber-500" />
              <span>Як заробити ще? (Ачівки)</span>
            </button>

            <button
              type="button"
              onClick={() => setActiveScreen('my_toys')}
              className="px-4 py-2.5 rounded-2xl bg-[#F6C12C] hover:bg-[#eab320] border-2 border-black text-xs font-black shadow-[2px_2px_0px_#000] btn-keyboard inline-flex items-center gap-1.5"
            >
              <Heart className="w-4 h-4 text-rose-600 fill-rose-600" />
              <span>Здати 120+ днів на благодійність</span>
            </button>
          </div>
        </div>
      </div>

      {/* 2. Three Easy Ways to Earn Explainer */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <div className="bg-white rounded-2xl border-2 border-black p-4 shadow-[3px_3px_0px_#000] flex items-start gap-3">
          <div className="w-10 h-10 rounded-xl bg-[#FEE2EE] border-2 border-black flex items-center justify-center text-lg shrink-0">
            🤝
          </div>
          <div className="text-xs">
            <h4 className="font-black text-black">Бартерні обміни</h4>
            <p className="text-slate-600 font-medium mt-0.5">
              Здійснюйте успішні обміни іграшками з іншими батьками та отримуйте бонуси в профіль.
            </p>
          </div>
        </div>

        <div className="bg-white rounded-2xl border-2 border-black p-4 shadow-[3px_3px_0px_#000] flex items-start gap-3">
          <div className="w-10 h-10 rounded-xl bg-[#FFF8E7] border-2 border-black flex items-center justify-center text-lg shrink-0">
            🏆
          </div>
          <div className="text-xs">
            <h4 className="font-black text-black">Виконання ачівок</h4>
            <p className="text-slate-600 font-medium mt-0.5">
              Отримуйте від +50 до +150 монет за досягнення: «Перший лот», «Еко-родина», «5 зірок».
            </p>
          </div>
        </div>

        <div className="bg-white rounded-2xl border-2 border-black p-4 shadow-[3px_3px_0px_#000] flex items-start gap-3">
          <div className="w-10 h-10 rounded-xl bg-[#DCF3E5] border-2 border-black flex items-center justify-center text-lg shrink-0">
            ❤️
          </div>
          <div className="text-xs">
            <h4 className="font-black text-black">Благодійність 120+ днів</h4>
            <p className="text-slate-600 font-medium mt-0.5">
              Якщо іграшка чекає 120 днів без обміну — передайте її у фонд і миттєво отримайте +100 монет!
            </p>
          </div>
        </div>
      </div>

      {/* 3. Navigation Tabs: Catalog vs My Vouchers */}
      <div className="flex items-center justify-between border-b-2 border-black pb-2">
        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={() => setActiveTab('catalog')}
            className={`px-4 py-2 rounded-xl text-xs font-black border-2 border-black transition-all ${
              activeTab === 'catalog'
                ? 'bg-black text-white shadow-[2px_2px_0px_#000]'
                : 'bg-white text-black hover:bg-slate-50'
            }`}
          >
            Каталог партнерів ({partnerItems.length})
          </button>

          <button
            type="button"
            onClick={() => setActiveTab('vouchers')}
            className={`px-4 py-2 rounded-xl text-xs font-black border-2 border-black transition-all flex items-center gap-1.5 ${
              activeTab === 'vouchers'
                ? 'bg-[#DE3178] text-white shadow-[2px_2px_0px_#000]'
                : 'bg-white text-black hover:bg-slate-50'
            }`}
          >
            <span>Мої сертифікати</span>
            {userVouchers.length > 0 && (
              <span className="px-1.5 py-0.2 bg-[#F6C12C] text-black text-[10px] rounded-full border border-black font-extrabold">
                {userVouchers.length}
              </span>
            )}
          </button>
        </div>

        <span className="hidden sm:inline-flex items-center gap-1.5 text-xs font-bold text-slate-500">
          <span>1</span>
          <SwapCoin size="xs" />
          <span>= 1 ₴ реальної знижки</span>
        </span>
      </div>

      {/* 4. Tab A: Catalog of Partner Items */}
      {activeTab === 'catalog' && (
        <div className="space-y-6">
          {/* Filters Bar: Partners & Categories */}
          <div className="space-y-3">
            {/* Partner Brand Filter */}
            <div className="flex items-center gap-2 overflow-x-auto pb-1 scrollbar-none">
              <button
                type="button"
                onClick={() => setSelectedPartner('all')}
                className={`px-3 py-1.5 rounded-xl text-xs font-bold border-2 border-black transition-all whitespace-nowrap ${
                  selectedPartner === 'all'
                    ? 'bg-[#F6C12C] text-black font-black shadow-[2px_2px_0px_#000]'
                    : 'bg-white text-black hover:bg-slate-50'
                }`}
              >
                Всі бренди
              </button>
              {PARTNERS_LIST.map((p) => (
                <button
                  key={p.name}
                  type="button"
                  onClick={() => setSelectedPartner(p.name)}
                  className={`px-3 py-1.5 rounded-xl text-xs font-bold border-2 border-black transition-all whitespace-nowrap ${
                    selectedPartner === p.name
                      ? 'bg-[#F6C12C] text-black font-black shadow-[2px_2px_0px_#000]'
                      : 'bg-white text-black hover:bg-slate-50'
                  }`}
                >
                  {p.name}
                </button>
              ))}
            </div>

            {/* Category Filter */}
            <div className="flex items-center gap-1.5 overflow-x-auto pb-1 scrollbar-none">
              <button
                type="button"
                onClick={() => setSelectedCategory('all')}
                className={`px-3 py-1.5 rounded-xl text-xs font-bold border border-black transition-all ${
                  selectedCategory === 'all' ? 'bg-black text-white' : 'bg-white text-slate-800'
                }`}
              >
                Усі категорії
              </button>
              <button
                type="button"
                onClick={() => setSelectedCategory('Vouchers')}
                className={`px-3 py-1.5 rounded-xl text-xs font-bold border border-black transition-all ${
                  selectedCategory === 'Vouchers' ? 'bg-[#DE3178] text-white' : 'bg-white text-slate-800'
                }`}
              >
                🎟️ Сертифікати на знижку
              </button>
              <button
                type="button"
                onClick={() => setSelectedCategory('Constructors')}
                className={`px-3 py-1.5 rounded-xl text-xs font-bold border border-black transition-all ${
                  selectedCategory === 'Constructors' ? 'bg-[#DE3178] text-white' : 'bg-white text-slate-800'
                }`}
              >
                LEGO & Конструктори
              </button>
              <button
                type="button"
                onClick={() => setSelectedCategory('Board Games')}
                className={`px-3 py-1.5 rounded-xl text-xs font-bold border border-black transition-all ${
                  selectedCategory === 'Board Games' ? 'bg-[#DE3178] text-white' : 'bg-white text-slate-800'
                }`}
              >
                Настільні ігри
              </button>
              <button
                type="button"
                onClick={() => setSelectedCategory('Educational')}
                className={`px-3 py-1.5 rounded-xl text-xs font-bold border border-black transition-all ${
                  selectedCategory === 'Educational' ? 'bg-[#DE3178] text-white' : 'bg-white text-slate-800'
                }`}
              >
                Розвиваючі
              </button>
            </div>
          </div>

          {/* Partner Items Grid */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {filteredItems.map((item) => {
              const maxDiscount = Math.min(userBalance, item.swapyky_discount_max, item.price_uah);
              const priceAfterUserDiscount = item.price_uah - maxDiscount;
              const canCoverFull = userBalance >= item.price_uah && item.allow_full_swapyky_pay;

              return (
                <div
                  key={item.id}
                  className="bg-white rounded-3xl border-2 border-black p-4 shadow-[4px_4px_0px_#000] flex flex-col justify-between space-y-4 hover:-translate-y-1 transition-all"
                >
                  <div className="space-y-3">
                    {/* Item Image with Badges */}
                    <div className="relative aspect-[4/3] rounded-2xl border-2 border-black overflow-hidden bg-slate-100 shadow-[2px_2px_0px_#000]">
                      <img
                        src={item.image_url}
                        alt={item.title}
                        className="w-full h-full object-cover"
                      />
                      <div className="absolute top-2 left-2 bg-[#F6C12C] text-black text-[10px] font-black px-2 py-0.5 rounded-md border border-black shadow-xs">
                        {item.partner_name}
                      </div>
                      <div className="absolute top-2 right-2 bg-white text-black text-[10px] font-black px-2 py-0.5 rounded-full border border-black shadow-xs">
                        {item.tag}
                      </div>
                    </div>

                    {/* Title & Desc */}
                    <div>
                      <h3 className="text-xs sm:text-sm font-black text-black leading-snug line-clamp-2">
                        {item.title}
                      </h3>
                      <p className="text-[11px] text-slate-600 line-clamp-2 mt-1 leading-relaxed">
                        {item.description}
                      </p>
                    </div>
                  </div>

                  {/* Pricing and Action */}
                  <div className="pt-3 border-t-2 border-black/10 space-y-2">
                    <div className="flex items-baseline justify-between">
                      <div>
                        <span className="text-[10px] text-slate-500 font-bold block">Ціна в магазині</span>
                        <span className="text-base font-black text-black">{item.price_uah} ₴</span>
                      </div>

                      <div className="text-right">
                        <span className="text-[10px] text-slate-500 font-bold block">Знижка за монети</span>
                        <span className="text-xs font-black text-[#DE3178] inline-flex items-center gap-1 justify-end">
                          <span>до -{item.swapyky_discount_max}</span>
                          <SwapCoin size="xs" />
                        </span>
                      </div>
                    </div>

                    {/* Available for current user */}
                    {userBalance > 0 ? (
                      <div className="text-[10px] font-bold text-emerald-800 bg-[#DCF3E5] px-2 py-1 rounded-lg border border-black flex items-center justify-between">
                        <span>Ваша ціна зі знижкою:</span>
                        <span className="font-black text-xs">{priceAfterUserDiscount} ₴</span>
                      </div>
                    ) : (
                      <div className="text-[10px] font-bold text-slate-500 bg-slate-50 px-2 py-1 rounded-lg border border-black/20 text-center">
                        Отримайте монети за обміни або благодійність
                      </div>
                    )}

                    <button
                      type="button"
                      onClick={() => handleOpenBuyModal(item)}
                      disabled={userBalance < 10}
                      className="w-full py-2.5 rounded-xl bg-[#DE3178] hover:bg-[#C92268] disabled:opacity-50 text-white text-xs font-black border-2 border-black shadow-[2px_2px_0px_#000] btn-keyboard flex items-center justify-center gap-1.5"
                    >
                      <Sparkles className="w-3.5 h-3.5 fill-[#F6C12C] text-[#F6C12C]" />
                      <span className="inline-flex items-center gap-1">
                        <span>{canCoverFull ? 'Отримати 100% за' : 'Списати'}</span>
                        <SwapCoin size="xs" />
                      </span>
                    </button>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      )}

      {/* 5. Tab B: User Generated Vouchers */}
      {activeTab === 'vouchers' && (
        <div className="space-y-4 max-w-2xl mx-auto">
          {userVouchers.length === 0 ? (
            <div className="bg-white rounded-3xl border-2 border-black p-8 sm:p-12 text-center space-y-3 shadow-[6px_6px_0px_#000]">
              <div className="text-3xl">🎟️</div>
              <h3 className="text-lg font-black text-black">У вас поки немає отриманих сертифікатів</h3>
              <p className="text-xs text-slate-600 font-medium max-w-sm mx-auto">
                Оберіть товар або сертифікат у каталозі партнерів вище та спишіть свої накопичені монети, щоб отримати миттєвий промокод на знижку.
              </p>
              <button
                type="button"
                onClick={() => setActiveTab('catalog')}
                className="mt-2 px-5 py-2.5 rounded-xl bg-[#DE3178] text-white text-xs font-black border-2 border-black shadow-[2px_2px_0px_#000] btn-keyboard"
              >
                Перейти до каталогу
              </button>
            </div>
          ) : (
            <div className="space-y-3">
              {userVouchers.map((v) => (
                <div
                  key={v.id}
                  className="bg-white rounded-3xl border-2 border-black p-5 shadow-[4px_4px_0px_#000] space-y-3"
                >
                  <div className="flex items-start justify-between gap-3">
                    <div>
                      <span className="text-[10px] font-black px-2 py-0.5 rounded-md bg-[#F6C12C] border border-black inline-block mb-1">
                        {v.partner_name}
                      </span>
                      <h4 className="text-sm font-black text-black">{v.item_title}</h4>
                      <p className="text-xs text-emerald-800 font-bold mt-0.5 flex items-center gap-1">
                        <span>Знижка: -{v.discount_amount_uah} грн (списано {v.swapyky_spent}</span>
                        <SwapCoin size="xs" />
                        <span>)</span>
                      </p>
                    </div>

                    <span className="text-[10px] font-bold text-slate-400">
                      {new Date(v.created_at).toLocaleDateString('uk-UA')}
                    </span>
                  </div>

                  {/* Promo Code Box */}
                  <div className="p-3 rounded-2xl bg-[#FFF8E7] border-2 border-dashed border-black flex items-center justify-between gap-3">
                    <div>
                      <div className="text-[10px] font-bold text-slate-500 uppercase">
                        Промокод на касі або онлайн
                      </div>
                      <div className="font-mono text-base font-black tracking-wider text-black">
                        {v.voucher_code}
                      </div>
                    </div>

                    <button
                      type="button"
                      onClick={() => handleCopyVoucher(v.voucher_code)}
                      className="px-3 py-1.5 rounded-xl bg-white hover:bg-slate-100 border-2 border-black text-xs font-black shadow-[1px_1px_0px_#000] btn-keyboard inline-flex items-center gap-1.5"
                    >
                      <Copy className="w-3.5 h-3.5" />
                      <span>Скопіювати</span>
                    </button>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      )}

      {/* 6. Modal: Spend Coins on Partner Item */}
      {selectedItemToBuy && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-4 bg-black/65 backdrop-blur-xs animate-in fade-in duration-150">
          <div className="bg-[#FBF8F1] rounded-3xl border-2 border-black max-w-lg w-full max-h-[92vh] overflow-y-auto custom-scrollbar shadow-[8px_8px_0px_#000] relative p-5 sm:p-6 space-y-5 animate-in zoom-in-95 duration-150">
            {/* Close Button */}
            <button
              onClick={() => setSelectedItemToBuy(null)}
              className="absolute top-4 right-4 z-10 w-9 h-9 rounded-full bg-white border-2 border-black flex items-center justify-center hover:bg-slate-100 text-black shadow-[2px_2px_0px_#000] btn-keyboard"
              aria-label="Закрити"
            >
              <X className="w-5 h-5 stroke-[2.5]" />
            </button>

            {justGeneratedVoucher ? (
              /* Success Voucher Screen */
              <div className="text-center space-y-4 py-2">
                <div className="w-14 h-14 rounded-full bg-[#DCF3E5] border-2 border-black flex items-center justify-center mx-auto text-2xl shadow-[2px_2px_0px_#000]">
                  🎉
                </div>
                <div>
                  <h3 className="text-xl font-black text-black">
                    Сертифікат успішно згенеровано!
                  </h3>
                  <p className="text-xs text-slate-600 font-medium mt-1">
                    Списано <strong>{justGeneratedVoucher.swapyky_spent}</strong> монет. Ви отримали знижку{' '}
                    <strong>{justGeneratedVoucher.discount_amount_uah} грн</strong> для «{justGeneratedVoucher.partner_name}».
                  </p>
                </div>

                <div className="bg-white rounded-2xl border-2 border-black p-4 shadow-[4px_4px_0px_#000] space-y-2">
                  <div className="text-[10px] font-black uppercase text-slate-500">
                    Ваш персональний промокод:
                  </div>
                  <div className="font-mono text-2xl font-black tracking-widest text-[#DE3178] select-all">
                    {justGeneratedVoucher.voucher_code}
                  </div>
                  <button
                    type="button"
                    onClick={() => handleCopyVoucher(justGeneratedVoucher.voucher_code)}
                    className="w-full py-2 rounded-xl bg-[#F6C12C] hover:bg-[#eab320] border-2 border-black text-xs font-black shadow-[2px_2px_0px_#000] btn-keyboard inline-flex items-center justify-center gap-1.5"
                  >
                    {copiedCode ? <Check className="w-4 h-4 stroke-[3]" /> : <Copy className="w-4 h-4" />}
                    <span>{copiedCode ? 'Скопійовано у буфер!' : 'Скопіювати промокод'}</span>
                  </button>
                </div>

                <div className="text-left bg-[#FFF8E7] rounded-xl border border-black/30 p-3 text-[11px] text-slate-700 font-medium space-y-1">
                  <div className="font-black text-black flex items-center gap-1">
                    <ShieldCheck className="w-3.5 h-3.5 text-emerald-700" />
                    <span>Як скористатися:</span>
                  </div>
                  <p>1. Назвіть цей код касиру в магазині {justGeneratedVoucher.partner_name} або введіть у кошику при оформленні онлайн-замовлення.</p>
                  <p>2. Сума замовлення зменшиться на {justGeneratedVoucher.discount_amount_uah} грн.</p>
                </div>

                <button
                  type="button"
                  onClick={() => {
                    setSelectedItemToBuy(null);
                    setActiveTab('vouchers');
                  }}
                  className="w-full py-3 rounded-2xl bg-black text-white text-xs font-black btn-keyboard"
                >
                  Зрозуміло, перейти до моїх сертифікатів
                </button>
              </div>
            ) : (
              /* Calculation & Confirmation Screen */
              <div className="space-y-4">
                <div className="pr-8">
                  <span className="text-[10px] font-black px-2 py-0.5 rounded-full bg-[#F6C12C] border border-black inline-block mb-1">
                    {selectedItemToBuy.partner_name}
                  </span>
                  <h3 className="text-lg font-black text-black leading-snug">
                    {selectedItemToBuy.title}
                  </h3>
                </div>

                {/* Pricing Summary */}
                <div className="bg-white rounded-2xl border-2 border-black p-4 shadow-[2px_2px_0px_#000] flex items-center justify-between">
                  <div>
                    <span className="text-[10px] font-bold text-slate-500 block">Повна ціна товару</span>
                    <span className="text-base font-black text-black">{selectedItemToBuy.price_uah} ₴</span>
                  </div>
                  <div className="text-right">
                    <span className="text-[10px] font-bold text-slate-500 block">Ваш баланс</span>
                    <span className="text-base font-black text-emerald-800 flex items-center justify-end gap-1.5">
                      <span>{userBalance}</span>
                      <SwapCoin size="xs" />
                    </span>
                  </div>
                </div>

                {/* Slider / Spend Amount Picker */}
                <div className="space-y-2">
                  <div className="flex items-center justify-between text-xs font-black">
                    <span>Скільки монет списати:</span>
                    <span className="text-[#DE3178] text-sm tabular-nums flex items-center gap-1">
                      <span>{customSpendAmount}</span>
                      <SwapCoin size="xs" />
                    </span>
                  </div>

                  <input
                    type="range"
                    min={10}
                    max={Math.min(userBalance, selectedItemToBuy.swapyky_discount_max, selectedItemToBuy.price_uah)}
                    step={10}
                    value={customSpendAmount}
                    onChange={(e) => setCustomSpendAmount(Number(e.target.value))}
                    className="w-full accent-[#DE3178] cursor-pointer"
                  />

                  {/* Preset quick buttons */}
                  <div className="grid grid-cols-3 gap-2 pt-1">
                    {[50, 100, Math.min(userBalance, selectedItemToBuy.swapyky_discount_max, selectedItemToBuy.price_uah)].map(
                      (amt, idx) => (
                        <button
                          key={idx}
                          type="button"
                          onClick={() => setCustomSpendAmount(amt)}
                          disabled={amt > userBalance}
                          className={`py-1.5 rounded-xl border border-black text-[11px] font-bold transition-all ${
                            customSpendAmount === amt
                              ? 'bg-[#FEE2EE] text-[#DE3178] font-black shadow-[1px_1px_0px_#000]'
                              : 'bg-white text-slate-700 hover:bg-slate-50'
                          }`}
                        >
                          {idx === 2 ? 'Максимум' : (
                            <span className="inline-flex items-center gap-1">
                              <span>{amt}</span>
                              <SwapCoin size="xs" />
                            </span>
                          )}
                        </button>
                      )
                    )}
                  </div>
                </div>

                {/* Final Calculation Result */}
                <div className="bg-[#DCF3E5] rounded-2xl border-2 border-black p-4 space-y-1.5 shadow-[2px_2px_0px_#000]">
                  <div className="flex items-center justify-between text-xs font-bold text-slate-700">
                    <span>Знижка від сертифіката:</span>
                    <span className="text-emerald-950 font-black">-{customSpendAmount} грн</span>
                  </div>
                  <div className="flex items-center justify-between text-sm font-black text-black pt-1 border-t border-black/10">
                    <span>До сплати в магазині:</span>
                    <span className="text-base text-black">
                      {Math.max(0, selectedItemToBuy.price_uah - customSpendAmount)} ₴
                    </span>
                  </div>
                </div>

                {/* Confirmation Button */}
                <button
                  type="button"
                  onClick={handleConfirmSpend}
                  className="w-full py-3.5 rounded-2xl bg-[#DE3178] hover:bg-[#C92268] text-white text-xs sm:text-sm font-black border-2 border-black shadow-[3px_3px_0px_#000] btn-keyboard flex items-center justify-center gap-2"
                >
                  <Sparkles className="w-4 h-4 fill-[#F6C12C] text-[#F6C12C]" />
                  <span className="inline-flex items-center gap-1.5">
                    <span>Списати {customSpendAmount}</span>
                    <SwapCoin size="xs" />
                    <span>та отримати промокод</span>
                  </span>
                </button>
              </div>
            )}
          </div>
        </div>
      )}

      {/* 7. Achievements Modal Component */}
      <AchievementsModal
        isOpen={isAchievementsOpen}
        onClose={() => setIsAchievementsOpen(false)}
      />
    </div>
  );
};
