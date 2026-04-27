# Mudasir Murtaza — Portfolio Website

A production-grade, fully static Next.js portfolio website.

## Tech Stack

- **Framework**: Next.js 15 (App Router)
- **Styling**: Tailwind CSS v4
- **Animations**: Framer Motion
- **Carousel**: Embla Carousel
- **Icons**: Lucide React
- **Font**: Inter (Google Fonts)

## Project Structure

```
/
├── app/
│   ├── globals.css        # Global styles & Tailwind config
│   ├── layout.tsx         # Root layout with metadata
│   └── page.tsx           # Main page (renders all sections)
├── components/
│   ├── Navbar.tsx         # Fixed responsive navigation
│   ├── Hero.tsx           # Hero section with stats
│   ├── ValueProps.tsx     # About / pillars section
│   ├── Experience.tsx     # Timeline with expandable cards
│   ├── Projects.tsx       # Dashboard-style project list
│   ├── Skills.tsx         # Skills & certifications
│   ├── Testimonials.tsx   # Auto-playing carousel
│   ├── Contact.tsx        # Contact CTAs + social links
│   └── Footer.tsx         # Footer with nav
├── lib/
│   └── data.ts            # All portfolio content (edit this!)
└── public/
    └── resume.pdf         # Your downloadable resume
```

## Getting Started

### 1. Install Dependencies

```bash
npm install
```

### 2. Run Locally

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000)

### 3. Build for Production

```bash
npm run build
npm run start
```

## Customization

**All your content is in one file:** `lib/data.ts`

Edit it to update:
- Hero headline and skills ticker
- About pillars
- Work experience (management, instructional, community)
- Projects
- Testimonials
- Skills and certifications
- Social links

## Backend Assessment

**No backend required.** This is a fully static site:

- Contact form → direct email link (`mailto:`) + Calendly booking
- Resume → static PDF file in `/public/resume.pdf`
- Content → hardcoded in `lib/data.ts`

If you later need a contact form with email delivery, you can add a free
[Formspree](https://formspree.io) or [Web3Forms](https://web3forms.com) endpoint
with zero backend code.

## Deployment on Vercel (Recommended)

### Option A: Vercel CLI

```bash
# Install Vercel CLI
npm i -g vercel

# Deploy from project root
vercel

# Follow prompts:
# - Set up and deploy? Yes
# - Which scope? Your account
# - Link to existing project? No
# - Project name: mudasir-portfolio (or anything)
# - Directory: ./  (current)
# - Override settings? No

# Production deploy:
vercel --prod
```

### Option B: GitHub + Vercel (Recommended for ongoing updates)

1. Push this folder to a GitHub repository
2. Go to [vercel.com](https://vercel.com) → New Project
3. Import your GitHub repo
4. Framework: **Next.js** (auto-detected)
5. Click **Deploy** — done in ~60 seconds

### Environment Variables

None required. This site has no backend.

### Domain Setup

In Vercel Dashboard → Project Settings → Domains:
1. Add your custom domain (e.g. `mudasir.dev`)
2. Add the DNS records shown by Vercel at your registrar
3. SSL is automatic (Let's Encrypt)

## Resume Update

Replace `public/resume.pdf` with your latest resume PDF. The download button
and nav link will automatically serve the new file.

## Performance Notes

- Next.js App Router with automatic code splitting
- Google Fonts loaded with `display: swap` (no FOUT)
- Framer Motion animations use `whileInView` + `once: true` for scroll-triggered reveals
- All images/assets served from `/public` with Next.js static optimization
