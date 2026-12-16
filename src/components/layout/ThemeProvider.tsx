'use client';

import { useEffect, useState } from 'react';
import { useAppStore } from '@/store/appStore';

/** Rehydrates the persisted store after mount and keeps the <html> theme class
 *  and lang attribute in sync. The first paint is handled by the boot script in layout.tsx. */
export function ThemeProvider({ children }: { children: React.ReactNode }) {
  const theme = useAppStore((s) => s.theme);
  const language = useAppStore((s) => s.language);
  const [hydrated, setHydrated] = useState(false);

  useEffect(() => {
    const unsub = useAppStore.persist.onFinishHydration(() => setHydrated(true));
    useAppStore.persist.rehydrate();
    if (useAppStore.persist.hasHydrated()) setHydrated(true);
    return unsub;
  }, []);

  useEffect(() => {
    if (!hydrated) return;
    const root = document.documentElement;
    root.classList.remove('light', 'dark');
    root.classList.add(theme === 'dark' ? 'dark' : 'light');
  }, [theme, hydrated]);

  useEffect(() => {
    if (!hydrated) return;
    document.documentElement.lang = language;
  }, [language, hydrated]);

  return <>{children}</>;
}
