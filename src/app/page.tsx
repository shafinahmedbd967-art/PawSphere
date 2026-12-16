'use client';

import { motion } from 'framer-motion';
import Link from 'next/link';
import {
  AlertTriangle, Heart, MapPin, Users, Award, Stethoscope, Ambulance,
  HandHeart, Trophy, Camera, Send, Home as HomeIcon, Leaf, ArrowRight, Sparkles,
} from 'lucide-react';
import PageLayout from '@/components/layout/PageLayout';
import { useAppStore } from '@/store/appStore';
import { Button, Card } from '@/components/ui';
import { mockDashboardStats, mockAnimalsForAdoption } from '@/lib/mockData';
import Logo from '@/components/brand/Logo';
import { CountUp, PawTrail, Reveal, Scribble } from '@/components/home/Motion';

// Photos: Unsplash (free to use under the Unsplash License — https://unsplash.com/license)
const IMG = (id: string, w = 800) => `https://images.unsplash.com/photo-${id}?w=${w}&q=80&auto=format&fit=crop`;
const heroPhotos = {
  main: IMG('1543466835-00a7907e9de1', 900),   // happy beagle
  cat: IMG('1514888286974-6c03e2ca1dba', 400),  // black & white cat
  bird: IMG('1552728089-57bdde30beb3', 400),    // green parakeet
};

const features = [
  { icon: MapPin, title: 'Live Rescue Map', desc: 'See rescue cases, vets, shelters and feeding zones near you in real time.', href: '/map', tint: 'bg-[#DCEBF0] text-[#3B7E91]' },
  { icon: AlertTriangle, title: 'Emergency Rescue', desc: 'Report an injured animal in seconds. Nearby volunteers get alerted right away.', href: '/rescue', tint: 'bg-[#F7DEDB] text-[#C2413D]' },
  { icon: HomeIcon, title: 'Adoption', desc: 'Meet rescued friends and find the one that fits your home and lifestyle.', href: '/adopt', tint: 'bg-[#FBE6D9] text-[#C46A2E]' },
  { icon: Ambulance, title: 'Animal Ambulance', desc: 'Request an animal ambulance and follow it on the map until it arrives.', href: '/rescue', tint: 'bg-[#FDECC8] text-[#A8641B]' },
  { icon: Stethoscope, title: 'Vet Network', desc: 'Trusted vets with ratings, booking and emergency contacts in one place.', href: '/vet', tint: 'bg-primary-100 text-primary-600' },
  { icon: HandHeart, title: 'Feeding & Donation', desc: 'Support feeding zones and treatment, and see exactly where your help goes.', href: '/donate', tint: 'bg-[#EAF0D6] text-[#66802F]' },
  { icon: Users, title: 'Volunteer Network', desc: 'Pick up nearby tasks, team up with other rescuers and grow your impact.', href: '/volunteer', tint: 'bg-[#E9E1EE] text-[#8A5A8E]' },
  { icon: Trophy, title: 'Badges & Points', desc: 'Earn badges for every rescue, feeding run and donation. Become an Animal Hero.', href: '/dashboard', tint: 'bg-[#F6EFE2] text-[#8A6B3B]' },
];

const steps = [
  { icon: Camera, title: 'Spot & snap', desc: 'Take a photo of the animal and share where it is.' },
  { icon: Send, title: 'We alert helpers', desc: 'Nearby volunteers, vets and ambulances get notified.' },
  { icon: Heart, title: 'Safe & cared for', desc: 'Follow the rescue live until the animal is safe.' },
];

