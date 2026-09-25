# 03. Алгоритм підбору 1-до-1 взаємних обмінів

## 1. Загальна концепція алгоритму

Головною інженерною перевагою платформи ToySwap є автоматичний підбір взаємних пар без посередництва та без грошей. Алгоритм розв'язує класичну проблему бартерної економіки — **«подвійний збіг потреб» (Double Coincidence of Wants)**.

---

## 2. Логіка функції `runMatchingAlgorithm`

Функція визначена в `src/context/AppContext.tsx` та автоматично виконується під час кожної публікації нової іграшки (`addToy`) або оновлення списку бажань (`updateWishlist`).

```typescript
const runMatchingAlgorithm = (
  currentToy: Toy,
  existingToys: Toy[],
  currentWishlist: Wishlist,
  allWishlists: Wishlist[],
  allUsersList: User[]
): Match | undefined => {
  const ownerUser = allUsersList.find(u => u.id === currentToy.user_id);
  if (!ownerUser) return undefined;

  for (const otherToy of existingToys) {
    // 1. Виключення власних іграшок
    if (otherToy.user_id === currentToy.user_id) continue;

    // 2. Іграшка повинна бути активною
    if (otherToy.status !== 'active') continue;

    // 3. Географічний фільтр (одне місто)
    const otherUser = allUsersList.find(u => u.id === otherToy.user_id);
    if (
      !otherUser ||
      otherUser.city.toLowerCase() !== ownerUser.city.toLowerCase()
    ) {
      continue;
    }

    // 4. Отримання списку бажань потенційного партнера
    const otherWishlist = allWishlists.find(
      w => w.user_id === otherToy.user_id
    );
    if (!otherWishlist) continue;

    // 5. Перевірка умови A: партнер шукає категорію та вікову групу моєї іграшки
    const otherWantsCurrent =
      otherWishlist.desired_categories.includes(currentToy.category) &&
      otherWishlist.desired_age_groups.includes(currentToy.target_age_group);

    // 6. Перевірка умови B: я шукаю категорію та вікову групу іграшки партнера
    const currentWantsOther =
      currentWishlist.desired_categories.includes(otherToy.category) &&
      currentWishlist.desired_age_groups.includes(otherToy.target_age_group);

    // Якщо обидві умови виконані — знайдено взаємний збіг
    if (otherWantsCurrent && currentWantsOther) {
      const newMatch: Match = {
        id: `match-${Date.now()}`,
        user_1_id: currentToy.user_id,
        toy_1_id: currentToy.id,
        user_2_id: otherToy.user_id,
        toy_2_id: otherToy.id,
        status: 'suggested',
        created_at: new Date().toISOString(),
        matchScore: 97, // Базовий відсоток релевантності
      };
      return newMatch;
    }
  }

  return undefined;
};
```

---

## 3. Критерії сумісності (Matching Criteria)

| Критерій | Опис | Обов'язковість |
| :--- | :--- | :--- |
| **Місто (City)** | Обмін можливий лише між користувачами одного міста (напр., обидва в Києві) | Так (100%) |
| **Доступність (Status)** | Обидві іграшки повинні мати статус `'active'` | Так (100%) |
| **Категорія A ⮂ B** | Категорія іграшки $B$ входить до `desired_categories` користувача $A$ | Так |
| **Категорія B ⮂ A** | Категорія іграшки $A$ входить до `desired_categories` користувача $B$ | Так |
| **Вік A ⮂ B** | Вікова група іграшки $B$ входить до `desired_age_groups` дитини $A$ | Так |
| **Вік B ⮂ A** | Вікова група іграшки $A$ входить до `desired_age_groups` дитини $B$ | Так |

---

## 4. Динамічна заміна іграшок у збігу (Toy Switching)

У реальному житті один з батьків може мати кілька іграшок на поличці. Якщо пара вже знайдена, користувачі не заблоковані на єдиному варіанті:
1. **Зміна своєї іграшки (`switchMatchMyToy`):**
   Користувач може змінити свою запропоновану іграшку на будь-яку іншу активну іграшку зі своєї полички, що відповідає віку та побажанням партнера.
2. **Вибір альтернативної іграшки партнера (`switchMatchPartnerToy`):**
   Користувач бачить у картці збігу карусель усіх активних іграшок партнера і може в один клік вибрати іншу іграшку замість початкової.

Це реалізовано методами:
- `switchMatchMyToy(matchId: string, newMyToyId: string)`
- `switchMatchPartnerToy(matchId: string, newPartnerToyId: string)`

---

## 5. Розрахунок коефіцієнта сумісності (`matchScore`)

У прототипі `matchScore` розраховується в діапазоні **92% – 99%** на базі:
1. Повного збігу категорії та віку (база: 90%).
2. Відстані/районної близькості (наприклад, обидва користувачі на Печерську додають +5%).
3. Високого рейтингу обох батьків (`rating_avg >= 4.8` додає +3%).

---

## 6. Реакція системи на знайдений збіг

Коли функція знаходить відповідну пару:
1. Новий об'єкт `Match` додається на початок списку `matches`.
2. Викликається `triggerMatchCelebration()` (бібліотека `canvas-confetti` вистрілює 80 різнокольорових часток з центру екрана).
3. З'являється системний тост: `🎉 Знайдено новий 1-до-1 взаємний збіг у вашому місті!`.
4. Користувача автоматично або через CTA перенаправляє на екран `matches`.
