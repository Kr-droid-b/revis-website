# Revis 2015 - Electric Motor Repair Service Website

Modern, multi-language e-commerce website for Revis 2015 EOOD, offering electric motor repair services to European customers.

## Features

✅ **Multi-language** (Bulgarian, English, German)
✅ **E-commerce** with Stripe integration
✅ **One-time services** and **subscription plans**
✅ **Modern, responsive design**
✅ **SEO optimized** for European markets
✅ **Email notifications** for orders
✅ **Express shipping option**

## Tech Stack

- **Next.js 14** - React framework
- **TypeScript** - Type safety
- **Tailwind CSS** - Styling
- **Stripe** - Payment processing
- **Nodemailer** - Email notifications
- **Vercel** - Hosting (recommended)

## Setup Instructions

### 1. Prerequisites

- Node.js 18+ installed
- Stripe account (https://stripe.com)
- Email account (ABV.bg or similar)

### 2. Installation

```bash
# Navigate to project directory
cd revis-website

# Install dependencies
npm install
```

### 3. Environment Variables

Create a `.env.local` file in the root directory:

```bash
cp .env.example .env.local
```

Edit `.env.local` and add your credentials:

**Stripe Keys** (from https://dashboard.stripe.com/apikeys):
```
NEXT_PUBLIC_STRIPE_PUBLISHABLE_KEY=pk_test_...
STRIPE_SECRET_KEY=sk_test_...
```

**Stripe Webhook Secret** (from https://dashboard.stripe.com/webhooks):
```
STRIPE_WEBHOOK_SECRET=whsec_...
```

**Email Configuration**:
```
EMAIL_FROM=revis@abv.bg
EMAIL_HOST=smtp.abv.bg
EMAIL_PORT=587
EMAIL_USER=revis@abv.bg
EMAIL_PASS=your_password
```

**Site URL**:
```
NEXT_PUBLIC_SITE_URL=http://localhost:3000  # Change in production
```

### 4. Run Locally

```bash
# Development mode
npm run dev
```

Visit http://localhost:3000

### 5. Deploy to Vercel

#### Using Vercel Dashboard (Easiest)

1. **Push to GitHub**:
```bash
git init
git add .
git commit -m "Initial commit"
git branch -M main
git remote add origin YOUR_GITHUB_REPO_URL
git push -u origin main
```

2. **Deploy on Vercel**:
   - Go to https://vercel.com
   - Click "New Project"
   - Import your GitHub repository
   - Add environment variables (copy from .env.local)
   - Click "Deploy"

3. **Configure Stripe Webhook**:
   - After deployment, copy your Vercel URL
   - Go to https://dashboard.stripe.com/webhooks
   - Click "Add endpoint"
   - Enter: `https://your-site.vercel.app/api/webhook`
   - Select event: `checkout.session.completed`
   - Copy the webhook secret
   - Add it to Vercel environment variables:
     - Go to Project Settings → Environment Variables
     - Add `STRIPE_WEBHOOK_SECRET`

### 6. Production Checklist

- [ ] Update `NEXT_PUBLIC_SITE_URL` to production URL in Vercel
- [ ] Switch to production Stripe keys
- [ ] Configure Stripe webhook with production URL
- [ ] Test email notifications
- [ ] Test payment flows (one-time and subscription)
- [ ] Test all three languages
- [ ] Verify mobile responsiveness

## Services Offered

### One-Time Services
- **Small Motor** (€55) - Up to 10cm diameter
- **Medium Motor** (€110) - 10-20cm diameter
- **Large Motor** (€250) - Over 20cm diameter

### Maintenance Contracts (Monthly)
- **Bronze** (€199/month) - 2 preventive checks
- **Silver** (€399/month) - Monthly maintenance + 20% discount
- **Gold** (€699/month) - Weekly maintenance + backup motors

## Business Strategy

### Target Markets
- 🇩🇪 Germany (Bavaria, Baden-Württemberg, NRW)
- 🇦🇹 Austria
- 🇨🇭 Switzerland
- 🇷🇴 Romania

### Competitive Advantages
- **60-70% cheaper** than Western European prices
- **Fast EU shipping** via DHL/DPD (2-3 days)
- **Certified specialists** (9 team members)
- **9 years experience** since 2015

## Customization

### Update Services/Prices

Edit translation files: `locales/bg.json`, `locales/en.json`, `locales/de.json`

### Change Brand Colors

Edit `tailwind.config.js`:
```js
colors: {
  revis: {
    green: '#1a5744',
    gray: '#7a7a7a',
    darkgreen: '#0d3828'
  }
}
```

### Add New Language

1. Create `locales/fr.json`
2. Update `next.config.js`:
```js
i18n: {
  locales: ['bg', 'en', 'de', 'fr'],
  defaultLocale: 'bg'
}
```

## Support

**Revis 2015 EOOD**
- Address: бул. Гоце Делчев 78, 7000 Русе, България
- Email: revis@abv.bg
- Phone: +359 88 867 3925 / +359 89 200 4013
- Facebook: https://www.facebook.com/revisruse

## License

Proprietary - Revis 2015 EOOD © 2024
