/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { ReactNode } from 'react';
import Navbar from './Navbar';
import { motion, AnimatePresence } from 'motion/react';
import { useLocation } from 'react-router-dom';

interface LayoutProps {
  children: ReactNode;
}

export default function Layout({ children }: LayoutProps) {
  const location = useLocation();
  
  return (
    <div className="min-h-screen flex flex-col">
      <Navbar />
      <main className="flex-grow">
        <AnimatePresence mode="wait">
          <motion.div
            key={location.pathname}
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            transition={{ duration: 0.3 }}
          >
            {children}
          </motion.div>
        </AnimatePresence>
      </main>
      <footer className="h-10 bg-minimal-ink text-minimal-bg flex items-center justify-between px-8 text-[10px] uppercase tracking-[0.1em] opacity-90">
        <div className="flex items-center gap-2">
          <span className="w-2 h-2 bg-green-500 rounded-full inline-block"></span>
          API connected to Google Cloud Run
        </div>
        <div>
          v1.0.4 • © {new Date().getFullYear()} Uncle Joe's Coffee Co.
        </div>
      </footer>
    </div>
  );
}
