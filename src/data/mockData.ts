import { User, Toy, Wishlist, Match, Chat, Message, Review, Achievement, PartnerItem } from '../types';
import avatarAndriy from '../assets/images/avatar_andriy_1790189276997.jpg';
import avatarOlena from '../assets/images/avatar_olena_1790189266713.jpg';
import carcassonneGame from '../assets/images/carcassonne_game_1790189255537.jpg';
import legoDuploZoo from '../assets/images/lego_duplo_zoo_1790189233414.jpg';
import woodenBusyboard from '../assets/images/wooden_busyboard_1790189245463.jpg';
import barbieDollHouse from '../assets/images/barbie_doll_house_1790196968016.jpg';
import hotwheelsTrackSet from '../assets/images/hotwheels_track_set_1790196978567.jpg';
import kidsScooterOutdoor from '../assets/images/kids_scooter_outdoor_1790196989147.jpg';
import babyMusicalPyramid from '../assets/images/baby_musical_pyramid_1790197003647.jpg';
import magneticConstructor from '../assets/images/magnetic_constructor_1790197015385.jpg';

export const CATEGORY_LABELS: Record<string, string> = {
  Constructors: 'Конструктори & LEGO',
  'Board Games': 'Настільні ігри',
  Educational: 'Розвиваючі & Монтессорі',
  'Dolls & Figures': 'Ляльки та фігурки',
  'Vehicles & Transport': 'Транспорт & Машинки',
  'Active & Outdoor': 'Активні ігри & Спорт',
  'Baby Toys': 'Іграшки для малюків',
};

export const CONDITION_LABELS: Record<string, { label: string; desc: string }> =
  {
    like_new: {
      label: 'Ідеальний (як нова)',
      desc: 'Без слідів використання, повний комплект',
    },
    good: {
      label: 'Гарний стан',
      desc: 'Усі деталі на місці, мінімальні сліди гри',
    },
    acceptable: {
      label: 'Є сліди активної гри',
      desc: 'Ціла і безпечна, без критичних дефектів',
    },
  };

export const AGE_GROUP_LABELS: Record<string, string> = {
  '0-1': '0-1 рік',
  '1-3': '1-3 роки',
  '3-5': '3-5 років',
  '6-8': '6-8 років',
  '9-12': '9-12 років',
};

export const INITIAL_USERS: User[] = [
  {
    id: 'user-olena',
    email: 'olena.kyiv@gmail.com',
    phone: '+380 67 123 4567',
    full_name: 'Олена Шевченко',
    avatar_url: avatarOlena,
    city: 'Київ',
    district: 'Печерськ / Центр',
    child_age: 3,
    child_name: 'Син Марко (3 роки)',
    rating_avg: 5.0,
    deals_completed: 4,
    swapyky_balance: 150,
    donated_to_charity_count: 0,
    created_at: '2026-01-15T10:00:00Z',
  },
  {
    id: 'user-andriy',
    email: 'andriy.k@gmail.com',
    phone: '+380 50 987 6543',
    full_name: 'Андрій Ковальчук',
    avatar_url: avatarAndriy,
    city: 'Київ',
    district: 'Поділ',
    child_age: 4,
    child_name: 'Донька Софія (4 роки)',
    rating_avg: 4.9,
    deals_completed: 3,
    swapyky_balance: 120,
    donated_to_charity_count: 0,
    created_at: '2026-02-01T12:00:00Z',
  },
  {
    id: 'user-maria',
    email: 'maria.b@gmail.com',
    phone: '+380 93 456 7890',
    full_name: 'Марія Бондаренко',
    avatar_url:
      'https://images.unsplash.com/photo-1544005313-94ddf0286df2?w=150&auto=format&fit=crop&q=80',
    city: 'Київ',
    district: 'Оболонь',
    child_age: 5,
    child_name: 'Син Лука (5 років)',
    rating_avg: 5.0,
    deals_completed: 6,
    swapyky_balance: 240,
    donated_to_charity_count: 1,
    created_at: '2026-02-10T15:30:00Z',
  },
  {
    id: 'user-taras',
    email: 'taras.k@gmail.com',
    phone: '+380 63 222 3344',
    full_name: 'Тарас Мельник',
    avatar_url:
      'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=150&auto=format&fit=crop&q=80',
    city: 'Київ',
    district: 'Позняки / Дарниця',
    child_age: 6,
    child_name: 'Донька Аліса (6 років)',
    rating_avg: 4.8,
    deals_completed: 5,
    swapyky_balance: 90,
    donated_to_charity_count: 0,
    created_at: '2026-03-01T10:00:00Z',
  },
];

