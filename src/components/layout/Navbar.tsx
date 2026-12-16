'use client';

import { useEffect, useRef, useState } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { motion, AnimatePresence } from 'framer-motion';
import {
  MapPin, AlertTriangle, Heart, Stethoscope, Users, HandHeart,
  MessageSquare, LayoutDashboard, Bell, Sun, Moon, Globe,
  Menu, X, LogIn, LogOut, ChevronDown, User as UserIcon,
} from 'lucide-react';
import { useAppStore } from '@/store/appStore';
import { clsx } from 'clsx';
import Logo from '@/components/brand/Logo';

const navItems = [
  { href: '/map', icon: MapPin, key: 'nav.map' },
  { href: '/rescue', icon: AlertTriangle, key: 'nav.rescue' },
  { href: '/adopt', icon: Heart, key: 'nav.adopt' },
  { href: '/vet', icon: Stethoscope, key: 'nav.vet' },
  { href: '/volunteer', icon: Users, key: 'nav.volunteer' },
  { href: '/donate', icon: HandHeart, key: 'nav.donate' },
  { href: '/community', icon: MessageSquare, key: 'nav.community' },
  { href: '/dashboard', icon: LayoutDashboard, key: 'nav.dashboard' },
];

const dropdown = {
  initial: { opacity: 0, y: 8, scale: 0.98 },
  animate: { opacity: 1, y: 0, scale: 1 },
  exit: { opacity: 0, y: 8, scale: 0.98 },
  transition: { duration: 0.18 },
};

