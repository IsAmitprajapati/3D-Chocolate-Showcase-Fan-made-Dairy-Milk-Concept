'use client';
import dynamic from 'next/dynamic';
import { useRef } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { VARIANTS } from '@/lib/variants';
import { frontDataURL } from '@/lib/textures';
import { useFontsReady } from '@/lib/useFontsReady';

const ShowcaseScene = dynamic(() => import('./three/ShowcaseScene'), { ssr: false });

export default function Showcase({ active, setActive }) {
  const fonts = useFontsReady();
  const v = VARIANTS[active];
  const drag = useRef(0);
  const last = useRef(null);
  const startX = useRef(0);

  const go = (d) => setActive((active + d + VARIANTS.length) % VARIANTS.length);

  const onDown = (e) => {
    last.current = e.clientX;
    startX.current = e.clientX;
  };
  const onMove = (e) => {
    if (last.current === null) return;
    drag.current += (e.clientX - last.current) * 0.01;
    last.current = e.clientX;
  };
  const onUp = () => {
    last.current = null;
  };

  return (
    <motion.section
      id="variants"
      className="showcase"
      animate={{ background: `radial-gradient(120% 90% at 70% 40%, ${v.bg[0]} 0%, ${v.bg[1]} 70%)` }}
      transition={{ duration: 0.9 }}
    >
      <div className="container">
        <motion.div className="section-head" initial={{ opacity: 0, y: 40 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.8 }}>
          <span className="eyebrow">The Family</span>
          <h2>Pick your <span className="script gold-text">favourite</span></h2>
        </motion.div>

        <div className="showcase-grid">
          <div className="showcase-info">
            <AnimatePresence mode="wait">
              <motion.div
                key={v.id}
                initial={{ opacity: 0, y: 30, filter: 'blur(8px)' }}
                animate={{ opacity: 1, y: 0, filter: 'blur(0px)' }}
                exit={{ opacity: 0, y: -30, filter: 'blur(8px)' }}
                transition={{ duration: 0.5 }}
              >
                <span className="counter">{String(active + 1).padStart(2, '0')} / {String(VARIANTS.length).padStart(2, '0')}</span>
                <h3 className="variant-name">{v.name}</h3>
                <p className="variant-tag" style={{ color: v.accent }}>{v.tagline}</p>
                <p className="variant-desc">{v.desc}</p>
                <div className="chips">
                  {v.notes.map((n) => (
                    <span key={n} className="chip" style={{ borderColor: v.accent }}>{n}</span>
                  ))}
                </div>
                <dl className="specs">
                  <div><dt>Pack</dt><dd>{v.weight}</dd></div>
                  <div><dt>Best with</dt><dd>{v.pair}</dd></div>
                </dl>
              </motion.div>
            </AnimatePresence>
            <div className="arrows">
              <button onClick={() => go(-1)} aria-label="Previous">←</button>
              <button onClick={() => go(1)} aria-label="Next">→</button>
            </div>
          </div>

          <div className="showcase-canvas" onPointerDown={onDown} onPointerMove={onMove} onPointerUp={onUp} onPointerLeave={onUp}>
            <motion.div className="halo" animate={{ background: `radial-gradient(circle, ${v.accent}55 0%, transparent 65%)` }} />
            {fonts && <ShowcaseScene index={active} drag={drag} />}
            <span className="drag-hint">⟷ drag to rotate</span>
          </div>
        </div>

        <div className="thumbs">
          {fonts &&
            VARIANTS.map((x, i) => (
              <motion.button
                key={x.id}
                className={`thumb ${i === active ? 'active' : ''}`}
                onClick={() => setActive(i)}
                whileHover={{ y: -8, rotate: -3 }}
                whileTap={{ scale: 0.92 }}
                style={{ '--accent': x.accent }}
              >
                <img src={frontDataURL(x)} alt={x.name} />
                <span>{x.name}</span>
              </motion.button>
            ))}
        </div>
      </div>
    </motion.section>
  );
}
