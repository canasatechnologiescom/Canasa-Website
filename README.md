# Canasa Technologies website

The Canasa Technologies site built with **Next.js 15 (App Router) + TypeScript**, with a **MongoDB** backend for enquiries. The design is a faithful conversion of the Canasa redesign (Archivo / Raleway / IBM Plex Mono, teal `#0F766E`).

## Pages

| URL | Page |
|---|---|
| `/` | Home |
| `/services/website-development` | Website development service |
| `/industries/manufacturing` | Manufacturing industry page |
| `/about` | About |
| `/contact` | Contact and quote request |
| `/work/via-indigos` | VIA INDIGOS case study |
| `/work/wankel-green-genie` | Wankel Green Genie case study |

Also: `/sitemap.xml`, `/robots.txt` and a 404 page.

## Backend

`POST /api/enquiries` is used by both the home page quote form and the contact page form. It:

1. Validates the input (`lib/enquiry.ts`, with zod).
2. Drops bot submissions (hidden "honeypot" field) and rate-limits to 5 per IP per 10 minutes.
3. Saves the enquiry to the MongoDB collection **`enquiries`**.
4. Adds the person to **`subscribers`** if they ticked the email-tips box.
5. Emails you a notification over SMTP (optional), with Reply-To set to the visitor.

## Run it on your computer

You need **Node.js 20 or newer** ([nodejs.org](https://nodejs.org)).

```bash
npm install
cp .env.example .env.local     # on Windows: copy .env.example .env.local
# open .env.local and fill in MONGODB_URI (and SMTP if you want emails)
npm run dev
```

Then open http://localhost:3000.

### Get a free MongoDB database (MongoDB Atlas)

1. Sign up at https://www.mongodb.com/cloud/atlas/register and create a **free M0 cluster**.
2. **Database Access** → add a database user with a username and password.
3. **Network Access** → add IP `0.0.0.0/0` (needed for Vercel).
4. **Connect → Drivers** → copy the connection string into `MONGODB_URI`, replacing `<password>`.

### Email notifications with Gmail (optional)

1. Turn on 2-step verification for the Google account.
2. Create an App Password at https://myaccount.google.com/apppasswords.
3. In `.env.local`: `SMTP_HOST=smtp.gmail.com`, `SMTP_PORT=465`, `SMTP_USER=you@gmail.com`, `SMTP_PASS=<app password>`, `ENQUIRY_TO=hello@canasatechnologies.com`.

Without SMTP settings, enquiries are still saved to MongoDB.

## Deploy to Vercel

1. Push this repo to GitHub.
2. At https://vercel.com/new, import the repo (framework: Next.js, detected automatically).
3. Under **Environment Variables**, add the same keys as in `.env.local`.
4. Click **Deploy**, then add `canasatechnologies.com` under **Settings → Domains**.

## Editing content

The page content is in each route's `Content.tsx` (home: `app/HomeContent.tsx`). The header and footer are in `components/SiteHeader.tsx` and `components/SiteFooter.tsx`, and the email, WhatsApp and social links are in `lib/site.ts`.

Text shown in **yellow highlight** (`<span className="ph">[N]</span>`) marks facts still to fill in: Clutch rating, project counts, case-study numbers, team surnames and photos. Replace each with the real value and remove the `ph` span.

## Project structure

```
app/
  layout.tsx            fonts, header, footer, default SEO
  page.tsx              home  (content in HomeContent.tsx)
  <route>/page.tsx      page title + description
  <route>/Content.tsx   page content
  api/enquiries/route.ts  enquiry backend
components/             SiteHeader, SiteFooter, QuoteForm, ContactForm, useEnquiry
lib/                    mongodb.ts, mail.ts, enquiry.ts (validation), site.ts (contact details)
public/images/          client site screenshots
```

## Working in VS Code

The repo includes a `.vscode` folder:

- **Recommended extensions** (VS Code offers to install them when you open the folder): ESLint, Prettier, MongoDB for VS Code, DotENV.
- **Format on save** with Prettier, and ESLint fixes on save.
- **Run and Debug → "Next.js: run and debug"** starts `npm run dev` and opens the site with the debugger attached.
- **Terminal → Run Task…** has `dev`, `build` and `lint`.

Useful commands: `npm run dev`, `npm run build`, `npm run lint`, `npm run format`.