export const INITIAL_TOYS: Toy[] = [
  {
    id: 'toy-duplo-zoo',
    user_id: 'user-olena',
    title: 'LEGO Duplo Великий Зоопарк з тваринами',
    category: 'Constructors',
    target_age_group: '1-3',
    condition: 'like_new',
    defects_description:
      'Коробка збережена, всі фігурки звірят (слон, жираф, лев) на місці. Син виріс.',
    photos: [legoDuploZoo],
    status: 'active',
    created_at: '2026-09-20T10:00:00Z',
  },
  {
    id: 'toy-olena-old-sorter',
    user_id: 'user-olena',
    title: 'Дерев’яний сортер-лабіринт «Тваринний світ» та рахунки',
    category: 'Educational',
    target_age_group: '1-3',
    condition: 'good',
    defects_description:
      'Натуральне дерево, якісні безпечні фарби. На поличці вже понад 120 днів, дитина виросла, готові передати для діток.',
    photos: [woodenBusyboard],
    status: 'active',
    created_at: '2026-05-10T10:00:00Z', // >135 days ago (eligible for charity!)
  },
  {
    id: 'toy-busyboard',
    user_id: 'user-andriy',
    title: 'Розвиваючий дерев’яний бізіборд сортер Montessori',
    category: 'Educational',
    target_age_group: '3-5',
    condition: 'like_new',
    defects_description:
      'Якісне еко-дерево, безпечні шестерні, замочки та лабіринт. Донька освоїла всі механізми.',
    photos: [woodenBusyboard],
    status: 'active',
    created_at: '2026-09-21T11:00:00Z',
  },
  {
    id: 'toy-carcassonne',
    user_id: 'user-maria',
    title: 'Настільна сімейна гра Carcassonne Junior (Діти Каркассона)',
    category: 'Board Games',
    target_age_group: '3-5',
    condition: 'like_new',
    defects_description:
      'Усі 32 дерев’яні фігурки та тайли замку в ідеальному стані. Грали дбайливо.',
    photos: [carcassonneGame],
    status: 'active',
    created_at: '2026-09-22T09:30:00Z',
  },
  {
    id: 'toy-barbie-house',
    user_id: 'user-taras',
    title: 'Будиночок мрії для ляльок Barbie з меблями',
    category: 'Dolls & Figures',
    target_age_group: '6-8',
    condition: 'like_new',
    defects_description:
      'Двоповерховий будиночок із ліжечком, кухнею та кріслами. Донька дуже дбайливо гралася, все ціле.',
    photos: [barbieDollHouse],
    status: 'active',
    created_at: '2026-09-22T11:00:00Z',
  },
  {
    id: 'toy-hotwheels-track',
    user_id: 'user-andriy',
    title: 'Автотрек Hot Wheels Ultimate Garage з мертвою петлею',
    category: 'Vehicles & Transport',
    target_age_group: '6-8',
    condition: 'good',
    defects_description:
      'Величезний трек з пусковим механізмом. Усі з’єднання працюють бездоганно, додаємо 2 фірмові машинки.',
    photos: [hotwheelsTrackSet],
    status: 'active',
    created_at: '2026-09-22T12:00:00Z',
  },
  {
    id: 'toy-kids-scooter',
    user_id: 'user-maria',
    title: 'Триколісний дитячий самокат з LED колесами, що світяться',
    category: 'Active & Outdoor',
    target_age_group: '3-5',
    condition: 'like_new',
    defects_description:
      'Кермо регулюється за висотою, м’який плавний хід, світяться всі три колеса при русі.',
    photos: [kidsScooterOutdoor],
    status: 'active',
    created_at: '2026-05-05T13:00:00Z', // >140 days ago
  },
  {
    id: 'toy-baby-pyramid',
    user_id: 'user-olena',
    title: 'Музична пірамідка-неваляйка з сенсорними кільцями',
    category: 'Baby Toys',
    target_age_group: '0-1',
    condition: 'like_new',
    defects_description:
      'Безпечні пастельні кільця різної текстури з брязкальцями всередині. Чиста, без жодних подряпин. На поличці понад 160 днів.',
    photos: [babyMusicalPyramid],
    status: 'active',
    created_at: '2026-04-14T11:00:00Z', // >160 days ago (eligible for charity!)
  },
  {
    id: 'toy-xylophone-music',
    user_id: 'user-olena',
    title: 'Дерев’яний ксилофон з кольоровими металевими клавішами',
    category: 'Educational',
    target_age_group: '1-3',
    condition: 'good',
    defects_description:
      'Яскравий мелодійний ксилофон на 8 тонів з паличками. На поличці вже понад 125 днів, готові передати на благодійність або обміняти.',
    photos: [woodenBusyboard],
    status: 'active',
    created_at: '2026-05-18T09:30:00Z', // >130 days ago (eligible for charity!)
  },
  {
    id: 'toy-wooden-cubes',
    user_id: 'user-olena',
    title: 'Дерев’яний еко-конструктор Cubika «Місто та машинки» (55 деталей)',
    category: 'Constructors',
    target_age_group: '3-5',
    condition: 'like_new',
    defects_description:
      'Натуральне карпатське дерево, безпечні фарби на водній основі. Будівлі, машинки, знаки.',
    photos: [woodenBusyboard],
    status: 'active',
    created_at: '2026-09-22T13:45:00Z',
  },
  {
    id: 'toy-magnetic-tiles',
    user_id: 'user-taras',
    title: 'Магнітний 3D конструктор Магформерс (64 деталі)',
    category: 'Constructors',
    target_age_group: '3-5',
    condition: 'like_new',
    defects_description:
      'Повний набір неодимових магнітних пластин: квадрати, трикутники, вікна. Дозволяє будувати замки й машинки.',
    photos: [magneticConstructor],
    status: 'active',
    created_at: '2026-09-22T14:00:00Z',
  },
];

