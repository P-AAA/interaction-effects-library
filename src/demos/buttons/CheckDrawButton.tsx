import { useState } from 'react';
import { motion } from 'framer-motion';

/**
 * 勾选描边按钮
 * 点击后 SVG 勾选以 stroke-dashoffset 在 0.45s 内描画出来，再点击复位
 */
export default function CheckDrawButton() {
  const [checked, setChecked] = useState(false);
  return (
    <div className="flex h-full flex-col items-center justify-center gap-3">
      <motion.button
        type="button"
        onClick={() => setChecked((c) => !c)}
        whileTap={{ scale: 0.95 }}
        aria-pressed={checked}
        className={`flex items-center gap-2.5 rounded-2xl px-6 py-3 text-sm font-semibold shadow-lg outline-none transition-colors duration-300 focus-visible:ring-2 focus-visible:ring-sky-500 ${
          checked ? 'bg-emerald-500 text-white shadow-emerald-500/25' : 'bg-white text-neutral-800 shadow-neutral-900/10 ring-1 ring-neutral-200'
        }`}
      >
        <svg width="20" height="20" viewBox="0 0 24 24" fill="none" aria-hidden>
          <path
            d="M4 12.5 L9.5 18 L20 6.5"
            stroke="currentColor"
            strokeWidth="3"
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeDasharray="24"
            strokeDashoffset={checked ? 0 : 24}
            opacity={checked ? 1 : 0}
            style={{ transition: 'stroke-dashoffset 0.45s ease-in-out, opacity 0.2s ease' }}
          />
        </svg>
        {checked ? '已完成' : '标记完成'}
      </motion.button>
      <p className="text-xs text-neutral-500">勾选描边 0.45s 画出 · 背景同步变绿</p>
    </div>
  );
}
