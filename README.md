<div align="center">

<img src="docs/screenshots/banner.webp" alt="PawSphere — desktop and mobile preview" width="100%" />

<br />

# PawSphere

**A community platform for animal rescue, adoption and care in Bangladesh.**

Report an animal in distress, follow the rescue on a live map, adopt a rescued friend, find a vet or join as a volunteer, in English or বাংলা.

<br />

![Next.js](https://img.shields.io/badge/Next.js_14-000000?style=for-the-badge&logo=nextdotjs&logoColor=white)
![React](https://img.shields.io/badge/React_18-149ECA?style=for-the-badge&logo=react&logoColor=white)
![TypeScript](https://img.shields.io/badge/TypeScript-3178C6?style=for-the-badge&logo=typescript&logoColor=white)
![Tailwind CSS](https://img.shields.io/badge/Tailwind_CSS-0EA5E9?style=for-the-badge&logo=tailwindcss&logoColor=white)
![Leaflet](https://img.shields.io/badge/Leaflet-199900?style=for-the-badge&logo=leaflet&logoColor=white)
![Framer Motion](https://img.shields.io/badge/Framer_Motion-0055FF?style=for-the-badge&logo=framer&logoColor=white)

![Status](https://img.shields.io/badge/status-frontend_prototype-E39B3B?style=flat-square)
![License](https://img.shields.io/badge/license-MIT-3F7D4E?style=flat-square)
![i18n](https://img.shields.io/badge/languages-English_·_বাংলা-3F7D4E?style=flat-square)

### [🌐 Live demo →](https://shafinahmedbd967-art.github.io/PawSphere/)

[Overview](#-overview) · [Screenshots](#-screenshots) · [Features](#-features) · [Design](#-design-system) · [Tech stack](#-tech-stack) · [Getting started](#-getting-started) · [Roadmap](#-roadmap)

</div>

---

## 🐾 Overview

Every day, injured and abandoned animals in Bangladesh wait for help while rescue efforts are scattered across Facebook groups, phone calls and individual volunteers. **PawSphere brings that work into one place**: a single platform where anyone can raise an alert and the right people (volunteers, vets, ambulances and shelters) can act on it.

| | |
|---|---|
| 🆘 **Report fast** | One-tap SOS and a short rescue form with photo, location and severity |
| 🗺️ **See everything nearby** | Live map of rescue cases, vets, shelters, feeding zones and ambulances |
| 🏠 **Find a home** | Adoption listings with health records, temperament and a match score |
| 🤝 **Act together** | Volunteer tasks, a leaderboard, donations and a community feed |
| 🌐 **Built for Bangladesh** | Full English and Bangla interface, local areas, BDT currency |

> **Note:** This repository is the **frontend prototype**. All data is mock data from `src/lib/mockData.ts`, and actions such as booking, SOS and accepting a case update the screen but are not sent to a server. See the [Roadmap](#-roadmap) for the planned backend.

---

## 📸 Screenshots

### Home: light & dark

<table>
  <tr>
    <td width="50%"><img src="docs/screenshots/home-light.webp" alt="Home page in light mode" /></td>
    <td width="50%"><img src="docs/screenshots/home-dark.webp" alt="Home page in dark mode" /></td>
  </tr>
  <tr>
    <td align="center"><sub><b>Meadow</b> (light, default)</sub></td>
    <td align="center"><sub><b>Forest night</b> (dark)</sub></td>
  </tr>
</table>

### Live rescue map

<img src="docs/screenshots/map.webp" alt="Live rescue map with markers for rescues, vets, shelters and ambulances, and a sidebar of active cases" />

<sub>Filter by type, click a case to fly to it, open directions in Google Maps, locate yourself, or send an SOS. Map data © OpenStreetMap contributors.</sub>

### Adoption & rescue

<table>
  <tr>
    <td width="50%"><img src="docs/screenshots/adopt.webp" alt="Adoption page with pet cards" /></td>
    <td width="50%"><img src="docs/screenshots/rescue.webp" alt="Rescue and emergency page with case cards" /></td>
  </tr>
  <tr>
    <td align="center"><sub>Adoption listings with match score, health & temperament</sub></td>
    <td align="center"><sub>Rescue cases with status steps and AI severity score</sub></td>
  </tr>
</table>

### Features, pets & dashboard

<table>
  <tr>
    <td width="50%"><img src="docs/screenshots/home-features.webp" alt="Feature grid and three-step rescue flow" /></td>
    <td width="50%"><img src="docs/screenshots/home-pets.webp" alt="Scrolling carousel of pets waiting for adoption" /></td>
  </tr>
  <tr>
    <td colspan="2"><img src="docs/screenshots/dashboard.webp" alt="Analytics dashboard with stats, rescue trend and animals by type" /></td>
  </tr>
</table>

### Bangla & mobile

<table>
  <tr>
    <td width="56%" valign="top"><img src="docs/screenshots/home-bangla.webp" alt="Home page in Bangla" /><br /><sub>One click switches the whole interface to বাংলা</sub></td>
    <td width="22%" valign="top"><img src="docs/screenshots/mobile-home.webp" alt="Mobile home screen" /></td>
    <td width="22%" valign="top"><img src="docs/screenshots/mobile-map.webp" alt="Mobile map screen" /></td>
  </tr>
</table>

---

## ✨ Features

| Module | What you can do | Route |
|---|---|---|
| 🏡 **Home** | Animated hero, live counters, feature overview, adoptable pets carousel, community activity | `/` |
| 🗺️ **Live Map** | Markers for rescues, vets, shelters, feeding zones and ambulances · filters · fly-to · "locate me" · directions · SOS | `/map` |
| 🆘 **Rescue** | Report a case with photo & location · mock AI severity check · accept → start → complete flow · request or book an ambulance | `/rescue` |
| 🏠 **Adopt** | Search and filter pets · health & behaviour tags · match score · smart-match form · apply or message the shelter | `/adopt` |
| 🩺 **Vets** | Vet directory with ratings and fees · book appointments · one-tap call · 24/7 hotline | `/vet` |
| 🙋 **Volunteer** | Volunteer profiles · open tasks with points · assign and accept tasks · leaderboard | `/volunteer` |
| 💚 **Donate** | Give to medical, food, shelter or ambulance funds · see where money goes · monthly donation chart | `/donate` |
| 💬 **Community** | Success stories, lost-pet alerts and updates · like, share and post | `/community` |
| 📊 **Dashboard** | Rescue trend, animals by type, incident heat map, leaderboard | `/dashboard` |
| 🔐 **Auth** | Sign in / sign up with roles, or one-click demo accounts | `/auth` |

**Across the app**

- 🌐 **Bilingual:** every label comes from `src/translations/en.json` and `bn.json`, and the `lang` attribute switches too
- 🌗 **Light & dark themes:** saved per browser and applied before first paint, so there is no flash
- 🎞️ **Motion:** page transitions, scroll reveals, count-up stats, a walking paw-print trail and an animated nav highlight. All of it is turned off for users who prefer reduced motion
- 📱 **Responsive:** from 360 px phones to wide desktops
- ♿ **Accessible basics:** visible focus rings, labelled icon buttons and alt text on photos

---

## 🎨 Design system

<table>
  <tr>
    <td align="center"><img src="src/app/icon.svg" width="72" alt="PawSphere logo" /><br /><sub><b>Logo</b><br />A paw inside a sphere,<br />with an orbit line</sub></td>
    <td>

**Palette: nature & warm fur**

![Moss](https://img.shields.io/badge/Moss-%233F7D4E-3F7D4E?style=flat-square)
![Leaf](https://img.shields.io/badge/Leaf-%237FBB90-7FBB90?style=flat-square)
![Honey](https://img.shields.io/badge/Honey-%23E39B3B-E39B3B?style=flat-square)
![Cream](https://img.shields.io/badge/Cream-%23FBF7EF-FBF7EF?style=flat-square)
![Bark](https://img.shields.io/badge/Bark-%232F2A22-2F2A22?style=flat-square)
![Alert](https://img.shields.io/badge/Alert-%23D9534F-D9534F?style=flat-square)

**Typography:** [Baloo Da 2](https://fonts.google.com/specimen/Baloo+Da+2) for headings (rounded and friendly, with Bangla support) · [Nunito](https://fonts.google.com/specimen/Nunito) for body text · [Hind Siliguri](https://fonts.google.com/specimen/Hind+Siliguri) for Bangla text. All three are self-hosted with `@fontsource`.

**Style:** soft cards, rounded pill buttons, earthy tones and gentle motion, aiming for warm and trustworthy rather than flashy.

</td>
  </tr>
</table>

Theme tokens live in [`tailwind.config.js`](tailwind.config.js) (`primary` = moss, `secondary` = honey, `cream`, `bark`) and as CSS variables in [`src/app/globals.css`](src/app/globals.css).

---

## 🛠 Tech stack

| Area | Tools |
|---|---|
| Framework | [Next.js 14](https://nextjs.org/) (App Router), React 18, TypeScript |
| Styling | Tailwind CSS 3, CSS variables for theming, `@fontsource` fonts |
| State | [Zustand](https://zustand-demo.pmnd.rs/) with `persist` (theme, language, user) |
| Maps | [Leaflet](https://leafletjs.com/) + React Leaflet, [OpenStreetMap](https://www.openstreetmap.org/) tiles |
| Motion | [Framer Motion](https://www.framer.com/motion/) |
| Charts | [Recharts](https://recharts.org/) |
| Notifications | React Hot Toast |
| Icons | [Lucide](https://lucide.dev/) |

---

## 📂 Project structure

```text
pawsphere/
├── docs/                    # Project report, slides, UML & use-case diagrams, screenshots
├── src/
│   ├── app/                 # Next.js routes (App Router)
│   │   ├── page.tsx         #   Home
│   │   ├── map/  rescue/  adopt/  vet/  volunteer/
│   │   ├── donate/  community/  dashboard/  auth/
│   │   ├── layout.tsx       #   Fonts, theme boot script, toaster
│   │   ├── globals.css      #   Theme tokens & shared styles
│   │   └── icon.svg         #   Favicon / logo
│   ├── components/
│   │   ├── brand/           # Logo & paw glyph
│   │   ├── home/            # Motion helpers (CountUp, Reveal, PawTrail…)
│   │   ├── layout/          # Navbar, PageLayout, ThemeProvider
│   │   ├── map/             # Leaflet map component
│   │   └── ui/              # Button, Card, Badge, Input…
│   ├── lib/mockData.ts      # Demo data
│   ├── store/appStore.ts    # Zustand store (theme, language, user, notifications)
│   └── translations/        # en.json, bn.json
└── tailwind.config.js
```

---

## 🚀 Getting started

**Requirements:** Node.js 18.17 or newer, and npm.

```bash
git clone https://github.com/shafinahmedbd967-art/PawSphere.git
cd PawSphere
npm install
npm run dev
```

Then open **http://localhost:3000**.

| Script | What it does |
|---|---|
| `npm run dev` | Start the dev server with hot reload |
| `npm run build` | Build the static site into `out/` |
| `npm run lint` | Run ESLint |

### Deployment

The site is exported as static files (`output: 'export'` in [`next.config.mjs`](next.config.mjs)) and published to **GitHub Pages** by the workflow in [`.github/workflows/deploy-pages.yml`](.github/workflows/deploy-pages.yml). Every push to `main` rebuilds and redeploys it automatically.

### Demo accounts

There is no real authentication yet. On `/auth`, pick one of the one-click demo accounts to see the app as that role:

| Role | Email | Password |
|---|---|---|
| 👑 Admin | `admin@pawsphere.bd` | `demo123` |
| 🩺 Vet | `vet@pawsphere.bd` | `demo123` |
| 🙋 Volunteer | `vol@pawsphere.bd` | `demo123` |
| 👤 User | `user@pawsphere.bd` | `demo123` |

---

## 🛣 Roadmap

- [x] Responsive UI for all ten modules
- [x] English / Bangla and light / dark themes
- [x] Live map with OpenStreetMap, filters and geolocation
- [ ] Database & API: PostgreSQL + Prisma
- [ ] Real authentication and role-based access: NextAuth.js
- [ ] Photo uploads: Cloudinary
- [ ] Real-time rescue updates: Socket.io
- [ ] Push notifications for SOS and lost pets
- [ ] Local payments: bKash, Nagad, SSLCommerz
- [ ] Injury detection from photos with a computer-vision model

---

## 🤝 Contributing

Issues and pull requests are welcome. For larger changes, please open an issue first to discuss what you would like to change.

1. Fork the repo and create a branch: `git checkout -b feature/my-change`
2. Run `npm run build` to make sure everything compiles
3. Open a pull request with a short description and a screenshot for UI changes

---

## 📄 Project documents

The academic deliverables are in [`docs/`](docs): the project report (PDF), presentation slides, the UML class diagram and the use-case diagram.

---

## 🙏 Credits

- Animal photos from [Unsplash](https://unsplash.com/license), free to use under the Unsplash License
- Map data © [OpenStreetMap](https://www.openstreetmap.org/copyright) contributors
- Icons by [Lucide](https://lucide.dev/)
- Inspired by the rescuers, volunteers, vets and NGOs who care for animals across Bangladesh

---

## 👨‍💻 Author

**Shafin Ahmed**, CSE, Daffodil International University

[![GitHub](https://img.shields.io/badge/GitHub-shafinahmedbd967--art-181717?style=flat-square&logo=github)](https://github.com/shafinahmedbd967-art)
[![LinkedIn](https://img.shields.io/badge/LinkedIn-Shafin_Ahmed-0A66C2?style=flat-square&logo=linkedin&logoColor=white)](https://www.linkedin.com/in/shafin-ahmed-cse2305184/)

## 📜 License

Released under the [MIT License](LICENSE).

<div align="center">
<br />
<sub>🐾 Every animal deserves safety, care and a second chance. Made with love for Bangladesh.</sub>
</div>
