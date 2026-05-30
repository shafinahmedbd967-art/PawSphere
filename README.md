# 🐾 PawSphere — Smart Animal Rescue & Adoption Platform

<div align="center">

### 🌍 A Community-Driven Animal Rescue, Adoption & Welfare Ecosystem

Connecting rescuers, volunteers, veterinarians, shelters, donors, and animal lovers through one intelligent platform.

🇧🇩 Built for the animals of Bangladesh

![Next.js](https://img.shields.io/badge/Next.js-14-black)
![TypeScript](https://img.shields.io/badge/TypeScript-Ready-blue)
![Tailwind](https://img.shields.io/badge/TailwindCSS-Styled-38BDF8)
![License](https://img.shields.io/badge/License-MIT-green)
![Status](https://img.shields.io/badge/Status-Active-success)

</div>

---

# 📖 Overview

Every day thousands of injured, abandoned, and homeless animals struggle to receive immediate help. Rescue efforts are often fragmented across social media groups, volunteers, NGOs, and individual rescuers.

**PawSphere** solves this problem by providing a centralized digital ecosystem where people can:

* Report animals in distress
* Request emergency rescue services
* Locate nearby veterinarians
* Adopt rescued animals
* Volunteer for rescue missions
* Donate food, medicine, or funds
* Receive lost pet alerts
* Track rescue activities transparently

The platform combines modern web technologies with location intelligence, smart matching systems, and community engagement features to create a scalable animal welfare network.

---

# 🎯 Mission

To create a technology-driven ecosystem that improves animal welfare by making rescue, adoption, medical support, and community participation more accessible and efficient.

---

# 🌟 Key Features

## 🗺️ Live Animal Rescue Map

Interactive rescue map powered by:

* OpenStreetMap
* Leaflet
* React Leaflet

Features:

* Live rescue reports
* Shelter locations
* Veterinary clinics
* Volunteer locations
* Emergency incident markers
* Lost pet sightings

---

## 🆘 Emergency Rescue System

Quick emergency reporting system allowing users to:

* Report injured animals
* Upload incident details
* Share rescue location
* Request urgent assistance
* Notify nearby volunteers

---

## 🚑 Animal Ambulance Service

Dedicated animal transportation module.

Features:

* Ambulance request
* Driver assignment
* Live tracking
* Rescue status updates
* Emergency contact support

---

## 🏠 Smart Adoption Platform

A modern adoption system designed to match pets with suitable adopters.

### Matching Factors

* Living environment
* Family size
* Previous pet experience
* Available space
* Animal temperament
* Lifestyle compatibility

This creates better long-term adoption outcomes.

---

## 🏥 Veterinary Network

Find and connect with trusted veterinarians.

Features:

* Vet directory
* Clinic information
* Appointment scheduling
* Availability tracking
* Consultation requests

---

## 👥 Volunteer Management System

Organizes volunteers efficiently.

Features:

* Volunteer registration
* Rescue task assignment
* Mission participation
* Activity tracking
* Volunteer achievements

---

## 🍖 Feeding & Donation System

Support animals through donations.

Users can donate:

* Food
* Medicine
* Rescue equipment
* Financial contributions

Donation transparency includes:

* Usage reports
* Distribution updates
* Impact metrics

---

## 📢 Lost Pet Alert Network

Community-powered lost pet reporting.

Features:

* Missing pet announcements
* Nearby user notifications
* Map-based sightings
* Recovery updates

---

## 💬 Community Feed

A social feed dedicated to animal welfare.

Users can:

* Share rescue stories
* Post updates
* Upload photos
* Discuss adoption experiences
* Spread awareness

---

## 🧠 AI Severity Analysis (Prototype)

Mock AI module capable of:

* Evaluating rescue urgency
* Categorizing incidents
* Prioritizing emergency requests

Future versions may integrate computer vision models for injury assessment.

---

## 📊 Analytics Dashboard

Comprehensive administrative dashboard.

Metrics include:

* Rescue statistics
* Adoption rates
* Volunteer activity
* Donation tracking
* User engagement
* Geographic rescue distribution

---

## 🏆 Gamification System

Encourages community participation through:

* Experience Points (XP)
* Achievement Badges
* Leaderboards
* Volunteer Levels
* Contribution Rewards

---

## 🔐 Authentication & Role Management

Role-based access control.

Supported roles:

### 👑 Admin

Full system management.

### 🩺 Veterinarian

Medical services and appointments.

### 🙋 Volunteer

Rescue participation and task management.

### 👤 User

Reporting, adoption, donations, and community engagement.

---

## 🌐 Multi-Language Support

Languages:

* English 🇺🇸
* Bangla 🇧🇩

Implemented using JSON-based localization files.

---

## 🌙 Dark Mode & Light Mode

Modern UI experience featuring:

* Dark Theme
* Light Theme
* Theme persistence

---

## 📱 Fully Responsive

Designed using a Mobile-First approach.

Compatible with:

* Smartphones
* Tablets
* Laptops
* Desktop Computers

---

# 🛠 Technology Stack

## Frontend

* Next.js 14
* React
* TypeScript
* Tailwind CSS

## State Management

* Zustand

## Mapping

* Leaflet
* React Leaflet
* OpenStreetMap

## Animation

* Framer Motion

## Charts & Analytics

* Recharts

## Notifications

* React Hot Toast

## Internationalization

* Custom JSON Translation System

---

# 📂 Project Structure

```text
src/
├── app/
│   ├── page.tsx
│   ├── map/page.tsx
│   ├── rescue/page.tsx
│   ├── adopt/page.tsx
│   ├── vet/page.tsx
│   ├── volunteer/page.tsx
│   ├── donate/page.tsx
│   ├── community/page.tsx
│   ├── dashboard/page.tsx
│   └── auth/page.tsx
│
├── components/
│   ├── layout/
│   ├── map/
│   └── ui/
│
├── store/
│   └── appStore.ts
│
├── lib/
│   └── mockData.ts
│
└── translations/
    ├── en.json
    └── bn.json
```

---

# 🚀 Getting Started

## Prerequisites

Install:

* Node.js 18+
* npm or yarn

---

## Installation

### Clone Repository

```bash
git clone https://github.com/yourusername/pawsphere.git
```

### Navigate to Project

```bash
cd pawsphere
```

### Install Dependencies

```bash
npm install
```

### Run Development Server

```bash
npm run dev
```

### Open Browser

```bash
http://localhost:3000
```

---

# 🔐 Demo Accounts

| Role      | Email                                           | Password |
| --------- | ----------------------------------------------- | -------- |
| Admin     | [admin@pawsphere.bd](mailto:admin@pawsphere.bd) | demo123  |
| Vet       | [vet@pawsphere.bd](mailto:vet@pawsphere.bd)     | demo123  |
| Volunteer | [vol@pawsphere.bd](mailto:vol@pawsphere.bd)     | demo123  |
| User      | [user@pawsphere.bd](mailto:user@pawsphere.bd)   | demo123  |

---

# 🎨 Design System

## Color Palette

Primary:

```css
#FF8C42
```

Warm Orange

Secondary:

```css
#2EC4B6
```

Teal

---

## Typography

Display Font:

* Sora

Body Font:

* DM Sans

Bangla Font:

* Hind Siliguri

---

## UI Style

Combination of:

* Glassmorphism
* Neumorphism
* Modern Dashboard Design
* Mobile-First UX

---

# 🛣 Future Roadmap

## Database

* PostgreSQL
* Prisma ORM

## Authentication

* NextAuth.js
* Clerk

## Cloud Storage

* Cloudinary

## Real-Time Features

* Socket.io

## Push Notifications

* Firebase
* OneSignal

## Payments

* bKash
* Nagad
* SSLCommerz

## AI Integration

* OpenAI Vision API
* Animal Injury Detection
* Rescue Priority Prediction

---

# 🤝 Contributing

Contributions are welcome.

You can help by:

* Reporting bugs
* Suggesting improvements
* Creating pull requests
* Improving documentation
* Adding new features

---

# 📜 License

This project is licensed under the MIT License.

---

# ❤️ Acknowledgements

Special thanks to:

* Animal rescuers
* Volunteers
* Veterinarians
* NGOs
* Animal welfare communities

whose efforts inspired the creation of PawSphere.

---

# 👨‍💻 Author

**Shafin Ahmed**

GitHub: https://github.com/shafinahmedbd967-art

---

# 🐾 Final Note

> "Every animal deserves safety, care, and a second chance."

PawSphere aims to become a digital bridge between animals in need and the people willing to help them.

Together, we can build a kinder world for animals. ❤️🐾

🇧🇩 Made with love for Bangladesh.
