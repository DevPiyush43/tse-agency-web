# TSE Agency – Business & Technology

Production-ready, responsive multi-page website for **TSE Agency – Business & Technology** (Mumbai, India), built with **Next.js (App Router)**, **TypeScript**, **Tailwind CSS**, **Framer Motion**, **Recharts**, **jsPDF**, **Zod**, and **Resend**.

---

## Key Features

- **Editorial-Tech Design System**: System-aware Dark (`#12100F` + maroon glow + warm amber) and Light (`#FFFAF5` ivory + `#7A0F14` maroon) theme toggle, `Fraunces` + `Inter` + `JetBrains Mono` typography, spotlight cards, scroll-driven 6-stage timeline, and `Ctrl/Cmd + K` Command Palette.
- **Interactive Hero Constellation**: 4 connected glowing nodes for the 4 core practices on desktop + swipeable card stack on mobile.
- **Project Blueprint Builder (`/blueprint`)**: 5-step interactive scope & INR estimator (`en-IN` formatting), live 6-stage timeline, client-side PDF export (`jsPDF`), shareable URL links, and email submission. Also embedded on every `/solutions/[slug]` page.
- **Business Health Diagnostic (`/diagnostic`)**: 12-question swipe/tap scorecard with animated 4-axis Recharts Radar Chart, overall score out of 100, top 2 gaps, recommended practice divisions, and optional email report delivery.
- **INR Enquiry & Email Delivery (`/api/contact`)**: Zod-validated form with INR budget brackets, preferred timeline, preferred contact method (Email / Phone / WhatsApp), honeypot spam protection, and Resend email delivery.

---

## Local Setup

1. **Install dependencies**:
   ```bash
   npm install
   ```

2. **Create your local environment file**:
   ```bash
   # Mac / Linux
   cp .env.example .env.local

   # Windows PowerShell
   Copy-Item .env.example .env.local
   ```
   Open `.env.local` and paste your real `RESEND_API_KEY`.

3. **Run the development server**:
   ```bash
   npm run dev
   ```
   Open [http://localhost:3000](http://localhost:3000).

4. **Verify TypeScript & production build**:
   ```bash
   npm run typecheck
   npm run build
   npm run start
   ```

---

## Environment Variables (`.env.example`)

| Variable | Example / Value | Purpose |
| :--- | :--- | :--- |
| `RESEND_API_KEY` | `re_xxxxxxxxxxxxx` | Your secret API key from [resend.com](https://resend.com) |
| `CONTACT_TO_EMAIL` | `piyushpatil8104@gmail.com` | Inbox where all project enquiries, blueprints & diagnostic reports arrive |
| `CONTACT_FROM_EMAIL` | `TSE Agency <onboarding@resend.dev>` | Sender identity (use `onboarding@resend.dev` while testing; switch to your verified domain in production) |
| `NEXT_PUBLIC_SITE_URL` | `https://yourdomain.com` | Canonical URL used for OpenGraph tags, JSON-LD schema, and `sitemap.xml` |

> **Security**: `.gitignore` excludes `.env*` (except `.env.example`) and `node_modules` so your secret API keys are never pushed to GitHub.

---

## Step-by-Step: Push to GitHub

1. Create a new empty repository on [GitHub](https://github.com/new) (for example, `tse-agency-web`). Do **not** initialize it with a README.
2. Open your terminal inside the project folder (`tse agency`) and run:
   ```bash
   git init
   git add .
   git status   # Confirm .env.local is NOT listed and node_modules is NOT listed
   git commit -m "Initial TSE Agency website with Blueprint Builder and Diagnostic"
   git branch -M main
   git remote add origin https://github.com/DevPiysuh43/tse-agency-web.git
   git push -u origin main
   ```

---

## Step-by-Step: Deploy on Vercel

1. Sign in to [Vercel](https://vercel.com) with your GitHub account.
2. Click **Add New… → Project** and select your `tse-agency-web` repository.
3. Keep the default **Next.js** framework preset.
4. Before clicking Deploy, expand **Environment Variables** and add all 4 keys from `.env.example`:
   - `RESEND_API_KEY` → your Resend API key
   - `CONTACT_TO_EMAIL` → `piyushpatil8104@gmail.com`
   - `CONTACT_FROM_EMAIL` → `TSE Agency <onboarding@resend.dev>` (or your verified domain sender)
   - `NEXT_PUBLIC_SITE_URL` → `https://your-project.vercel.app` (update later when you add a custom domain)
5. Click **Deploy**.

### Adding Environment Variables Later in Vercel Dashboard
1. Open your project in Vercel → **Settings** → **Environment Variables**.
2. Add or edit any key, select **Production / Preview / Development**, and click **Save**.
3. Go to **Deployments** → click the `...` menu on the latest deployment → **Redeploy** so the new variables take effect.

### Adding a Custom Domain on Vercel
1. Open your project in Vercel → **Settings** → **Domains**.
2. Type your domain (e.g., `tseagency.in`) and click **Add**.
3. Copy the DNS records shown by Vercel (`A` record for apex `@` and `CNAME` for `www`) into your domain registrar (GoDaddy, Namecheap, Cloudflare, etc.).
4. Once SSL verifies automatically, update `NEXT_PUBLIC_SITE_URL` to `https://tseagency.in` and verify the same domain in **Resend → Domains** so `CONTACT_FROM_EMAIL` can send from `noreply@tseagency.in`.
"# tse-agency-web" 
