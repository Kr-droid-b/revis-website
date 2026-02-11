# ⚡ QUICK START - 5 МИНУТИ ДО LIVE САЙТ

Ако искаш да пуснеш сайта ВЕДНАГА, следвай само тези стъпки:

## 1️⃣ PUSH TO GITHUB (2 мин)

```bash
# В папката revis-website изпълни:
git init
git add .
git commit -m "Initial commit"
git branch -M main

# Отиди на github.com, създай нов repo, после:
git remote add origin https://github.com/USERNAME/revis-website.git
git push -u origin main
```

## 2️⃣ DEPLOY TO VERCEL (1 мин)

1. Отвори: https://vercel.com/signup
2. Кликни "Continue with GitHub"
3. Import проекта `revis-website`
4. **ПРЕ-SKIP Environment Variables** (можеш да ги добавиш после)
5. Кликни "Deploy"
6. Изчакай 1-2 минути
7. ✅ Готово! Сайтът е LIVE!

## 3️⃣ ДОБАВИ ENVIRONMENT VARIABLES (2 мин)

### Минимум за да работи сайта:

В Vercel Dashboard > Project > Settings > Environment Variables, добави:

```
SMTP_HOST=smtp.gmail.com
SMTP_PORT=587
SMTP_USER=твоят-gmail@gmail.com
SMTP_PASS=твоята-gmail-app-password
```

**Как да вземеш Gmail App Password:**
1. Отиди на: https://myaccount.google.com/apppasswords
2. Създай App Password за "Mail"
3. Копирай 16-символния код

### За Stripe плащания (след като тестваш):

```
STRIPE_SECRET_KEY=sk_test_... (от stripe.com/dashboard)
NEXT_PUBLIC_STRIPE_PUBLIC_KEY=pk_test_...
```

## 4️⃣ REDEPLOY (30 сек)

След като добавиш environment variables:
1. Vercel Dashboard > Deployments
2. Кликни на последния deployment
3. Кликни "Redeploy"

## ✅ ГОТОВО!

Сайтът е LIVE на: `твоя-проект.vercel.app`

## КАКВО МОЖЕ ДА ПРАВИШ СЕГА:

✅ Променяй езика (БГ/EN/DE)
✅ Виж pricing plans
✅ Изпращай contact форми (ще получаваш имейли)
❌ Stripe плащания (трябва да настроиш Stripe first)

---

## ЗА STRIPE PAYMENTS:

1. Създай акаунт: https://stripe.com
2. Dashboard > Products > Create 3 products (Bronze €199, Silver €399, Gold €699)
3. Копирай Price IDs
4. Добави в Vercel environment variables
5. Redeploy

---

## NEED HELP?

- Виж: `DEPLOYMENT_CHECKLIST.md` за пълен checklist
- Виж: `SETUP_BG.md` за детайлни инструкции на български
- Виж: `README.md` за пълна документация

---

**🚀 От идея до live сайт за 5 минути!**
