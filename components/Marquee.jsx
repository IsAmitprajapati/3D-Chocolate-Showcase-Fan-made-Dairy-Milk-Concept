import { VARIANTS } from '@/lib/variants';

export default function Marquee() {
  const items = [...VARIANTS, ...VARIANTS];
  return (
    <div className="marquee" aria-hidden>
      <div className="marquee-track">
        {items.map((v, i) => (
          <span key={i}>
            {v.name} <em style={{ color: v.accent }}>✦</em>
          </span>
        ))}
      </div>
    </div>
  );
}
