'use client';
import { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { useFontsReady } from '@/lib/useFontsReady';

export default function Loader() {
  const fonts = useFontsReady();
  const [show, setShow] = useState(true);
  useEffect(() => {
    if (!fonts) return;
    const t = setTimeout(() => setShow(false), 1400);
    return () => clearTimeout(t);
  }, [fonts]);
  useEffect(() => {
    document.body.style.overflow = show ? 'hidden' : '';
  }, [show]);
  return (
    <AnimatePresence>
      {show && (
        <motion.div className="loader" exit={{ y: '-100%' }} transition={{ duration: 0.9, ease: [0.76, 0, 0.24, 1] }}>
          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6 }} className="loader-inner">
            <span className="script gold-text loader-logo">Cadbury</span>
            <span className="loader-title">Dairy Milk</span>
            <div className="loader-bar"><motion.span initial={{ width: 0 }} animate={{ width: '100%' }} transition={{ duration: 1.6, ease: 'easeInOut' }} /></div>
          </motion.div>
          <svg className="loader-drip" viewBox="0 0 1440 120" preserveAspectRatio="none">
            <path d="M0,0 H1440 V40 C1380,40 1370,110 1320,110 C1270,110 1270,50 1200,50 C1130,50 1140,90 1080,90 C1020,90 1010,40 940,40 C870,40 880,120 800,120 C720,120 740,45 660,45 C580,45 600,95 520,95 C440,95 450,35 380,35 C310,35 320,100 250,100 C180,100 190,45 120,45 C60,45 60,80 0,80 Z" />
          </svg>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