export const INITIAL_WISHLISTS: Wishlist[] = [
  {
    id: 'wish-olena',
    user_id: 'user-olena',
    desired_categories: ['Educational', 'Vehicles & Transport', 'Constructors', 'Board Games'],
    desired_age_groups: ['3-5', '6-8'],
    updated_at: '2026-09-21T08:00:00Z',
  },
  {
    id: 'wish-andriy',
    user_id: 'user-andriy',
    desired_categories: ['Constructors'],
    desired_age_groups: ['1-3', '3-5'],
    updated_at: '2026-09-21T09:00:00Z',
  },
  {
    id: 'wish-maria',
    user_id: 'user-maria',
    desired_categories: ['Vehicles & Transport', 'Constructors'],
    desired_age_groups: ['3-5', '6-8'],
    updated_at: '2026-09-21T10:00:00Z',
  },
  {
    id: 'wish-taras',
    user_id: 'user-taras',
    desired_categories: ['Baby Toys', 'Constructors'],
    desired_age_groups: ['0-1', '1-3'],
    updated_at: '2026-09-21T11:00:00Z',
  },
];

export const INITIAL_MATCHES: Match[] = [
  {
    id: 'match-duplo-busyboard',
    user_1_id: 'user-olena',
    toy_1_id: 'toy-duplo-zoo',
    user_2_id: 'user-andriy',
    toy_2_id: 'toy-busyboard',
    status: 'mutual_accepted', // allows viewing the matched card and instant chat access
    created_at: '2026-09-22T14:30:00Z',
    matchScore: 98,
  },
  {
    id: 'match-olena-maria',
    user_1_id: 'user-olena',
    toy_1_id: 'toy-wooden-cubes',
    user_2_id: 'user-maria',
    toy_2_id: 'toy-carcassonne',
    status: 'suggested',
    created_at: '2026-09-22T15:10:00Z',
    matchScore: 95,
  },
  {
    id: 'match-olena-taras',
    user_1_id: 'user-olena',
    toy_1_id: 'toy-baby-pyramid',
    user_2_id: 'user-taras',
    toy_2_id: 'toy-magnetic-tiles',
    status: 'suggested',
    created_at: '2026-09-22T16:00:00Z',
    matchScore: 92,
  },
];

