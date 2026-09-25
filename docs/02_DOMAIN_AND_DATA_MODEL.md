# 02. Доменна модель та структури даних

## 1. Концепція бізнес-домену ToySwap

Платформа побудована навколо концепції **«Чесний P2P Бартер Дитячими Іграшками (0 грн)»**:
- **Жодних фінансових розрахунків:** У додатку повністю відсутні ціни в гривнях, комісії або онлайн-оплати. Одиниця обміну — це інша якісна іграшка відповідної вікової категорії.
- **Взаємний 1-до-1 збіг (Double Coincidence of Wants):** Батько $A$ має іграшку, яку хоче Батько $B$, а Батько $B$ має іграшку, яку хоче Батько $A$.
- **Локальність (Hyper-local):** Обмін відбувається в межах одного міста або навіть району (наприклад, Київ: Печерськ, Поділ, Оболонь), щоб батькам було зручно зустрітися під час прогулянки з дітьми або скористатися поштоматом.
- **Гігієна та безпека:** Обов'язкова перевірка стану іграшок (відсутність гострих дефектів, чистота, комплектність деталей).
- **Репутація та довіра:** Система взаємних відгуків після закриття угоди формує середній рейтинг (`rating_avg`) та лічильник успішних обмінів (`deals_completed`).

---

## 2. Повний опис типів TypeScript (`src/types.ts`)

### 2.1 Категорії та переліки

#### Категорії іграшок (`ToyCategory`)
```typescript
export type ToyCategory =
  | 'Constructors'          // Конструктори & LEGO
  | 'Board Games'           // Настільні ігри
  | 'Educational'           // Розвиваючі & Монтессорі
  | 'Dolls & Figures'       // Ляльки та фігурки
  | 'Vehicles & Transport'  // Транспорт & Машинки
  | 'Active & Outdoor'      // Активні ігри & Спорт
  | 'Baby Toys';            // Іграшки для малюків
```

#### Вікові групи (`TargetAgeGroup`)
```typescript
export type TargetAgeGroup = '0-1' | '1-3' | '3-5' | '6-8' | '9-12';
```

#### Стан збереження (`ToyCondition`)
```typescript
export type ToyCondition =
  | 'like_new'    // Ідеальний (як нова): без слідів використання, повний комплект
  | 'good'        // Гарний стан: усі деталі на місці, мінімальні сліди гри
  | 'acceptable'; // Сліди активної гри: ціла і безпечна, без критичних дефектів
```

#### Життєвий цикл іграшки (`ToyStatus`)
```typescript
export type ToyStatus =
  | 'active'   // Опублікована, шукає пару для обміну
  | 'in_swap'  // Задіяна в поточному обговоренні збігу
  | 'swapped'  // Успішно обміняна, передана іншому власнику
  | 'archived';// Знята з обміну власником
```

---

### 2.2 Моделі даних

#### Користувач (`User`)
Представляє профіль одного з батьків у системі.
```typescript
export interface User {
  id: string;               // Унікальний ідентифікатор (напр., 'user-olena')
  email: string;            // Контактна електронна пошта
  phone: string;            // Номер телефону для зв'язку
  full_name: string;        // Прізвище та ім'я батька/матері
  avatar_url?: string;      // Посилання на фото профілю або локальний ассет
  city: string;             // Місто проживання (напр., 'Київ')
  district?: string;        // Район (напр., 'Печерськ / Центр')
  child_age: number;        // Вік дитини в роках (напр., 3)
  child_name?: string;      // Опис (напр., 'Син Марко (3 роки)')
  rating_avg: number;       // Середній рейтинг (від 1.0 до 5.0)
  deals_completed: number;  // Кількість успішно завершених обмінів
  created_at: string;       // ISO дата реєстрації
}
```

