# 🚀 Quick Deploy Guide - Revis Website

## Step-by-Step Deployment (5-10 minutes)

### 1. Get the Code
You already have the `revis-website` folder with all files.

### 2. Install Node.js (if not installed)
Download from: https://nodejs.org (use LTS version)

### 3. Setup Project
```bash
cd revis-website
npm install
```

### 4. Get Stripe Account (FREE for testing)
1. Go to https://stripe.com
2. Sign up for account
3. Get TEST keys from https://dashboard.stripe.com/apikeys
   - Publishable key (starts with `pk_test_...`)
   - Secret key (starts with `sk_test_...`)

### 5. Setup Email
Use existing email: revis@abv.bg
Get SMTP settings from ABV.bg

### 6. Create Environment File
Copy `.env.example` to `.env.local` and fill in:
```
NEXT_PUBLIC_STRIPE_PUBLISHABLE_KEY=pk_test_YOUR_KEY
STRIPE_SECRET_KEY=sk_test_YOUR_KEY
STRIPE_WEBHOOK_SECRET=whsec_YOUR_SECRET (get this later)

EMAIL_FROM=revis@abv.bg
EMAIL_HOST=smtp.abv.bg
EMAIL_PORT=587
EMAIL_USER=revis@abv.bg
EMAIL_PASS=your_password

NEXT_PUBLIC_SITE_URL=http://localhost:3000
```

### 7. Test Locally
```bash
npm run dev
```
Visit: http://localhost:3000

### 8. Deploy to Vercel (FREE)

**Option A: GitHub + Vercel (Recommended)**
```bash
# 1. Create GitHub account (if needed): https://github.com
# 2. Create new repository
# 3. Push code:
git init
git add .
git commit -m "Initial commit"
git branch -M main
git remote add origin YOUR_REPO_URL
git push -u origin main

# 4. Go to https://vercel.com
# 5. Sign up with GitHub
# 6. Click "New Project"
# 7. Import your repository
# 8. Add all environment variables from .env.local
# 9. Deploy!
```

**Option B: Vercel CLI**
```bash
npm i -g vercel
vercel login
vercel  # Follow prompts
```

### 9. Configure Stripe Webhook
After Vercel deployment:
1. Copy your live URL (e.g., `https://revis-xyz.vercel.app`)
2. Go to: https://dashboard.stripe.com/webhooks
3. Add endpoint: `https://your-url.vercel.app/api/webhook`
4. Select: `checkout.session.completed`
5. Copy webhook secret (`whsec_...`)
6. Add to Vercel:
   - Project Settings → Environment Variables
   - Add `STRIPE_WEBHOOK_SECRET`
   - Redeploy: Deployments → ... → Redeploy

### 10. Update Production URL
In Vercel environment variables:
```
NEXT_PUBLIC_SITE_URL=https://your-actual-site.vercel.app
```

## Testing Stripe Payments

Use test cards:
- **Success**: 4242 4242 4242 4242
- **Decline**: 4000 0000 0000 0002
- CVV: any 3 digits
- Expiry: any future date

## Go Live with Real Payments

1. Complete Stripe verification
2. Switch to LIVE keys in Vercel
3. Update webhook to use live endpoint
4. Test with real card
5. Start receiving orders!

## Troubleshooting

**Can't install dependencies?**
- Make sure Node.js is installed: `node -v`
- Try: `npm install --legacy-peer-deps`

**Stripe error?**
- Check keys are correct
- Make sure webhook secret is set
- Check Vercel logs

**Email not sending?**
- Verify SMTP credentials
- Check firewall/antivirus
- Try different email provider

## Support

Need help? Contact:
- Email: revis@abv.bg
- Phone: +359 88 867 3925

## Next Steps

Once deployed:
1. Share URL with clients
2. Test all payment flows
3. Monitor orders in Stripe dashboard
4. Check email notifications
5. Add Google Analytics (optional)
6. Setup custom domain (optional)

---

**Congratulations! Your e-commerce site is live! 🎉**