export const INITIAL_CHATS: Chat[] = [
  {
    id: 'chat-match-1',
    match_id: 'match-duplo-busyboard',
    user_1_id: 'user-olena',
    user_2_id: 'user-andriy',
    status: 'closed', // completed swap for pitch demo
    is_completed: true,
    confirmed_by_user1: true,
    confirmed_by_user2: true,
    created_at: '2026-09-22T14:35:00Z',
  },
];

export const INITIAL_MESSAGES: Message[] = [
  {
    id: 'msg-sys-1',
    chat_id: 'chat-match-1',
    sender_id: 'system',
    text: '🎉 Взаємний збіг підтверджено! Олена віддає "LEGO Duplo Зоопарк", Андрій віддає "Бізіборд Montessori". Домовтеся про зручний спосіб обміну.',
    is_system_message: true,
    created_at: '2026-09-22T14:35:10Z',
  },
  {
    id: 'msg-1',
    chat_id: 'chat-match-1',
    sender_id: 'user-olena',
    text: 'Вітаю, Андрію! Наш Марко саме дуже хоче бізіборд із замочками! А вашій доньці підійде наш Duplo Зоопарк?',
    created_at: '2026-09-22T14:38:00Z',
  },
  {
    id: 'msg-2',
    chat_id: 'chat-match-1',
    sender_id: 'user-andriy',
    text: 'Доброго дня, Олено! Так, Софійка обожнює тварин і конструктори, ідеальний обмін! Бізіборд у нас як новий, усі елементи чисті та цілі.',
    created_at: '2026-09-22T14:40:20Z',
  },
  {
    id: 'msg-3',
    chat_id: 'chat-match-1',
    sender_id: 'user-olena',
    text: 'Чудово! Ми живемо на Печерську, але часто буваємо в центрі або можемо перетнутися біля парку Шевченка, або через поштомат Нової Пошти.',
    created_at: '2026-09-22T14:43:10Z',
  },
  {
    id: 'msg-4',
    chat_id: 'chat-match-1',
    sender_id: 'user-andriy',
    text: 'Давайте біля входу в парк Шевченка сьогодні о 18:00. Якраз гулятимемо після садочка! Буду у синій куртці.',
    created_at: '2026-09-22T14:45:00Z',
  },
  {
    id: 'msg-5',
    chat_id: 'chat-match-1',
    sender_id: 'user-olena',
    text: 'Домовилися! До зустрічі о 18:00!',
    created_at: '2026-09-22T14:46:15Z',
  },
  {
    id: 'msg-sys-2',
    chat_id: 'chat-match-1',
    sender_id: 'system',
    text: '🤝 Обидві сторони зустрілися та натиснули "Підтвердити успішний обмін". Угода успішно завершена. Будь ласка, оцініть досвід обміну з Андрієм!',
    is_system_message: true,
    created_at: '2026-09-22T18:25:00Z',
  },
];