export default function Navbar() {
  const pathname = usePathname();
  const { t, language, setLanguage, theme, toggleTheme, user, setUser, notifications, markNotificationRead, unreadCount } = useAppStore();
  const [mobileOpen, setMobileOpen] = useState(false);
  const [openMenu, setOpenMenu] = useState<'notif' | 'user' | null>(null);
  const [scrolled, setScrolled] = useState(false);
  const menuRef = useRef<HTMLDivElement>(null);
  const count = unreadCount();

  // Close dropdowns on outside click / Escape
  useEffect(() => {
    const onDown = (e: MouseEvent) => {
      if (menuRef.current && !menuRef.current.contains(e.target as Node)) setOpenMenu(null);
    };
    const onKey = (e: KeyboardEvent) => e.key === 'Escape' && setOpenMenu(null);
    document.addEventListener('mousedown', onDown);
    document.addEventListener('keydown', onKey);
    return () => {
      document.removeEventListener('mousedown', onDown);
      document.removeEventListener('keydown', onKey);
    };
  }, []);

  // Slightly stronger bar once the page scrolls
  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const toggle = (m: 'notif' | 'user') => setOpenMenu((cur) => (cur === m ? null : m));

  return (
    <nav
      className={clsx(
        'fixed top-0 left-0 right-0 z-50 glass border-b border-white/10 transition-shadow duration-300',
        scrolled && 'shadow-soft'
      )}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16 gap-3">
          <Link href="/" className="group shrink-0" aria-label="PawSphere home">
            <Logo size={34} />
          </Link>

          {/* Desktop nav: icons on lg, icons + labels on xl */}
          <div className="hidden lg:flex items-center gap-0.5">
            {navItems.map((item) => {
              const Icon = item.icon;
              const active = pathname === item.href;
              return (
                <Link
                  key={item.href}
                  href={item.href}
                  title={t(item.key)}
                  className={clsx(
                    'relative flex items-center gap-1.5 px-3 py-2 rounded-full text-sm font-semibold whitespace-nowrap transition-colors duration-200',
                    active ? 'text-primary-600 dark:text-primary-300' : 'text-white/60 hover:text-white'
                  )}
                >
                  {active && (
                    <motion.span
                      layoutId="nav-pill"
                      className="absolute inset-0 rounded-full bg-primary-500/10 dark:bg-primary-300/10"
                      transition={{ type: 'spring', stiffness: 380, damping: 30 }}
                    />
                  )}
                  <Icon size={15} className="relative" />
                  <span className="relative hidden xl:inline">{t(item.key)}</span>
                </Link>
              );
            })}
          </div>

          <div ref={menuRef} className="flex items-center gap-0.5 sm:gap-1.5">
            <button
              onClick={() => setLanguage(language === 'en' ? 'bn' : 'en')}
              className="flex items-center gap-1.5 px-2.5 sm:px-3 h-9 rounded-full text-white/70 hover:text-white hover:bg-white/10 text-sm font-semibold transition-colors"
              aria-label="Switch language"
            >
              <Globe size={15} />
              <span className="hidden sm:inline">{language === 'en' ? 'বাংলা' : 'EN'}</span>
            </button>

            <button
              onClick={toggleTheme}
              className="w-9 h-9 rounded-full flex items-center justify-center text-white/70 hover:text-white hover:bg-white/10 transition-colors"
              aria-label={theme === 'dark' ? 'Switch to light mode' : 'Switch to dark mode'}
            >
              <AnimatePresence mode="wait" initial={false}>
                <motion.span
                  key={theme}
                  initial={{ rotate: -90, opacity: 0 }}
                  animate={{ rotate: 0, opacity: 1 }}
                  exit={{ rotate: 90, opacity: 0 }}
                  transition={{ duration: 0.2 }}
                >
                  {theme === 'dark' ? <Sun size={16} /> : <Moon size={16} />}
                </motion.span>
              </AnimatePresence>
            </button>

            {/* Notifications */}
            <div className="relative">
              <button
                onClick={() => toggle('notif')}
                className="relative w-9 h-9 rounded-full flex items-center justify-center text-white/70 hover:text-white hover:bg-white/10 transition-colors"
                aria-label={t('common.notifications')}
                aria-expanded={openMenu === 'notif'}
              >
                <Bell size={16} />
                {count > 0 && (
                  <span className="on-color absolute top-0.5 right-0.5 min-w-4 h-4 px-1 bg-secondary-400 rounded-full text-[10px] text-white flex items-center justify-center font-bold">
                    {count}
                  </span>
                )}
              </button>
              <AnimatePresence>
                {openMenu === 'notif' && (
                  <motion.div
                    {...dropdown}
                    className="absolute right-0 top-12 w-80 bg-[var(--bg-card)] rounded-3xl border border-white/10 p-3 shadow-lift"
                  >
                    <p className="text-white font-bold px-2 pb-2 border-b border-white/10">{t('common.notifications')}</p>
                    <div className="mt-2 space-y-1.5 max-h-72 overflow-y-auto">
                      {notifications.slice(0, 5).map((n) => (
                        <button
                          key={n.id}
                          onClick={() => markNotificationRead(n.id)}
                          className={clsx(
                            'w-full text-left p-3 rounded-2xl transition-colors',
                            n.read ? 'opacity-50' : 'bg-white/5 hover:bg-white/10'
                          )}
                        >
                          <div className="flex items-start gap-2.5">
                            <span
                              className={clsx(
                                'mt-0.5 w-8 h-8 shrink-0 rounded-full flex items-center justify-center',
                                n.type === 'emergency' ? 'bg-red-500/10 text-[#D9534F]' : 'bg-primary-500/10 text-primary-500'
                              )}
                            >
                              {n.type === 'emergency' ? <AlertTriangle size={15} /> : <Heart size={15} />}
                            </span>
                            <div>
                              <p className="text-white text-sm font-semibold">{n.title}</p>
                              <p className="text-white/50 text-xs mt-0.5">{n.message}</p>
                            </div>
                          </div>
                        </button>
                      ))}
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>

            {/* User / Auth */}
            {user ? (
              <div className="relative">
                <button
                  onClick={() => toggle('user')}
                  className="flex items-center gap-2 pl-1 pr-2.5 h-9 rounded-full hover:bg-white/10 transition-colors"
                  aria-expanded={openMenu === 'user'}
                >
                  <span className="on-color w-7 h-7 rounded-full bg-primary-500 flex items-center justify-center text-white text-xs font-bold">
                    {user.name[0]}
                  </span>
                  <span className="text-white text-sm font-semibold hidden sm:block max-w-[8rem] truncate">{user.name}</span>
                  <ChevronDown size={14} className="text-white/50" />
                </button>
                <AnimatePresence>
                  {openMenu === 'user' && (
                    <motion.div
                      {...dropdown}
                      className="absolute right-0 top-12 w-56 bg-[var(--bg-card)] rounded-3xl border border-white/10 p-2 shadow-lift"
                    >
                      <div className="px-3 py-2 border-b border-white/10 mb-1">
                        <p className="text-white text-sm font-bold truncate">{user.name}</p>
                        <p className="text-white/50 text-xs truncate">{user.email}</p>
                      </div>
                      <Link
                        href="/dashboard"
                        onClick={() => setOpenMenu(null)}
                        className="flex items-center gap-2 px-3 py-2 rounded-2xl text-sm text-white/70 hover:text-white hover:bg-white/10"
                      >
                        <UserIcon size={15} /> {t('nav.profile')}
                      </Link>
                      <button
                        onClick={() => { setUser(null); setOpenMenu(null); }}
                        className="w-full flex items-center gap-2 px-3 py-2 rounded-2xl text-sm text-[#D9534F] hover:bg-red-500/10"
                      >
                        <LogOut size={15} /> {t('nav.logout')}
                      </button>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            ) : (
              <Link
                href="/auth"
                className="on-color flex items-center gap-2 px-3 sm:px-4 h-9 rounded-full bg-primary-500 hover:bg-primary-600 text-white text-sm font-bold shadow-glow-primary transition-colors"
              >
                <LogIn size={15} />
                <span className="hidden sm:block">{t('nav.login')}</span>
              </Link>
            )}

            <button
              onClick={() => setMobileOpen(!mobileOpen)}
              className="lg:hidden w-9 h-9 rounded-full flex items-center justify-center text-white hover:bg-white/10"
              aria-label="Menu"
              aria-expanded={mobileOpen}
            >
              {mobileOpen ? <X size={18} /> : <Menu size={18} />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile menu */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: 'auto', opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            className="lg:hidden border-t border-white/10 overflow-hidden"
          >
            <div className="px-4 py-3 grid grid-cols-2 gap-1.5">
              {navItems.map((item, i) => {
                const Icon = item.icon;
                const active = pathname === item.href;
                return (
                  <motion.div
                    key={item.href}
                    initial={{ opacity: 0, y: 6 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: i * 0.03 }}
                  >
                    <Link
                      href={item.href}
                      onClick={() => setMobileOpen(false)}
                      className={clsx(
                        'flex items-center gap-2.5 px-4 py-3 rounded-2xl text-sm font-semibold transition-colors',
                        active ? 'bg-primary-500/10 text-primary-600 dark:text-primary-300' : 'text-white/70 hover:text-white hover:bg-white/10'
                      )}
                    >
                      <Icon size={16} />
                      {t(item.key)}
                    </Link>
                  </motion.div>
                );
              })}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  );
}
