'use client';
import dynamic from 'next/dynamic';
import { motion } from 'framer-motion';
import { useFontsReady } from '@/lib/useFontsReady';

const HeroScene = dynamic(() => import('./three/HeroScene'), { ssr: false });

const word = {
  hidden: { y: '110%' },
  show: (i) => ({ y: 0, transition: { delay: 1.6 + i * 0.12, duration: 0.9, ease: [0.22, 1, 0.36, 1] } }),
};

export default function Hero() {
  const fonts = useFontsReady();
  return (
    <section id="home" className="hero">
      <div className="hero-glow" />
      <div className="container hero-grid">
        <div className="hero-copy">
          <motion.span className="eyebrow" initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 1.5 }}>
            Since 1905 · A glass and a half of joy
          </motion.span>
          <h1 className="hero-title">
            {['Every', 'bite,', 'pure'].map((w, i) => (
              <span className="line-mask" key={w}>
                <motion.span custom={i} variants={word} initial="hidden" animate="show">{w}&nbsp;</motion.span>
              </span>
            ))}
            <span className="line-mask">
              <motion.span custom={3} variants={word} initial="hidden" animate="show" className="script gold-text hero-script">
                Dairy Milk
              </motion.span>
            </span>
          </h1>
          <motion.p className="hero-sub" initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 2.1, duration: 0.8 }}>
            Creamy, dreamy, and made to be shared. Discover nine irresistible Dairy Milk variants in an interactive 3D world.
          </motion.p>
          <motion.div className="hero-actions" initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 2.3, duration: 0.8 }}>
            <a href="#variants" className="btn btn-gold">Explore Variants</a>
            <a href="#experience" className="btn btn-ghost">Break a Bar ↓</a>
          </motion.div>
        </div>
        <div className="hero-canvas">{fonts && <HeroScene />}</div>
      </div>
      <a href="#variants" className="scroll-cue" aria-label="Scroll">
        <span />
      </a>
    </section>
  );
}
