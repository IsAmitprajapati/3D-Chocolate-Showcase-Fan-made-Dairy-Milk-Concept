'use client';
import { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';

const LINKS = [
  ['Home', '#home'],
  ['Variants', '#variants'],
  ['Experience', '#experience'],
  ['Collection', '#collection'],
  ['Story', '#story'],
];

export default function Navbar() {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  useEffect(() => {
    const f = () => setScrolled(window.scrollY > 40);
    f();
    window.addEventListener('scroll', f, { passive: true });
    return () => window.removeEventListener('scroll', f);
  }, []);
  return (
    <>
    <header className={`nav ${scrolled && !open ? 'nav-solid' : ''}`}>
      <a href="#home" className="nav-logo">
        <span className="script gold-text">Cadbury</span>
        <small>Dairy Milk</small>
      </a>
      <nav className="nav-links">
        {LINKS.map(([l, h]) => (
          <a key={h} href={h}>{l}</a>
        ))}
      </nav>
      <a href="#collection" className="btn btn-gold nav-cta">Explore</a>
      <button className={`burger ${open ? 'is-open' : ''}`} aria-label="Menu" onClick={() => setOpen(!open)}>
        <span /><span /><span />
      </button>
    </header>
      <AnimatePresence>
        {open && (
          <motion.nav
            className="mobile-menu"
            initial={{ clipPath: 'circle(0% at 100% 0%)' }}
            animate={{ clipPath: 'circle(150% at 100% 0%)' }}
            exit={{ clipPath: 'circle(0% at 100% 0%)' }}
            transition={{ duration: 0.6, ease: [0.76, 0, 0.24, 1] }}
          >
            {LINKS.map(([l, h], i) => (
              <motion.a
                key={h}
                href={h}
                onClick={() => setOpen(false)}
                initial={{ opacity: 0, x: 40 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: 0.2 + i * 0.07 }}
              >
                {l}
              </motion.a>
            ))}
          </motion.nav>
        )}
      </AnimatePresence>
    </>
  );
}
