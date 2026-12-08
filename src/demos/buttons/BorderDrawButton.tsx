import { useState } from 'react';
import { motion } from 'framer-motion';

export default function BorderDrawButton() {
  const [hov, setHov] = useState(false);
  return (
    <div className="flex h-full flex-col items-center justify-center gap-3">
      <motion.button type="button" onMouseEnter={() => setHov(true)} onMouseLeave={() => setHov(false)} whileTap={{ scale: 0.97 }} className="relative h-12 w-48 rounded-2xl bg-white text-sm font-semibold text-neutral-800">
        <svg className="absolute inset-0 h-full w-full" viewBox="0 0 200 48" preserveAspectRatio="none">
          <rect x="2" y="2" width="196" height="44" rx="14" fill="none" stroke="#0284c7" strokeWidth="2.5" style={{ strokeDasharray: 480, strokeDashoffset: hov ? 0 : 480, transition: 'stroke-dashoffset 0.6s ease-in-out' }} />
        </svg>
        <span className="relative z-10">悬停描边</span>
      </motion.button>
      <p className="text-xs text-neutral-500">悬停 0.6s 蓝色描边沿矩形描画一圈</p>
    </div>
  );
}
