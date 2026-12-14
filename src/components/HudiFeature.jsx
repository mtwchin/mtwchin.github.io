import { useRef } from 'react';
import { motion, useReducedMotion, useScroll, useTransform } from 'framer-motion';

// All poses have the same control points so scrolling can interpolate the ribbon.
function ribbon(spread, waist) {
  return Array.from({ length: 48 }, (_, index) => {
    const strand = index / 47;
    const offset = (strand - 0.5) * spread;
    const arch = Math.sin(strand * Math.PI) * 62;
    return `M -30 ${144 + offset}
      C 80 ${144 + offset}, 130 ${40 - offset - arch}, 226 ${112 - offset * waist}
      S 374 ${238 + arch + offset}, 448 ${164 + offset * waist}
      S 557 ${72 - offset * waist}, 650 ${95 - offset * waist}`;
  }).join(' ');
}

const poses = [ribbon(172, 0.78), ribbon(124, 0.34), ribbon(76, 0.08)];

export default function HudiFeature() {
  const section = useRef(null);
  const reduced = useReducedMotion();
  const { scrollYProgress } = useScroll({ target: section, offset: ['start end', 'end start'] });
  const curves = useTransform(scrollYProgress, [0, 0.55, 1], poses);

  return <article ref={section} className="hudi-feature">
    <div className="hudi-copy">
      <span className="eyebrow">Open source · December 2026</span>
      <h3>Apache Hudi</h3>
      <p>I reworked Hudi’s Flink-to-Parquet writer to reuse one buffer per vector column.</p>
      <a className="text-link" href="https://github.com/apache/hudi/pull/21186" target="_blank" rel="noreferrer">
        Read the merged PR <span aria-hidden="true">↗</span>
      </a>
    </div>
    <div className="hudi-figure">
      <svg viewBox="0 0 600 295" preserveAspectRatio="xMidYMid slice" aria-hidden="true">
        <motion.path d={reduced ? poses[1] : curves} fill="none" stroke="currentColor" strokeWidth="0.85" />
      </svg>
      <p className="hudi-metric"><strong>6 KiB</strong><span>less allocation per 1,536‑float embedding</span></p>
    </div>
  </article>;
}
