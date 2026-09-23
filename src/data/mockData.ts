import { User, Toy, Wishlist, Match, Chat, Message, Review } from '../types';
import avatarAndriy from '../assets/images/avatar_andriy_1790189276997.jpg';
import avatarOlena from '../assets/images/avatar_olena_1790189266713.jpg';
import carcassonneGame from '../assets/images/carcassonne_game_1790189255537.jpg';
import legoDuploZoo from '../assets/images/lego_duplo_zoo_1790189233414.jpg';
import woodenBusyboard from '../assets/images/wooden_busyboard_1790189245463.jpg';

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
    created_at: '2026-02-10T15:30:00Z',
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
];

export const INITIAL_WISHLISTS: Wishlist[] = [
  {
    id: 'wish-olena',
    user_id: 'user-olena',
    desired_categories: ['Educational', 'Board Games'],
    desired_age_groups: ['3-5'],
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
    text: '🤝 Обидві сторони зустрілися та натиснули "Підтвердити успішний обмін". Угода завершена (0 грн). Будь ласка, оцініть досвід обміну з Андрієм!',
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
    tags: ['Ідеальний стан іграшки', 'Пунктуальність', 'Приємне спілкування'],
    created_at: '2026-09-22T18:30:00Z',
  },
];
