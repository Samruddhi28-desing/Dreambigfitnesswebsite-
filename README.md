# Dream Big Fitness — Maintainer & Deployment Guide

Official website for **Dream Big Fitness** (Sanaswadi, Maharashtra) built with Angular 21 SSR and an Express backend (`src/server.ts`) supporting dual lead delivery (**WhatsApp + silent Gmail SMTP notifications**).

---

## 1. How Updates & Uploads Work (No Manual File Hunting)

When a client requests changes (pricing, trainer photos, timings, or copy):

1. **Request the edit in AI Studio** and verify the updated layout in the live preview.
2. **Review the changed-files list** provided at the end of the response.
3. **Sync the repository to GitHub**:
   - **Recommended (Direct GitHub Sync / Full Repo Push)**: Export or push the project from AI Studio to your GitHub repository. Git automatically compares every file and uploads **only the files that changed** in a single commit—you never need to manually hunt for and upload individual files one by one.
   - **If pushing from your computer (VS Code / Terminal)**:
     ```bash
     git status          # Shows the exact files modified or added
     git add .
     git commit -m "Describe client update"
     git push
     ```
4. **Automatic Live Deploy on Vercel**:
   - Vercel automatically detects the GitHub push, rebuilds the app, keeps your saved environment variables intact, and updates your GoDaddy domain within 1–2 minutes.
   - If you ever need to undo a change, open **Vercel Dashboard → Deployments** and click **Instant Rollback** on any previous version.

---

## 2. Which File Controls What?

| What the client wants to change | File / Folder to edit |
|---|---|
| **Membership plans, prices, PT offers, trainers, services, timings, gallery items, reviews, FAQs, country codes** | `src/app/data/fitness.data.ts` |
| **Phone number, WhatsApp number, official email (`dreambigfitness2022@gmail.com`), address, social links** | `src/app/config/business.config.ts` |
| **Staff portraits & gallery images** | `public/assets/` (place image there, then update the path in `src/app/data/fitness.data.ts`) |
| **Silent Gmail SMTP email logic & validation** | `src/server.ts` |
| **Enquiry form submission & WhatsApp prefill helper** | `src/app/services/enquiry.service.ts` |
| **Specific section layout or wording** | Folder inside `src/app/components/` (`header`, `hero`, `about-vision`, `facilities-section`, `services-section`, `membership-section`, `womens-fitness`, `team-section`, `gallery-section`, `timings-events`, `reviews-trial`, `enquiry-contact`, `free-trial-modal`, `faq-footer`) |

---

## 3. Environment Variables (Keep in Vercel, Never Commit to Git)

`.gitignore` excludes `.env*` files (except `.env.example`) so private credentials are never uploaded when you push to GitHub.

Set these in **Vercel Dashboard → Project Settings → Environment Variables** (and redeploy once after changing any variable):

- `GMAIL_USER` — Sending Gmail account (e.g., `dreambigfitness2022@gmail.com` or a dedicated alerts Gmail)
- `GMAIL_APP_PASSWORD` — 16-character Google App Password (from Google Account → Security → 2-Step Verification → App passwords)
- `TRIAL_NOTIFICATION_EMAIL` — `dreambigfitness2022@gmail.com`

---

## 4. Local Development & Verification Commands

```bash
npm install
npm run dev      # Starts dev server on http://localhost:3000
npm run build    # Production SSR build
npm run lint     # Lint TypeScript & Angular templates
```
