# Viaan Global Trade Exim — Import & Export Website (Angular 22)

A responsive business website built with **Angular 22** (standalone components, signals, zoneless, new `@if/@for` control flow) and ready to deploy on **Vercel**.

## Pages
| Route | Page |
|---|---|
| `/` | Home: hero, stats, services, featured products, process, call to action |
| `/about` | Company story, registrations, mission and vision |
| `/products` | Product catalogue with category filter, MOQ and HS codes, plus an "Enquire" button on each product |
| `/enquiry` | **Enquiry form**: buyer details, product, quantity, port, Incoterm and message, with validation, spam honeypot, email delivery and a WhatsApp option |
| `/connect` | **Social media connect**: LinkedIn, Facebook, Instagram, X, YouTube and WhatsApp cards, share buttons and a newsletter signup |
| `**` | 404 page |

There is also a floating WhatsApp button on every page.

---

## 1. Requirements
- **Node.js 22.12 or newer** (`node -v`)
- npm 10+

## 2. Run locally
```bash
npm install
npm start
```
Open http://localhost:4200

## 3. Customise (one file)
Edit **`src/app/site.config.ts`** to set:
- company name, tagline, phone, email, address, IEC and GST
- `whatsapp` number (digits only, with the country code, e.g. `919876543210`)
- social media URLs and handles
- the `PRODUCTS` list

Colours are at the top of `src/styles.css` (`--primary`, `--accent`).

## 4. Make the Enquiry form email you (free)
1. Go to https://web3forms.com, enter your business email and copy the **Access Key** they send you.
2. Paste it into `web3formsAccessKey` in `site.config.ts`.
3. Each enquiry is then emailed to you. If the key is left empty, the form opens the visitor's own email app with the enquiry already filled in.

## 5. Deploy on Vercel

### Option A: GitHub (recommended, auto-deploys on every push)
```bash
git init
git add .
git commit -m "Initial commit"
git branch -M main
git remote add origin https://github.com/<your-username>/import-export-site.git
git push -u origin main
```
Then:
1. Go to https://vercel.com/new and **Import** the repository.
2. Vercel detects Angular. The settings in `vercel.json` are already filled in:
   - Build command: `npm run build`
   - Output directory: `dist/import-export-site/browser`
3. Under **Settings → Build & Deployment → Node.js Version**, choose **22.x or newer**.
4. Click **Deploy**. You get a URL like `https://import-export-site.vercel.app`.

### Option B: Vercel CLI
```bash
npm i -g vercel
vercel login
vercel          # preview deployment
vercel --prod   # production deployment
```

### Custom domain
In Vercel, go to **Project → Settings → Domains → Add** and enter your domain (for example `viaanglobaltrade.com`). Then add the DNS records Vercel shows you at your domain registrar.

> `vercel.json` includes a rewrite to `index.html`, so links such as `/enquiry` and `/connect` work on refresh and when opened directly.

## Troubleshooting
- **`npm install` peer dependency error**: make sure you have Node 22.12 or newer. You can also run `npm install --legacy-peer-deps`.
- **Want the very latest patch versions?** Run `npx ng update @angular/core @angular/cli`.

## Project structure
```
src/
  app/
    site.config.ts        <- your business details, social links, products
    app.ts / app.routes.ts / app.config.ts
    layout/header, layout/footer
    pages/home, about, products, enquiry, connect, not-found
  styles.css              <- global theme
public/favicon.svg
vercel.json
```
