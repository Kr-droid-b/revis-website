# 🚀 DEPLOYMENT CHECKLIST

Use this checklist to ensure everything is configured correctly before going live.

## PRE-DEPLOYMENT

### 1. Code & Configuration
- [ ] All files are present in the project directory
- [ ] `.env.local` is created and configured (DO NOT commit this file)
- [ ] All environment variables are filled in
- [ ] Test mode enabled in Stripe (for testing)

### 2. Local Testing
- [ ] Run `npm install` successfully
- [ ] Run `npm run dev` and website loads at http://localhost:3000
- [ ] Test language switching (BG/EN/DE)
- [ ] Test contact form submission
- [ ] Check browser console for errors (F12)
- [ ] Test responsive design (mobile/tablet/desktop)

### 3. Stripe Setup
- [ ] Stripe account created and verified
- [ ] 3 subscription products created (Bronze, Silver, Gold)
- [ ] Price IDs copied to `.env.local`
- [ ] Test payment with card `4242 4242 4242 4242`
- [ ] Payment confirmation page works

### 4. Email Setup
- [ ] Gmail App Password generated
- [ ] SMTP credentials added to `.env.local`
- [ ] Test email sent successfully from contact form
- [ ] Check spam folder if email not received

## DEPLOYMENT TO VERCEL

### 5. GitHub Setup
- [ ] GitHub account created
- [ ] Repository created on GitHub
- [ ] Code pushed to GitHub repository
- [ ] Repository is public or accessible to Vercel

### 6. Vercel Deployment
- [ ] Vercel account created (free tier is fine)
- [ ] GitHub connected to Vercel
- [ ] Project imported to Vercel
- [ ] Environment variables added in Vercel dashboard
- [ ] Successful deployment (green checkmark)
- [ ] Website accessible via Vercel URL

### 7. Post-Deployment Testing
- [ ] Open deployed website URL
- [ ] Test all 3 languages
- [ ] Submit contact form from live site
- [ ] Test subscription payment flow (test mode)
- [ ] Check email delivery from live site
- [ ] Test on mobile device
- [ ] Test in different browsers (Chrome, Firefox, Safari)

## GO LIVE

### 8. Switch to Production
- [ ] Change Stripe from Test Mode to Live Mode
- [ ] Update Stripe keys in Vercel environment variables:
  - Replace `sk_test_...` with `sk_live_...`
  - Replace `pk_test_...` with `pk_live_...`
- [ ] Test real payment (small amount)
- [ ] Confirm payment appears in Stripe dashboard

### 9. Custom Domain (Optional)
- [ ] Domain purchased (e.g., revisruse.com)
- [ ] Domain added in Vercel settings
- [ ] DNS records configured
- [ ] SSL certificate active (automatic via Vercel)
- [ ] Website accessible via custom domain

### 10. SEO & Marketing
- [ ] Google Analytics added (optional)
- [ ] Facebook Pixel added (optional)
- [ ] Submit sitemap to Google Search Console
- [ ] Submit to Bing Webmaster Tools
- [ ] List on European B2B directories:
  - [ ] Europages.com
  - [ ] WLW.de (Wer liefert was)
  - [ ] ThomasNet

## MONITORING & MAINTENANCE

### 11. Regular Checks
- [ ] Monitor Vercel deployment logs weekly
- [ ] Check Stripe dashboard for subscriptions
- [ ] Review email notifications
- [ ] Check website uptime (Vercel provides this)
- [ ] Update contact information if needed

### 12. Marketing Launch
- [ ] Start Google Ads campaign (DE/AT markets)
- [ ] Create LinkedIn company page
- [ ] Post service photos on social media
- [ ] Send announcement to existing customers
- [ ] Reach out to German manufacturing companies

## TROUBLESHOOTING

### Common Issues:

**❌ Website shows 404 after deployment**
- Check if all files were committed to GitHub
- Verify deployment succeeded in Vercel dashboard
- Clear browser cache and try again

**❌ Contact form doesn't send emails**
- Verify SMTP credentials in Vercel environment variables
- Check Gmail App Password is correct (no spaces)
- Look for errors in Vercel function logs

**❌ Stripe payment doesn't work**
- Verify all Stripe keys are correct in Vercel
- Check Price IDs match your Stripe products
- Ensure Stripe account is activated

**❌ Website loads but styles are broken**
- Run `npm run build` locally to check for errors
- Check browser console for CSS errors
- Verify Tailwind CSS is configured correctly

## SUPPORT RESOURCES

- Vercel Documentation: https://vercel.com/docs
- Stripe Documentation: https://stripe.com/docs
- Next.js Documentation: https://nextjs.org/docs
- GitHub Help: https://docs.github.com

---

## FINAL CHECKLIST BEFORE ANNOUNCING

✅ Website is live and accessible
✅ All languages work correctly
✅ Contact form sends emails
✅ Stripe payments work (test mode)
✅ Mobile version looks good
✅ No console errors
✅ SSL certificate is active (https://)
✅ Business information is correct
✅ Pricing is accurate
✅ Switched to Stripe live mode
✅ Tested real payment

**🎉 Ready to launch!**

---

*Last updated: 2025*
