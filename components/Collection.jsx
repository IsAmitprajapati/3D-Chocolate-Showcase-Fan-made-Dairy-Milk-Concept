'use client';
import { motion, useMotionValue, useSpring, useTransform } from 'framer-motion';
import { VARIANTS } from '@/lib/variants';
import { frontDataURL } from '@/lib/textures';
import { useFontsReady } from '@/lib/useFontsReady';

function Card({ v, i, onPick }) {
  const mx = useMotionValue(0.5);
  const my = useMotionValue(0.5);
  const rx = useSpring(useTransform(my, [0, 1], [14, -14]), { stiffness: 200, damping: 18 });
  const ry = useSpring(useTransform(mx, [0, 1], [-14, 14]), { stiffness: 200, damping: 18 });
  const shine = useTransform([mx, my], ([x, y]) => `radial-gradient(circle at ${x * 100}% ${y * 100}%, rgba(255,255,255,0.35), transparent 55%)`);
  const move = (e) => {
    const r = e.currentTarget.getBoundingClientRect();
    mx.set((e.clientX - r.left) / r.width);
    my.set((e.clientY - r.top) / r.height);
  };
  const leave = () => {
    mx.set(0.5);
    my.set(0.5);
  };
  return (
    <motion.article
      className="card"
      style={{ rotateX: rx, rotateY: ry, '--accent': v.accent, '--bg0': v.bg[0], '--bg1': v.bg[1] }}
      onPointerMove={move}
      onPointerLeave={leave}
      initial={{ opacity: 0, y: 80, rotateX: 25 }}
      whileInView={{ opacity: 1, y: 0, rotateX: 0 }}
      viewport={{ once: true, margin: '-60px' }}
      transition={{ duration: 0.8, delay: (i % 3) * 0.12, ease: [0.22, 1, 0.36, 1] }}
    >
      <div className="card-stage">
        <img className="card-img" src={frontDataURL(v)} alt={v.name} />
        <div className="card-shadow" />
      </div>
      <motion.div className="card-shine" style={{ background: shine }} />
      <div className="card-body">
        <h4>{v.name}</h4>
        <p>{v.tagline}</p>
        <button className="card-btn" onClick={() => onPick(i)}>View in 3D →</button>
      </div>
    </motion.article>
  );
}

export default function Collection({ onPick }) {
  const fonts = useFontsReady();
  return (
    <section id="collection" className="collection">
      <div className="container">
        <motion.div className="section-head" initial={{ opacity: 0, y: 40 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.8 }}>
          <span className="eyebrow">The Collection</span>
          <h2>Nine ways to say <span className="script gold-text">sweet</span></h2>
        </motion.div>
        <div className="cards">{fonts && VARIANTS.map((v, i) => <Card key={v.id} v={v} i={i} onPick={onPick} />)}</div>
      </div>
    </section>
  );
}