#### Іграшка (`Toy`)
Представляє лот на дитячій поличці користувача.
```typescript
export interface Toy {
  id: string;                 // Унікальний ID (напр., 'toy-1', 'toy-1790...')
  user_id: string;            // ID власника (зовнішній ключ до User.id)
  title: string;              // Назва іграшки
  category: ToyCategory;      // Категорія з переліку
  target_age_group: TargetAgeGroup; // Вікова категорія
  condition: ToyCondition;    // Стан збереження
  defects_description?: string;// Опис комплекту та можливих дефектів
  photos: string[];           // Масив URL або імпортованих зображень
  status: ToyStatus;          // Поточний статус життєвого циклу
  created_at: string;         // ISO дата створення
}
```

#### Список бажань (`Wishlist`)
Відображає, що саме шукає дитина конкретного користувача на заміну відданим іграшкам.
```typescript
export interface Wishlist {
  id: string;
  user_id: string;
  desired_categories: ToyCategory[];
  desired_age_groups: TargetAgeGroup[];
  updated_at: string;
}
```

#### Взаємний збіг (`Match`)
Зв'язує двох користувачів та дві конкретні іграшки в пару обміну.
```typescript
export type MatchStatus =
  | 'suggested'           // Запропоновано алгоритмом або користувачем
  | 'accepted_by_user1'   // Підтверджено першим користувачем
  | 'accepted_by_user2'   // Підтверджено другим користувачем
  | 'mutual_accepted'     // Обидві сторони підтвердили — відкривається чат
  | 'declined'            // Відхилено однією зі сторін
  | 'completed';          // Угода успішно відбулася

export interface Match {
  id: string;             // ID збігу (напр., 'match-1')
  user_1_id: string;      // ID першого користувача
  toy_1_id: string;       // ID іграшки першого користувача
  user_2_id: string;      // ID другого користувача
  toy_2_id: string;       // ID іграшки другого користувача
  status: MatchStatus;    // Поточний стан збігу
  created_at: string;     // ISO дата формування
  matchScore?: number;    // Відсоток сумісності (напр., 98)
}
```

#### Чат діалогу (`Chat`)
Захищена кімната для обговорення деталей передачі іграшок.
```typescript
export interface Chat {
  id: string;                 // ID чату (напр., 'chat-match-1')
  match_id: string;           // Посилання на пов'язаний Match.id
  user_1_id: string;          // Учасник 1
  user_2_id: string;          // Учасник 2
  status: 'active' | 'closed';// Статус активності
  created_at: string;
  is_completed?: boolean;     // Чи підтверджено фізичний обмін
  confirmed_by_user1?: boolean;
  confirmed_by_user2?: boolean;
}
```

#### Повідомлення чату (`Message`)
```typescript
export interface Message {
  id: string;
  chat_id: string;
  sender_id: string;          // User.id або 'system' для системних сповіщень
  text: string;
  is_system_message?: boolean;// Флаг системного повідомлення
  created_at: string;
}
```

#### Відгук після угоди (`Review`)
```typescript
export interface Review {
  id: string;
  match_id: string;           // Match.id, у рамках якого відбувся обмін
  reviewer_id: string;        // Хто залишає відгук (User.id)
  reviewed_user_id: string;   // Кому залишається відгук (User.id)
  rating: number;             // Оцінка від 1 до 5 зірок
  comment: string;            // Текстовий коментар
  tags?: string[];            // Бейджі (напр., ['Ідеальний стан', 'Пунктуальність'])
  created_at: string;
}
```

---

## 3. Діаграми життєвих циклів сутностей

### Життєвий цикл іграшки:
```
[Створено] ──> 'active' ──(Знайдено пару)──> 'in_swap' ──(Угоду підтверджено)──> 'swapped'
                  │                                  │
                  └──(Видалено/Приховано)──> 'archived'
```

### Життєвий цикл збігу (Match):
```
[Алгоритм виявив пару]
          │
          ▼
     'suggested'
     /         \
(Прийнято)    (Пропущено/Відхилено)
   /             \
  ▼               ▼
'mutual_accepted' 'declined'
  │
  ▼
[Створення Chat & відкриття діалогу]
  │
  ▼
(Підтвердження передачі обома батьками)
  │
  ▼
'completed' ──> [Відкриття ReviewModal]
```
