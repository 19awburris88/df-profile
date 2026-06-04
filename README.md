# Daniel Farr | Personal Brand Website

A modern, premium personal brand website for Daniel Farr — Builder. Strategist. Servant Leader.

Built to serve as a digital headquarters for his leadership, professional accomplishments, community impact, speaking opportunities, and public presence across Atlanta and beyond.

## Live Site

Deploy target: [Netlify](https://netlify.com)

## Stack

- **React** + **Vite**
- **Custom CSS** — no frameworks, no templates
- **Playfair Display** (editorial headlines) + **Inter** (body)
- Mobile-first responsive design

## Project Structure

```
src/
├── assets/
│   ├── df-logo.png
│   └── df-headshot.png
├── components/
│   ├── Nav.jsx          # Sticky nav with mobile menu
│   ├── Hero.jsx         # Full-viewport hero section
│   ├── About.jsx        # Executive bio
│   ├── Leadership.jsx   # Emerging 100 + professional leadership
│   ├── Speaking.jsx     # Speaking topics + inquiry CTA
│   ├── Instagram.jsx    # Instagram feed (Behold.so embed)
│   ├── Timeline.jsx     # Career / leadership milestones
│   ├── Contact.jsx      # Inquiry form
│   └── Footer.jsx
├── hooks/
│   └── useInView.js     # IntersectionObserver scroll-reveal hook
├── App.jsx
└── index.css            # All styles — CSS custom properties, no Tailwind
```

## Color Palette

| Token | Value | Usage |
|---|---|---|
| Navy | `#0A1F5D` | Primary brand, backgrounds |
| Blue | `#1E5BBF` | Accent, buttons, highlights |
| Light Blue | `#3D86F5` | Eyebrows, links, pills |
| White | `#F8F9FA` | Primary text |
| Charcoal | `#1C1C1C` | Dark surfaces |

## Getting Started

```bash
npm install
npm run dev
```

## Instagram Feed Setup

The Instagram section uses [Behold.so](https://behold.so) for a live feed embed (free tier, no backend required).

1. Create a free account at [behold.so](https://behold.so)
2. Connect `@danielaustin___` and create a feed
3. Copy your Feed ID from the Behold dashboard
4. Open `src/components/Instagram.jsx` and replace `'YOUR-FEED-ID'` with your actual Feed ID

The placeholder grid disappears automatically once a real Feed ID is set.

## Contact Form Setup

The contact form in `src/components/Contact.jsx` is UI-complete. To activate submissions:

1. Create a free account at [Formspree](https://formspree.io)
2. Create a new form and copy the endpoint URL
3. Update `handleSubmit` in `Contact.jsx` to POST to your Formspree endpoint

## Deployment (Netlify)

```bash
npm run build
# Deploy the dist/ folder to Netlify
# Or connect the GitHub repo for continuous deployment
```

Build command: `npm run build`
Publish directory: `dist`

## Sections

| Section | Anchor | Description |
|---|---|---|
| Hero | `#top` | Full-viewport intro with headshot |
| About | `#about` | Executive bio + leadership pillars |
| Leadership | `#leadership` | Emerging 100 of Atlanta + professional highlights |
| Speaking | `#speaking` | Speaking topics + inquiry CTA |
| Instagram | — | Live feed from @danielaustin___ |
| Timeline | — | Career and leadership milestones |
| Connect | `#connect` | Inquiry form + social links |
