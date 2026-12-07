'use client';
import dynamic from 'next/dynamic';
import { useRef } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';
import { useFontsReady } from '@/lib/useFontsReady';

const BreakScene = dynamic(() => import('./three/BreakScene'), { ssr: false });

function Step({ progress, range, title, text, first, last }) {
  const [a, b, c, d] = range;
  const input = first ? [0, c, d] : last ? [a, b, 1] : [a, b, c, d];
  const opacity = useTransform(progress, input, first ? [1, 1, 0] : last ? [0, 1, 1] : [0, 1, 1, 0]);
  const y = useTransform(progress, input, first ? [0, 0, -60] : last ? [60, 0, 0] : [60, 0, 0, -60]);
  return (
    <motion.div className="break-step" style={{ opacity, y }}>
      <h3>{title}</h3>
      <p>{text}</p>
    </motion.div>
  );
}

export default function BreakSection() {
  const ref = useRef();
  const fonts = useFontsReady();
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start start', 'end end'] });
  const bar = useTransform(scrollYProgress, [0, 1], ['0%', '100%']);
  return (
    <section id="experience" className="break" ref={ref}>
      <div className="break-sticky">
        <div className="break-canvas">{fonts && <BreakScene progress={scrollYProgress} />}</div>
        <div className="break-copy">
          <span className="eyebrow">Scroll to experience</span>
          <Step progress={scrollYProgress} first range={[0, 0, 0.18, 0.3]} title="Tear it open" text="That crinkle of purple foil. The moment every chocolate lover knows by heart." />
          <Step progress={scrollYProgress} range={[0.3, 0.4, 0.55, 0.65]} title="Feel the snap" text="Perfectly portioned squares, made to be broken and shared." />
          <Step progress={scrollYProgress} last range={[0.65, 0.75, 1, 1]} title="Share the joy" text="One for you, one for them. Kuch meetha ho jaaye?" />
        </div>
        <div className="break-progress"><motion.span style={{ height: bar }} /></div>
      </div>
    </section>
  );
}
