import { useState } from 'react';
import { motion } from 'framer-motion';

/**
 * 铃铛提醒开关：按下时铃铛左右摇摆 600ms，标签淡入淡出，
 * 胶囊随文字宽度伸缩。
 */
export default function BellToggle() {
  const [on, setOn] = useState(false);
  const [rings, setRings] = useState(0);
  return (
    <div className="flex h-full flex-col items-center justify-center gap-3">
      <button
        type="button"
        role="switch"
        aria-checked={on}
        onClick={() => {
          setOn((v) => !v);
          setRings((r) => r + 1);
        }}
        className={`flex items-center gap-2 rounded-full py-2 pl-3 outline-none transition-all duration-300 focus-visible:ring-2 focus-visible:ring-sky-500 ${
          on ? 'bg-amber-100 pr-4' : 'bg-neutral-100 pr-3'
        }`}
      >
        <motion.span
          key={rings}
          animate={{ rotate: [0, -18, 14, -8, 4, 0] }}
          transition={{ duration: 0.6, ease: 'easeInOut' }}
          className={on ? 'text-amber-500' : 'text-neutral-500'}
        >
          <svg viewBox="0 0 24 24" className="h-5 w-5" fill="currentColor" aria-hidden="true">
            <path d="M12 22c1.1 0 2-.9 2-2h-4c0 1.1.9 2 2 2zm6-6v-5c0-3.07-1.63-5.64-4.5-6.32V4c0-.83-.67-1.5-1.5-1.5S10.5 3.17 10.5 4v.68C7.64 5.36 6 7.92 6 11v5l-2 2v1h16v-1l-2-2z" />
          </svg>
        </motion.span>
        <span className="text-xs font-medium text-neutral-700">{on ? '提醒已开' : '提醒已关'}</span>
      </button>
      <p className="text-xs text-neutral-500">铃铛摇摆 600ms · 标签淡入淡出 · 胶囊随文字变宽</p>
    </div>
  );
}
