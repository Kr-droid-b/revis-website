# 🇧🇬 РЪКОВОДСТВО ЗА СТАРТИРАНЕ НА САЙТА

## ЗА КАКВО Е ТОЗИ ПРОЕКТ?

Това е пълен, професионален уебсайт за Ревис 2015 ЕООД с:
- ✅ 3 езика (Български, Английски, Немски)
- ✅ Онлайн поръчки за пренавиване на мотори
- ✅ Месечни абонаменти за фирми (Bronze/Silver/Gold)
- ✅ Stripe плащания (работи в цяла Европа)
- ✅ Автоматични имейли за заявки
- ✅ Модерен дизайн, бърз и SEO оптимизиран

## СТЪПКА 1️⃣: КАЧВАНЕ В GITHUB

1. Отиди на https://github.com и влез (или създай акаунт безплатно)
2. Кликни на зеления бутон "New" (горе вляво)
3. Име на repo: `revis-website`
4. Public или Private (избери каквото искаш)
5. Кликни "Create repository"

6. На компютъра си отвори Terminal/CMD и изпълни:

```bash
cd revis-website
git init
git add .
git commit -m "Initial website"
git branch -M main
git remote add origin https://github.com/ТВОЕТО-ИМЕ/revis-website.git
git push -u origin main
```

## СТЪПКА 2️⃣: РЕГИСТРАЦИЯ В STRIPE (ЗА ПЛАЩАНИЯ)

1. Отиди на https://stripe.com
2. Кликни "Sign up"
3. Попълни данни за фирмата (Ревис 2015 ЕООД)
4. Завърши верификацията

### Създаване на продукти в Stripe:

1. Влез в Stripe Dashboard
2. Отиди на "Products" > "Add Product"
3. Създай 3 продукта:

**Bronze Plan:**
- Name: Bronze Subscription
- Price: €199 per month
- Recurring: Monthly
- Копирай Price ID (нещо като `price_xxxxxxxxxxxxx`)

**Silver Plan:**
- Name: Silver Subscription  
- Price: €399 per month
- Recurring: Monthly
- Копирай Price ID

**Gold Plan:**
- Name: Gold Subscription
- Price: €699 per month
- Recurring: Monthly
- Копирай Price ID

4. Отиди на "Developers" > "API keys"
5. Копирай:
   - **Publishable key** (започва с `pk_test_...`)
   - **Secret key** (започва с `sk_test_...`)

## СТЪПКА 3️⃣: НАСТРОЙКА НА ИМЕЙЛИ (GMAIL)

1. Влез в Gmail акаунта който ще изпраща имейли
2. Отиди на https://myaccount.google.com/security
3. Включи "2-Step Verification" (ако не е вече)
4. Отиди на https://myaccount.google.com/apppasswords
5. Генерирай "App Password" за "Mail"
6. Копирай 16-символния код (без интервали)

## СТЪПКА 4️⃣: DEPLOY В VERCEL (БЕЗПЛАТНО)

1. Отиди на https://vercel.com/signup
2. Кликни "Continue with GitHub"
3. Разреши на Vercel достъп до repo-тата ти
4. Кликни "Import Project"
5. Избери `revis-website` от списъка
6. В "Environment Variables" добави:

```
STRIPE_SECRET_KEY=sk_test_твоя_stripe_secret_key
NEXT_PUBLIC_STRIPE_PUBLIC_KEY=pk_test_твоя_stripe_public_key

STRIPE_BRONZE_PRICE_ID=price_bronze_от_stripe
STRIPE_SILVER_PRICE_ID=price_silver_от_stripe  
STRIPE_GOLD_PRICE_ID=price_gold_от_stripe

SMTP_HOST=smtp.gmail.com
SMTP_PORT=587
SMTP_USER=твоят-gmail@gmail.com
SMTP_PASS=твоят-app-password-от-google
```

7. Кликни "Deploy"
8. Изчакай 2-3 минути
9. Готово! Сайтът ще е на адрес като `revis-website-xxxxx.vercel.app`

## СТЪПКА 5️⃣: ДОБАВЯНЕ НА ДОМЕЙН (ОПЦИОНАЛНО)

Ако искаш собствен домейн като `www.revisruse.com`:

1. Купи домейн от Namecheap/Godaddy/и т.н.
2. В Vercel Dashboard > Settings > Domains
3. Добави домейна си
4. Следвай DNS инструкциите (обикновено добавяш A record)
5. Изчакай 1-24 часа за DNS propagation
6. SSL сертификат се добавя автоматично

## ТЕСТВАНЕ НА САЙТА

След deployment:

1. ✅ Отвори сайта в браузър
2. ✅ Тествай смяна на езици (БГ/EN/DE)
3. ✅ Попълни contact форма (трябва да получиш имейл)
4. ✅ Провери pricing секцията
5. ✅ Кликни на "Choose Plan" за subscription
6. ✅ Тествай Stripe checkout (използвай тестова карта)

**Тестови карти на Stripe:**
- Номер: `4242 4242 4242 4242`
- CVC: Всеки 3 цифри
- Дата: Всяка бъдеща дата

## МАРКЕТИНГ СТРАТЕГИЯ

След като сайтът е готов:

### Google Ads за Германия:
- Ключови думи: "elektromotor reparatur", "motor neuwicklung"
- Таргет: Bayern, Baden-Württemberg, NRW
- Budget: €5-10/ден за начало

### LinkedIn B2B:
- Създай LinkedIn страница за Ревис 2015
- Свържи се с производствени фирми в DE/AT
- Сподели снимки от ремонти

### Индустриални директории:
- Регистрирай се в Europages.com
- Wlw.de (Wer liefert was - немска B2B платформа)
- ThomasNet за международни клиенти

## ЦЕНОВА СТРАТЕГИЯ ЗА ГЕРМАНИЯ

Текущите ви цени:
- Малък мотор: €55
- Среден мотор: €110
- Голям мотор: €250

**Немски конкуренти: €150-400 за същото**

Конкурентно предимство:
- 60-70% по-евтино
- Безплатна DPD доставка над €200
- Експресна услуга 24-48h

## НУЖДА ОТ ПОМОЩ?

1. Провери deployment logs във Vercel
2. Тествай Stripe плащания в test mode първо
3. Тествай изпращането на имейли с тестов акаунт
4. Ако нещо не работи - виж грешката в browser console (F12)

## СЛЕДВАЩИ СТЪПКИ

След като всичко работи:

1. ✅ Смени Stripe от test mode на live mode
2. ✅ Добави Google Analytics за статистика
3. ✅ Настрой Facebook Pixel за реклами
4. ✅ Създай Instagram профил с снимки от ремонти
5. ✅ Стартирай Google Ads кампания

---

**Успех с новия бизнес! 🚀**

За въпроси: Провери README.md файла или Vercel документацията.
