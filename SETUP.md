# Portfolio — Complete Setup Guide

---

## Step 1 — Install Node.js (if you don't have it)

Download from: https://nodejs.org
Choose the LTS version (green button). Install it like any normal app.

To verify it worked, open Terminal (Mac) or Command Prompt (Windows) and type:
```
node -v
```
You should see something like `v20.x.x`. If yes, you're good.

---

## Step 2 — Put the portfolio folder somewhere sensible

Move the `portfolio` folder to wherever you keep your projects.
For example: `Documents/projects/portfolio`

---

## Step 3 — Open the folder in Terminal

**On Mac:**
1. Open Terminal (search "Terminal" in Spotlight)
2. Type `cd ` (with a space after), then drag your `portfolio` folder into the Terminal window — it'll paste the path automatically
3. Press Enter

**On Windows:**
1. Open the `portfolio` folder in File Explorer
2. Click the address bar at the top, type `cmd`, press Enter
3. A Command Prompt opens already inside the folder

You should see your terminal prompt ending in something like `.../portfolio`

---

## Step 4 — Install dependencies

Type this and press Enter:
```
npm install
```

This downloads all the packages (Next.js, GSAP, Tailwind etc.).
It'll take 1–2 minutes. You'll see a lot of text — that's normal.
Wait until it finishes and you see the cursor blinking again.

---

## Step 5 — Run the website locally

Type this and press Enter:
```
npm run dev
```

You'll see something like:
```
  ▲ Next.js 15.x.x
  - Local: http://localhost:3000
```

---

## Step 6 — Open in browser

Open any browser and go to:
```
http://localhost:3000
```

Your portfolio is running. Every time you save a file, the browser updates instantly.

---

## Step 7 — To stop the dev server

Press `Ctrl + C` in the Terminal.

---

## How to make it yours — what to edit

Every file that needs your real content is marked with `// EDIT` comments.

| File | What to change |
|------|----------------|
| `app/layout.tsx` | Site title, description, your URL |
| `components/layout/Navbar.tsx` | Your initials (line with `YN`), your email |
| `components/layout/Footer.tsx` | Your name, email, social links |
| `components/sections/Hero.tsx` | Your headline (3 lines), your tags, your description |
| `components/sections/Work.tsx` | Your real projects — title, description, links |
| `components/sections/About.tsx` | Your bio text, skills list, tools list |

---

## Folder structure — what lives where

```
portfolio/
│
├── app/
│   ├── layout.tsx          ← Root layout (runs on every page)
│   └── page.tsx            ← Home page
│
├── components/
│   ├── layout/
│   │   ├── Navbar.tsx              ← Top navigation bar
│   │   ├── Footer.tsx              ← Footer with CTA
│   │   └── SmoothScrollProvider.tsx ← Lenis smooth scroll
│   │
│   ├── sections/           ← Each section of the home page
│   │   ├── Hero.tsx        ← Full-screen intro with stars
│   │   ├── Marquee.tsx     ← Scrolling skills ticker
│   │   ├── Work.tsx        ← Your projects list
│   │   └── About.tsx       ← Bio + skills + tools
│   │
│   └── ui/
│       ├── CustomCursor.tsx    ← Dot + ring cursor
│       └── FloatingStars.tsx   ← Animated metallic stars
│
├── public/
│   └── stars/              ← Your 4 star PNG frames live here
│       ├── star-1.png
│       ├── star-2.png
│       ├── star-3.png
│       └── star-4.png
│
├── styles/
│   └── globals.css         ← Global styles, colors, cursor
│
├── lib/
│   └── utils.ts            ← Helper utility
│
├── tailwind.config.js      ← Design tokens (colors, fonts)
├── next.config.js          ← Next.js config
├── package.json            ← Project dependencies
├── tsconfig.json           ← TypeScript config
└── postcss.config.js       ← PostCSS config
```

---

## Tweaking the stars

Open `components/ui/FloatingStars.tsx`

**Move a star** — edit `left` and `top` (% of screen):
```ts
{ id: 1, left: "23%", top: "55%", size: 110, delay: 0 }
```

**Resize a star** — edit `size` (pixels):
```ts
{ id: 1, left: "23%", top: "55%", size: 150, delay: 0 }
```

**Change spin speed** — edit `FRAME_DURATIONS` (milliseconds per frame):
```ts
const FRAME_DURATIONS = [280, 120, 120, 160];
// Lower numbers = faster spin
```

---

## Deploying to the internet (Vercel — free)

1. Push your code to GitHub (create a free account at github.com)
2. Go to vercel.com → sign up free → "Add New Project"
3. Connect your GitHub repo → click Deploy
4. Your site is live at `yourname.vercel.app`
5. To add a custom domain: Vercel dashboard → Domains → add yours

That's it. Every time you push to GitHub, Vercel auto-deploys.
