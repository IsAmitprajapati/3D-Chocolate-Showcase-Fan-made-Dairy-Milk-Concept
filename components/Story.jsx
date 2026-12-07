'use client';
import { useEffect, useRef, useState } from 'react';
import { animate, motion, useInView } from 'framer-motion';

function Count({ to, suffix = '', decimals = 0 }) {
  const ref = useRef();
  const inView = useInView(ref, { once: true });
  const [val, setVal] = useState(0);
  useEffect(() => {
    if (!inView) return;
    const c = animate(0, to, { duration: 2, ease: 'easeOut', onUpdate: setVal });
    return () => c.stop();
  }, [inView, to]);
  return <span ref={ref}>{val.toFixed(decimals)}{suffix}</span>;
}

const STATS = [
  { to: 1905, label: 'Year the first bar was made' },
  { to: 1.5, decimals: 1, label: 'Glasses of milk in every 200g' },
  { to: 9, label: 'Variants to fall in love with' },
  { to: 100, suffix: '%', label: 'Joy in every square' },
];

export default function Story() {
  return (
    <section id="story" className="story">
      <div className="container">
        <div className="story-grid">
          <motion.div initial={{ opacity: 0, x: -60 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }} transition={{ duration: 0.9 }}>
            <span className="eyebrow">Our Story</span>
            <h2>A glass and a half <span className="script gold-text">of happiness</span></h2>
            <p>
              For more than a century, Dairy Milk has turned ordinary moments into celebrations. From the first creamy bar to silky, bubbly and
              crunchy creations, every variant carries the same promise: real milk, real chocolate and a whole lot of joy.
            </p>
          </motion.div>
          <motion.div className="milk-pour" initial={{ opacity: 0, scale: 0.8 }} whileInView={{ opacity: 1, scale: 1 }} viewport={{ once: true }} transition={{ duration: 1 }}>
            <div className="glass g1"><span /></div>
            <div className="glass g2"><span /></div>
            <div className="pour" />
          </motion.div>
        </div>
        <div className="stats">
          {STATS.map((s, i) => (
            <motion.div key={s.label} className="stat" initial={{ opacity: 0, y: 40 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: i * 0.12, duration: 0.7 }}>
              <strong className="gold-text"><Count {...s} /></strong>
              <span>{s.label}</span>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
