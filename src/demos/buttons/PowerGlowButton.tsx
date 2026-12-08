import { useState } from 'react';
import { motion } from 'framer-motion';

/**
 * 电源辉光按钮
 * 点击开机：电源变绿并亮起辉光，绿环每 1.2s 扩散一圈
 */
export default function PowerGlowButton() {
  const [on, setOn] = useState(false);
  return (
    <div className="flex h-full flex-col items-center justify-center gap-3">
      <button
        type="button"
        onClick={() => setOn((v) => !v)}
        aria-pressed={on}
        className={
          'relative flex h-14 w-14 items-center justify-center rounded-full text-2xl outline-none transition-all duration-300 focus-visible:ring-2 focus-visible:ring-sky-500 ' +
          (on
            ? 'bg-emerald-500 text-white shadow-[0_0_28px_rgba(16,185,129,0.7)]'
            : 'bg-neutral-200 text-neutral-500 shadow-inner')
        }
      >
        {on && (
          <motion.span
            className="absolute inset-0 rounded-full border-2 border-emerald-400"
            initial={{ scale: 1, opacity: 0.6 }}
            animate={{ scale: 1.7, opacity: 0 }}
            transition={{ duration: 1.2, ease: 'easeOut', repeat: Infinity }}
          />
        )}
        <span className="relative z-10">⏻</span>
      </button>
      <p className="text-xs text-neutral-500">
        {on ? '已开机 · 绿光每 1.2s 扩散一圈' : '点击开机，电源变绿并亮起辉光'}
      </p>
    </div>
  );
}
