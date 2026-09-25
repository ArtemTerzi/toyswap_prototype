# 08. Інструкції з розширення та технічного обслуговування

## 1. Рекомендації для подальшого масштабування

Цей розділ створений для штучних інтелектів (агентів) та інженерів, які в майбутньому будуть додавати новий функціонал або підключати бекенд до ToySwap.

---

## 2. Інтеграція хмарної бази даних (Firebase Firestore)

Поточна архітектура `AppContext.tsx` спроєктована за патерном репозиторію. Усі структури даних у `src/types.ts` відповідають структурі документів NoSQL:

### Рекомендована схема колекцій Firestore:
```
users/{userId}
  - full_name, email, phone, city, district, rating_avg, deals_completed

toys/{toyId}
  - user_id, title, category, target_age_group, condition, defects_description, photos, status

wishlists/{wishlistId}
  - user_id, desired_categories, desired_age_groups, updated_at

matches/{matchId}
  - user_1_id, toy_1_id, user_2_id, toy_2_id, status, matchScore, created_at

chats/{chatId}
  - match_id, user_1_id, user_2_id, status, is_completed
  /messages/{messageId}
    - sender_id, text, is_system_message, created_at

reviews/{reviewId}
  - match_id, reviewer_id, reviewed_user_id, rating, comment, tags, created_at
```

### Кроки підключення:
1. Викликати системний інструмент підключення `set_up_firebase` для веб-платформи.
2. Замінити локальні хуки `useState` у `AppContext.tsx` на підписки Firestore `onSnapshot`:
   ```typescript
   useEffect(() => {
     const unsub = onSnapshot(collection(db, 'toys'), (snapshot) => {
       const loadedToys = snapshot.docs.map(doc => ({ id: doc.id, ...doc.data() } as Toy));
       setToys(loadedToys);
     });
     return () => unsub();
   }, []);
   ```
3. Реалізувати серверні Cloud Functions для асинхронного запуску `runMatchingAlgorithm` при появі нового документа в колекції `toys`.

---

## 3. Інтеграція завантаження фотографій

Зараз у майстрі `AddToyModal.tsx` доступний вибір із типових якісних фотографій. Для завантаження реальних фото з камери смартфона:
1. Додати `<input type="file" accept="image/*" capture="environment" />`.
2. Завантажувати файл у Cloud Storage (або конвертувати у стиснений WebP через Canvas API на стороні клієнта).
3. Зберігати отриманий публічний URL у поле `photos: [uploadedUrl]`.

---

## 4. Геолокація та Google Maps Platform

Для розширення функціоналу радіуса пошуку обміну:
1. Інтегрувати Google Places Autocomplete для вибору точної адреси або мікрорайону при реєстрації.
2. Використовувати Distance Matrix API або просту формулу Haversine для розрахунку реальної дистанції між батьками:
   ```typescript
   function calculateDistance(lat1: number, lon1: number, lat2: number, lon2: number): number {
     // Розрахунок відстані в кілометрах
   }
   ```
3. Додати на картку збігу маркер: *«1,2 км від вас (12 хв пішки)»*.

---

## 5. Алгоритм кільцевого обміну (3-Way / Multi-Party Swaps)

Якщо прямий збіг $A \leftrightarrow B$ неможливий, можна шукати замкнений цикл із 3 або 4 батьків:
- Сім'я $A$ віддає конструктор сім'ї $B$.
- Сім'я $B$ віддає настільну гру сім'ї $C$.
- Сім'я $C$ віддає бізіборд сім'ї $A$.

Для цього будується спрямований граф бажань, де ребра означають сумісність, і запускається алгоритм пошуку простих циклів (наприклад, алгоритм Джонсона або Tarjan's SCC).

---

## 6. Чекліст валідації та тестування коду

Перед кожним збереженням змін обов'язково запускайте перевірку:

```bash
# 1. Перевірка відсутності помилок типізації
npm run lint

# 2. Перевірка успішності продакшн збірки
npm run build
```

При дотриманні цих правил проект залишатиметься стабільним, швидкодіючим та зручним для читання як розробниками, так і AI-агентами.
