export default function Drip({ color = '#3b1a0c', flip = false, className = '' }) {
  return (
    <svg className={`drip ${className}`} style={{ transform: flip ? 'scaleY(-1)' : undefined }} viewBox="0 0 1440 100" preserveAspectRatio="none" aria-hidden>
      <path
        fill={color}
        d="M0,0 H1440 V30 C1400,30 1395,85 1360,85 C1325,85 1325,40 1270,40 C1215,40 1220,70 1170,70 C1120,70 1125,25 1060,25 C995,25 1005,95 940,95 C875,95 890,35 820,35 C750,35 765,75 700,75 C635,75 640,20 570,20 C500,20 515,88 450,88 C385,88 395,38 330,38 C265,38 280,68 215,68 C150,68 160,28 95,28 C40,28 45,60 0,60 Z"
      />
    </svg>
  );
}