export default function HomePage() {
  const { t } = useAppStore();
  const pets = [...mockAnimalsForAdoption, ...mockAnimalsForAdoption]; // doubled for a seamless loop

  return (
    <PageLayout>
      {/* ─── Hero ─────────────────────────────────────────── */}
      <section className="relative overflow-hidden">
        <PawTrail className="pointer-events-none absolute -left-6 -bottom-6 w-[1100px] max-w-none opacity-[0.13] dark:opacity-[0.2] hidden md:block" />

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-14 pb-20 lg:pt-20 lg:pb-28 grid lg:grid-cols-[1.05fr_1fr] gap-14 items-center">
          {/* Copy */}
          <div>
            <motion.div
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5 }}
              className="inline-flex items-center gap-2 bg-primary-500/10 text-primary-600 dark:text-primary-300 px-4 py-1.5 rounded-full mb-6 text-sm font-bold"
            >
              <Leaf size={15} />
              {t('hero.badge')}
            </motion.div>

            <motion.h1
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.08 }}
              className="font-display text-[2.8rem] sm:text-6xl lg:text-[4.2rem] font-bold text-white leading-[1.05] mb-8"
            >
              {t('hero.title')}{' '}
              <span className="scribble text-primary-500 dark:text-primary-300">
                {t('hero.titleHighlight')}
                <Scribble />
              </span>
            </motion.h1>

            <motion.p
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.16 }}
              className="text-white/60 text-lg sm:text-xl max-w-xl mb-9 leading-relaxed"
            >
              {t('hero.subtitle')}
            </motion.p>

            <motion.div
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.24 }}
              className="flex flex-wrap items-center gap-3 mb-10"
            >
              <Link href="/rescue">
                <Button size="lg" variant="danger" className="sos-pulse">
                  <AlertTriangle size={19} />
                  {t('hero.ctaRescue')}
                </Button>
              </Link>
              <Link href="/adopt">
                <Button size="lg" variant="primary">
                  <Heart size={19} />
                  {t('hero.ctaAdopt')}
                </Button>
              </Link>
              <Link href="/map" className="group inline-flex items-center gap-1.5 px-3 py-3 font-bold text-white/70 hover:text-white">
                <MapPin size={18} />
                {t('nav.map')}
                <ArrowRight size={16} className="transition-transform group-hover:translate-x-1" />
              </Link>
            </motion.div>

            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.45 }}
              className="flex items-center gap-3"
            >
              <div className="flex -space-x-2.5">
                {['#7FBB90', '#F3BD5C', '#E8A38C', '#9FC4CF'].map((c, i) => (
                  <span key={c} className="w-9 h-9 rounded-full border-2 border-[var(--bg-page)] flex items-center justify-center text-xs font-bold text-[#2F2A22]" style={{ background: c }}>
                    {['R', 'F', 'A', 'N'][i]}
                  </span>
                ))}
              </div>
              <p className="text-white/60 text-sm">
                <span className="text-white font-bold">{mockDashboardStats.activeVolunteers}+ volunteers</span> helping animals today
              </p>
            </motion.div>
          </div>

          {/* Photo collage */}
          <div className="relative h-[420px] sm:h-[500px]">
            <motion.div
              initial={{ opacity: 0, scale: 0.92 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
              className="absolute inset-y-4 left-[8%] right-[4%] bg-primary-200/60 dark:bg-primary-800/40 animate-morph"
            />
            <motion.img
              src={heroPhotos.main}
              alt="A happy beagle smiling at the camera"
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.15, ease: [0.22, 1, 0.36, 1] }}
              className="absolute left-[14%] right-[10%] top-10 bottom-10 w-[76%] h-[calc(100%-5rem)] object-cover rounded-blob animate-morph shadow-lift"
            />
            <motion.img
              src={heroPhotos.cat}
              alt="A curious black and white cat"
              initial={{ opacity: 0, scale: 0.6 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.6, delay: 0.45, type: 'spring' }}
              className="absolute right-0 top-2 w-28 h-28 sm:w-32 sm:h-32 object-cover rounded-full border-[6px] border-[var(--bg-page)] shadow-lift animate-float"
            />
            <motion.img
              src={heroPhotos.bird}
              alt="A green parakeet on a mossy branch"
              initial={{ opacity: 0, scale: 0.6 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.6, delay: 0.6, type: 'spring' }}
              className="absolute left-0 bottom-16 w-24 h-24 sm:w-28 sm:h-28 object-cover rounded-full border-[6px] border-[var(--bg-page)] shadow-lift animate-float-slow"
            />

            {/* Floating status chips */}
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.9 }}
              className="absolute left-2 top-16 sm:left-0 bg-[var(--bg-card)] rounded-2xl shadow-lift px-4 py-3 flex items-center gap-3 animate-float-slow"
            >
              <span className="w-9 h-9 rounded-full bg-[#FBE6D9] text-[#C46A2E] flex items-center justify-center">
                <Heart size={17} className="fill-current" />
              </span>
              <div>
                <p className="text-white text-sm font-bold leading-tight">Luna found a home</p>
                <p className="text-white/50 text-xs">Adopted · Mirpur</p>
              </div>
            </motion.div>
            <motion.div
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 1.1 }}
              className="absolute right-2 bottom-4 bg-[var(--bg-card)] rounded-2xl shadow-lift px-4 py-3 flex items-center gap-3 animate-float"
            >
              <span className="relative w-9 h-9 rounded-full bg-primary-100 text-primary-600 flex items-center justify-center">
                <span className="absolute inset-0 rounded-full bg-primary-400/40 animate-ping" />
                <MapPin size={17} className="relative" />
              </span>
              <div>
                <p className="text-white text-sm font-bold leading-tight">Rescue on the way</p>
                <p className="text-white/50 text-xs">Volunteer arriving in 8 min</p>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* ─── Stats band ───────────────────────────────────── */}
      <section className="px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto">
        <Reveal>
          <div className="on-color rounded-[2rem] bg-primary-600 dark:bg-primary-800 paw-texture px-6 py-10 sm:px-12 grid grid-cols-2 lg:grid-cols-4 gap-8 text-center">
            {[
              { to: mockDashboardStats.totalRescues, suffix: '+', label: t('hero.stats.rescued') },
              { to: mockDashboardStats.activeVolunteers, suffix: '+', label: t('hero.stats.volunteers') },
              { to: 24, suffix: '+', label: t('hero.stats.vets') },
              { to: 12, suffix: '', label: t('hero.stats.shelters') },
            ].map((s) => (
              <div key={s.label}>
                <div className="font-display text-4xl sm:text-5xl font-bold text-[#FDECC8]">
                  <CountUp to={s.to} suffix={s.suffix} />
                </div>
                <div className="text-white/80 text-sm mt-1 font-semibold">{s.label}</div>
              </div>
            ))}
          </div>
        </Reveal>
      </section>

      {/* ─── Features ─────────────────────────────────────── */}
      <section className="py-24 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto">
        <Reveal className="text-center mb-14">
          <p className="text-secondary-500 font-bold mb-2">What you can do</p>
          <h2 className="font-display text-4xl sm:text-5xl font-bold text-white mb-4">
            Everything animals <span className="gradient-text">need</span>, in one place
          </h2>
          <p className="text-white/60 text-lg max-w-2xl mx-auto">
            From the first emergency call to a warm forever home.
          </p>
        </Reveal>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {features.map((f, i) => {
            const Icon = f.icon;
            return (
              <Reveal key={f.title} delay={i * 0.05}>
                <Link href={f.href} className="group block h-full">
                  <Card hover className="p-6 h-full">
                    <span className={`w-12 h-12 rounded-2xl flex items-center justify-center mb-5 transition-transform duration-300 group-hover:-rotate-6 group-hover:scale-110 ${f.tint}`}>
                      <Icon size={22} />
                    </span>
                    <h3 className="font-display text-lg font-bold text-white mb-1.5">{f.title}</h3>
                    <p className="text-white/60 text-sm leading-relaxed">{f.desc}</p>
                    <span className="mt-4 inline-flex items-center gap-1 text-sm font-bold text-primary-500 dark:text-primary-300 opacity-0 -translate-x-1 transition-all duration-300 group-hover:opacity-100 group-hover:translate-x-0">
                      Open <ArrowRight size={14} />
                    </span>
                  </Card>
                </Link>
              </Reveal>
            );
          })}
        </div>
      </section>

      {/* ─── How it works ─────────────────────────────────── */}
      <section className="py-10 px-4 sm:px-6 lg:px-8 max-w-6xl mx-auto">
        <Reveal className="text-center mb-14">
          <p className="text-secondary-500 font-bold mb-2">How a rescue works</p>
          <h2 className="font-display text-4xl sm:text-5xl font-bold text-white">Three steps to safety</h2>
        </Reveal>
        <div className="relative grid md:grid-cols-3 gap-10">
          <svg className="hidden md:block absolute top-9 left-[16%] right-[16%] w-[68%] h-6" viewBox="0 0 600 24" preserveAspectRatio="none" aria-hidden="true">
            <motion.path
              d="M2 12 C150 -4, 300 28, 598 12"
              stroke="#E39B3B"
              strokeWidth="3"
              strokeDasharray="2 10"
              strokeLinecap="round"
              fill="none"
              initial={{ pathLength: 0 }}
              whileInView={{ pathLength: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 1.4, ease: 'easeInOut' }}
            />
          </svg>
          {steps.map((s, i) => {
            const Icon = s.icon;
            return (
              <Reveal key={s.title} delay={0.15 + i * 0.2} className="relative text-center">
                <div className="mx-auto w-[4.5rem] h-[4.5rem] rounded-full bg-[var(--bg-card)] border-2 border-primary-300/60 shadow-soft flex items-center justify-center text-primary-500 dark:text-primary-300 mb-5">
                  <Icon size={28} />
                </div>
                <span className="text-secondary-500 font-display font-bold">Step {i + 1}</span>
                <h3 className="font-display text-xl font-bold text-white mt-1 mb-2">{s.title}</h3>
                <p className="text-white/60 text-sm max-w-[16rem] mx-auto">{s.desc}</p>
              </Reveal>
            );
          })}
        </div>
      </section>

      {/* ─── Friends waiting for a home (marquee) ─────────── */}
      <section className="py-24">
        <Reveal className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-wrap items-end justify-between gap-4 mb-10">
          <div>
            <p className="text-secondary-500 font-bold mb-2">Ready for adoption</p>
            <h2 className="font-display text-4xl sm:text-5xl font-bold text-white">Friends waiting for a home</h2>
          </div>
          <Link href="/adopt" className="group inline-flex items-center gap-1.5 font-bold text-primary-500 dark:text-primary-300">
            See all pets <ArrowRight size={17} className="transition-transform group-hover:translate-x-1" />
          </Link>
        </Reveal>

        <div className="mask-fade-x overflow-hidden">
          <div className="flex w-max gap-5 animate-marquee hover:[animation-play-state:paused] px-4">
            {pets.map((a, i) => (
              <Link
                href="/adopt"
                key={`${a.id}-${i}`}
                aria-hidden={i >= mockAnimalsForAdoption.length}
                tabIndex={i >= mockAnimalsForAdoption.length ? -1 : 0}
                className="group w-60 shrink-0 bg-[var(--bg-card)] rounded-3xl border border-white/10 overflow-hidden shadow-soft transition-all duration-300 hover:-translate-y-1.5 hover:shadow-lift"
              >
                <div className="h-52 overflow-hidden bg-cream-200">
                  <img
                    src={a.image.replace('w=400', 'w=500&q=80&auto=format&fit=crop')}
                    alt={`${a.name}, a ${a.species.toLowerCase()} for adoption`}
                    loading="lazy"
                    className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                  />
                </div>
                <div className="p-4">
                  <div className="flex items-center justify-between">
                    <h3 className="font-display text-xl font-bold text-white">{a.name}</h3>
                    <Heart size={18} className="text-[#E8A38C] transition-transform group-hover:scale-125 group-hover:fill-current" />
                  </div>
                  <p className="text-white/50 text-sm">{a.breed} · {a.age}</p>
                  <p className="text-white/50 text-xs mt-1 flex items-center gap-1"><MapPin size={12} /> {a.location}</p>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* ─── Community activity ───────────────────────────── */}
      <section className="pb-16 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-5">
          <Reveal>
            <Card className="p-6 h-full">
              <h3 className="font-display text-xl font-bold text-white mb-4 flex items-center gap-2">
                <Award size={19} className="text-secondary-400" />
                Top volunteers
              </h3>
              <div className="space-y-3">
                {[
                  { name: 'Rahim Chowdhury', points: 2100, medal: '#E3B341' },
                  { name: 'Ahmed Hossain', points: 1250, medal: '#B8BCC2' },
                  { name: 'Fatema Khatun', points: 980, medal: '#C98B55' },
                ].map((v, i) => (
                  <div key={v.name} className="flex items-center justify-between p-2 rounded-2xl hover:bg-white/5 transition-colors">
                    <div className="flex items-center gap-3">
                      <span className="w-8 h-8 rounded-full flex items-center justify-center text-sm font-bold text-[#2F2A22]" style={{ background: v.medal }}>
                        {i + 1}
                      </span>
                      <span className="text-white text-sm font-semibold">{v.name}</span>
                    </div>
                    <span className="text-primary-500 dark:text-primary-300 font-bold text-sm">{v.points} pts</span>
                  </div>
                ))}
              </div>
            </Card>
          </Reveal>

          <Reveal delay={0.1} className="lg:col-span-2">
            <Card className="p-6 h-full">
              <h3 className="font-display text-xl font-bold text-white mb-4">Recent rescues</h3>
              <div className="space-y-2.5">
                {[
                  { title: 'Injured dog rescued from Mohakhali', time: '2h ago', status: 'inProgress', label: 'In progress' },
                  { title: 'Abandoned kittens found in Dhanmondi', time: '4h ago', status: 'accepted', label: 'Accepted' },
                  { title: 'Bird with a broken wing — Banani', time: '1d ago', status: 'completed', label: 'Completed' },
                ].map((r) => (
                  <div key={r.title} className="flex items-center justify-between gap-3 p-3.5 rounded-2xl bg-white/5">
                    <div className="flex items-center gap-3 min-w-0">
                      <span className="w-9 h-9 shrink-0 rounded-full bg-primary-500/10 text-primary-500 dark:text-primary-300 flex items-center justify-center">
                        <Heart size={16} />
                      </span>
                      <div className="min-w-0">
                        <p className="text-white text-sm font-semibold truncate">{r.title}</p>
                        <p className="text-white/40 text-xs">{r.time}</p>
                      </div>
                    </div>
                    <span className={`shrink-0 text-xs font-bold px-2.5 py-1 rounded-full status-${r.status}`}>{r.label}</span>
                  </div>
                ))}
              </div>
            </Card>
          </Reveal>
        </div>
      </section>

      {/* ─── CTA ──────────────────────────────────────────── */}
      <section className="py-16 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto">
        <Reveal>
          <div className="on-color relative overflow-hidden rounded-[2.5rem] bg-secondary-400 paw-texture px-8 py-16 sm:px-16 text-center">
            <motion.div
              className="absolute -right-10 -top-10 w-48 h-48 rounded-full bg-white/15"
              animate={{ scale: [1, 1.08, 1] }}
              transition={{ repeat: Infinity, duration: 6, ease: 'easeInOut' }}
            />
            <motion.div
              className="absolute -left-14 -bottom-16 w-56 h-56 rounded-full bg-[#2F2A22]/10"
              animate={{ scale: [1, 1.1, 1] }}
              transition={{ repeat: Infinity, duration: 7, ease: 'easeInOut' }}
            />
            <div className="relative">
              <Sparkles className="mx-auto mb-4 text-white animate-wiggle" size={34} />
              <h2 className="font-display text-4xl sm:text-5xl font-bold text-white mb-4">Ready to make a difference?</h2>
              <p className="text-white/90 text-lg mb-8 max-w-xl mx-auto">
                Join {mockDashboardStats.activeVolunteers} volunteers already making Bangladesh safer for animals.
              </p>
              <div className="flex flex-wrap justify-center gap-3">
                <Link href="/volunteer">
                  <Button size="lg" variant="primary">
                    <Users size={19} /> Become a volunteer
                  </Button>
                </Link>
                <Link
                  href="/donate"
                  className="inline-flex items-center gap-2 px-7 py-3.5 rounded-full bg-white font-bold text-[#864C1A] hover:bg-cream transition-colors"
                >
                  <HandHeart size={19} /> Make a donation
                </Link>
              </div>
            </div>
          </div>
        </Reveal>
      </section>

      {/* ─── Footer ───────────────────────────────────────── */}
      <footer className="border-t border-white/10 py-12 px-4 sm:px-6 lg:px-8 mt-8">
        <div className="max-w-7xl mx-auto grid gap-8 sm:grid-cols-[1.4fr_1fr_1fr]">
          <div>
            <Logo size={34} />
            <p className="text-white/50 text-sm mt-3 max-w-xs">
              A community platform for rescue, adoption and care of animals in Bangladesh.
            </p>
          </div>
          <div>
            <p className="text-white font-bold mb-3">Get help</p>
            <ul className="space-y-2 text-sm">
              {[['/rescue', 'Report emergency'], ['/vet', 'Find a vet'], ['/map', 'Live map']].map(([href, label]) => (
                <li key={href}><Link href={href} className="text-white/60 hover:text-primary-500">{label}</Link></li>
              ))}
            </ul>
          </div>
          <div>
            <p className="text-white font-bold mb-3">Get involved</p>
            <ul className="space-y-2 text-sm">
              {[['/adopt', 'Adopt a pet'], ['/volunteer', 'Volunteer'], ['/donate', 'Donate']].map(([href, label]) => (
                <li key={href}><Link href={href} className="text-white/60 hover:text-primary-500">{label}</Link></li>
              ))}
            </ul>
          </div>
        </div>
        <div className="max-w-7xl mx-auto mt-10 pt-6 border-t border-white/10 flex flex-col sm:flex-row items-center justify-between gap-3 text-xs text-white/40">
          <p>© {new Date().getFullYear()} PawSphere · Made with care for every animal in Bangladesh</p>
          <p>
            Photos from{' '}
            <a href="https://unsplash.com/license" target="_blank" rel="noreferrer" className="underline hover:text-white/70">Unsplash</a>
          </p>
        </div>
      </footer>
    </PageLayout>
  );
}
