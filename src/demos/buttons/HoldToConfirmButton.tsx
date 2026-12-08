import { useEffect, useRef, useState } from 'react';
import { motion } from 'framer-motion';

/**
 * 长按确认按钮
 * 按住 1.2s，环形进度从 0 填满到 100% 后触发确认；中途松开进度回落
 */
const HOLD_MS = 1200;

export default function HoldToConfirmButton() {
  const [progress, setProgress] = useState(0);
  const [done, setDone] = useState(false);
  const raf = useRef<number>(0);
  const startRef = useRef(0);

  const stop = () => {
    cancelAnimationFrame(raf.current);
    if (!done) setProgress(0);
  };

  const tick = (now: number) => {
    const p = Math.min(1, (now - startRef.current) / HOLD_MS);
    setProgress(p);
    if (p >= 1) {
      setDone(true);
      return;
    }
    raf.current = requestAnimationFrame(tick);
  };

  const begin = () => {
    if (done) return;
    startRef.current = performance.now();
    raf.current = requestAnimationFrame(tick);
  };

  useEffect(() => () => cancelAnimationFrame(raf.current), []);

  const R = 15.5;
  const C = 2 * Math.PI * R;

  return (
    <div className="flex h-full flex-col items-center justify-center gap-3">
      <motion.button
        type="button"
        onPointerDown={begin}
        onPointerUp={stop}
        onPointerLeave={stop}
        onClick={() => done && setDone(false)}
        whileTap={{ scale: 0.96 }}
        className={`flex items-center gap-2.5 rounded-2xl px-6 py-3 text-sm font-semibold text-white shadow-lg outline-none transition-colors duration-300 focus-visible:ring-2 focus-visible:ring-sky-500 ${
          done ? 'bg-emerald-500 shadow-emerald-500/25' : 'bg-red-500 shadow-red-500/25'
        }`}
      >
        <svg width="36" height="36" viewBox="0 0 36 36" aria-hidden>
          <circle cx="18" cy="18" r={R} fill="none" stroke="rgba(255,255,255,.35)" strokeWidth="3" />
          <circle
            cx="18" cy="18" r={R} fill="none" stroke="#fff" strokeWidth="3"
            strokeLinecap="round" strokeDasharray={C}
            strokeDashoffset={C * (1 - progress)}
            transform="rotate(-90 18 18)"
          />
          <text x="18" y="22" textAnchor="middle" fontSize="11" fontWeight="700" fill="#fff">
            {done ? '✓' : Math.round(progress * 100) + '%'}
          </text>
        </svg>
        {done ? '已确认 · 点我重置' : '长按 1.2s 确认删除'}
      </motion.button>
      <p className="text-xs text-neutral-500">按住进度环填满即触发 · 松开回落到 0</p>
    </div>
  );
}