export const INITIAL_REVIEWS: Review[] = [
  {
    id: 'rev-1',
    match_id: 'match-duplo-busyboard',
    reviewer_id: 'user-andriy',
    reviewed_user_id: 'user-olena',
    rating: 5,
    comment:
      'Чудовий обмін! LEGO Duplo в ідеальному стані, чистенький, всі деталі на місці. Донька в захваті, грається вже другий день. Олена дуже приємна та пунктуальна!',
    tags: ['Ідеальний стан іграшки', 'Пунктуальність', 'Чесний обмін'],
    created_at: '2026-09-22T18:30:00Z',
  },
  {
    id: 'rev-2',
    match_id: 'match-duplo-busyboard',
    reviewer_id: 'user-olena',
    reviewed_user_id: 'user-andriy',
    rating: 5,
    comment:
      'Дерев’яний бізіборд просто супер! Дитина зацікавлено крутить замочки та шестерні. Андрій швидко відповів і вчасно зустрівся біля парку. Рекомендую!',
    tags: ['Ідеальний стан', 'Пунктуальність', 'Чесний обмін'],
    created_at: '2026-09-22T18:35:00Z',
  },
  {
    id: 'rev-3',
    match_id: 'match-carcassonne-custom',
    reviewer_id: 'user-taras',
    reviewed_user_id: 'user-maria',
    rating: 5,
    comment:
      'Гра Carcassonne збереглася так, ніби її щойно відкрили з плівки. Марія приємна мама, обмін пройшов легко та комфортно!',
    tags: ['Повний комплект', 'Чиста та безпечна', 'Чесний обмін'],
    created_at: '2026-09-21T16:00:00Z',
  },
  {
    id: 'rev-4',
    match_id: 'match-barbie-custom',
    reviewer_id: 'user-maria',
    reviewed_user_id: 'user-taras',
    rating: 5,
    comment:
      'Всі меблі для ляльок на місці, будиночок міцний та чистий. Тарас ввічливий і відповідальний тато. Дякуємо за радість дитині!',
    tags: ['Ідеальний стан', 'Пунктуальність', 'Чесний обмін'],
    created_at: '2026-09-20T19:20:00Z',
  },
];

export const INITIAL_ACHIEVEMENTS: Achievement[] = [
  {
    id: 'ach-first-toy',
    title: 'Перший лот',
    description: 'Опублікуйте першу дитячу іграшку на своїй поличці',
    icon: '🧸',
    reward_swapyky: 50,
    current_progress: 2,
    target_progress: 1,
    unit: 'іграшка',
    is_unlocked: true,
    is_claimed: true,
  },
  {
    id: 'ach-first-swap',
    title: 'Перший успішний бартер',
    description: 'Здійсніть перший підтверджений обмін без жодних грошей',
    icon: '🤝',
    reward_swapyky: 100,
    current_progress: 4,
    target_progress: 1,
    unit: 'обмін',
    is_unlocked: true,
    is_claimed: false, // Ready to claim!
  },
  {
    id: 'ach-eco-family',
    title: 'Еко-родина року',
    description: 'Здійсніть 3 або більше успішних обмінів, подарувавши друге життя речам',
    icon: '🌱',
    reward_swapyky: 150,
    current_progress: 4,
    target_progress: 3,
    unit: 'обміни',
    is_unlocked: true,
    is_claimed: false, // Ready to claim!
  },
  {
    id: 'ach-collector',
    title: 'Щедра поличка',
    description: 'Додайте 3 або більше іграшок на поличку для більшої кількості збігів',
    icon: '📦',
    reward_swapyky: 80,
    current_progress: 2,
    target_progress: 3,
    unit: 'іграшки',
    is_unlocked: false,
    is_claimed: false,
  },
  {
    id: 'ach-charity',
    title: 'Добре серце',
    description: 'Передайте іграшку, що чекає понад 120 днів, на благодійність дітям',
    icon: '❤️',
    reward_swapyky: 100,
    current_progress: 0,
    target_progress: 1,
    unit: 'передача',
    is_unlocked: false,
    is_claimed: false,
  },
  {
    id: 'ach-five-stars',
    title: 'Зірковий рейтинг',
    description: 'Отримайте бездоганну оцінку 5.0 від іншого батька за чесний обмін',
    icon: '⭐',
    reward_swapyky: 70,
    current_progress: 5,
    target_progress: 5,
    unit: 'зірок',
    is_unlocked: true,
    is_claimed: false, // Ready to claim!
  },
  {
    id: 'ach-wishlist',
    title: 'Компас бажань',
    description: 'Налаштуйте вік та бажані категорії у розділі «Хотілки»',
    icon: '🎯',
    reward_swapyky: 50,
    current_progress: 1,
    target_progress: 1,
    unit: 'налаштовано',
    is_unlocked: true,
    is_claimed: true,
  },
];

