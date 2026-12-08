import { useState } from 'react';
import { motion } from 'framer-motion';

/**
 * 粘液变形提示
 * 灵动岛风格：黑色小胶囊以弹簧形变展开成提示条，再缩回
 * 灵感：Physics Toast 粘液 Toast（cssscript.com）
 */
export default function GooeyToast() {
  const [open, setOpen] = useState(false);

  return (
    <div className="flex h-full flex-col items-center justify-center gap-6">
      <div className="relative flex h-44 w-80 items-start justify-center overflow-hidden rounded-2xl bg-neutral-100 pt-5">
        <motion.div
          className="flex items-center gap-2 overflow-hidden rounded-full bg-neutral-900 text-white shadow-xl"
          animate={
            open
              ? { width: 248, height: 52, borderRadius: 16 }
              : { width: 96, height: 32, borderRadius: 999 }
          }
          transition={{ type: 'spring', stiffness: 300, damping: 22 }}
        >
          <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-emerald-500 text-xs ml-3">✓</span>
          {open && (
            <span className="whitespace-nowrap text-sm">已连接到 Wi-Fi · 信号良好</span>
          )}
        </motion.div>
      </div>
      <p className="text-sm text-neutral-500">{open ? '胶囊展开成提示条' : '胶囊处于收起状态'}</p>
      <button
        type="button"
        onClick={() => setOpen((v) => !v)}
        className="rounded-full bg-neutral-900 px-5 py-2 text-sm font-semibold text-white outline-none focus-visible:ring-2 focus-visible:ring-sky-500"
      >
        {open ? '收起提示' : '展开提示'}
      </button>
    </div>
  );
}
