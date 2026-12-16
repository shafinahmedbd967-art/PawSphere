'use client';

import { motion } from 'framer-motion';
import Navbar from './Navbar';

export default function PageLayout({ children }: { children: React.ReactNode }) {
  return (
    <div className="min-h-screen gradient-bg text-white">
      <Navbar />
      {/* Soft fade + rise every time a page opens */}
      <motion.main
        className="pt-16"
        initial={{ opacity: 0, y: 14 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
      >
        {children}
      </motion.main>
    </div>
  );
}