export const INITIAL_PARTNER_ITEMS: PartnerItem[] = [
  {
    id: 'partner-lego-classic',
    partner_name: 'Будинок Іграшок',
    title: 'Конструктор LEGO Classic «Кубики для яскравої творчості»',
    description: 'Оригінальний набір з 450 деталей, різнокольорові кубики, оченята та коліщатка для безмежної фантазії.',
    image_url: legoDuploZoo,
    category: 'Constructors',
    price_uah: 599,
    swapyky_discount_max: 300,
    allow_full_swapyky_pay: true,
    tag: 'Хіт продажів',
  },
  {
    id: 'partner-voucher-bi-100',
    partner_name: 'Будинок Іграшок',
    title: 'Електронний сертифікат 100 грн на будь-які покупки',
    description: 'Миттєвий штрихкод/промокод. Можна використати у будь-якому фізичному магазині мережі або на сайті bi.ua.',
    image_url: 'https://images.unsplash.com/photo-1513151233558-d860c5398176?w=600&auto=format&fit=crop&q=80',
    category: 'Vouchers',
    price_uah: 100,
    swapyky_discount_max: 100,
    allow_full_swapyky_pay: true,
    tag: '100% за монети',
  },
  {
    id: 'partner-board-dixit',
    partner_name: 'Антошка',
    title: 'Настільна гра «Dixit (Діксіт)» класичне видання',
    description: 'Магічна гра в асоціації з 84 неймовірними художніми картами для затишних родинних вечорів.',
    image_url: carcassonneGame,
    category: 'Board Games',
    price_uah: 550,
    swapyky_discount_max: 250,
    allow_full_swapyky_pay: false,
    tag: '-45% за монети',
  },
  {
    id: 'partner-voucher-antoshka-200',
    partner_name: 'Антошка',
    title: 'Сертифікат 200 грн на іграшки та дитячий одяг',
    description: 'Діє у всіх магазинах «Антошка» по Україні. Покрийте ціну за рахунок накопичених монет.',
    image_url: 'https://images.unsplash.com/photo-1549465220-1a8b9238cd48?w=600&auto=format&fit=crop&q=80',
    category: 'Vouchers',
    price_uah: 200,
    swapyky_discount_max: 200,
    allow_full_swapyky_pay: true,
    tag: '100% за монети',
  },
  {
    id: 'partner-magna-tiles',
    partner_name: 'Kiddisvit',
    title: 'Магнітний 3D конструктор Magna-Tiles Clear Colors (32 дет.)',
    description: 'Напівпрозорі геометричні фігури з міцними безпечними неодимовими магнітами. Хіт STEM-освіти.',
    image_url: magneticConstructor,
    category: 'Constructors',
    price_uah: 799,
    swapyky_discount_max: 350,
    allow_full_swapyky_pay: false,
    tag: 'STEM Розвиток',
  },
  {
    id: 'partner-cubika-sorter',
    partner_name: 'Bi.ua',
    title: 'Дерев’яний сортер Cubika «Еко-експрес» Карпати',
    description: '100% екологічний явір та бук, фарби на водній основі з Німеччини, розвиток дрібної моторики від 1 року.',
    image_url: woodenBusyboard,
    category: 'Educational',
    price_uah: 360,
    swapyky_discount_max: 180,
    allow_full_swapyky_pay: true,
    tag: 'Еко-вибір',
  },
  {
    id: 'partner-voucher-panama-300',
    partner_name: 'Panama.ua',
    title: 'Промокод на знижку 300 грн на Panama.ua',
    description: 'Знижка на будь-яке замовлення іграшок або книг від 600 грн. Безкоштовна кур’єрська доставка додому.',
    image_url: 'https://images.unsplash.com/photo-1512909006721-3d6018887383?w=600&auto=format&fit=crop&q=80',
    category: 'Vouchers',
    price_uah: 300,
    swapyky_discount_max: 300,
    allow_full_swapyky_pay: true,
    tag: 'Знижка 300 грн',
  },
  {
    id: 'partner-hotwheels-premium',
    partner_name: 'Будинок Іграшок',
    title: 'Ігровий набір Hot Wheels Monster Trucks Арена руйнувань',
    description: 'Крутий трек з рухомими перешкодами та монстр-траком у комплекті. Ліцензійний Mattel.',
    image_url: hotwheelsTrackSet,
    category: 'Vehicles & Transport',
    price_uah: 699,
    swapyky_discount_max: 300,
    allow_full_swapyky_pay: false,
    tag: 'Топ хлопчикам',
  },
];
