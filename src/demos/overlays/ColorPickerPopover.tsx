import { useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';

/**
 * 取色器浮层
 * 点击色块按钮后调色板 180ms 内从 scale(0.95) 弹出；
 * 点选颜色后按钮与预览区同步变色，色值文案实时更新
 */
export default function ColorPickerPopover() {
  const [open, setOpen] = useState(false);
  const [color, setColor] = useState('#171717');
  const colors = ['#171717', '#dc2626', '#ea580c', '#ca8a04', '#16a34a', '#0ea5e9', '#4f46e5', '#9333ea', '#db2777', '#f5f5f5'];

  return (
    <div className="relative h-full w-full overflow-hidden">
      <div className="flex h-full flex-col items-center justify-center gap-3">
        <div className="relative">
          <button
            type="button"
            onClick={() => setOpen((v) => !v)}
            className="flex items-center gap-2 rounded-xl border border-neutral-200 bg-white px-3 py-2 text-sm shadow-sm outline-none focus-visible:ring-2 focus-visible:ring-sky-500"
          >
            <span className="h-5 w-5 rounded-md border border-black/10" style={{ background: color }} />
            <span className="font-mono text-xs text-neutral-600">{color}</span>
            <span className="text-neutral-400">▾</span>
          </button>
          <AnimatePresence>
            {open && (
              <motion.div
                className="absolute left-0 top-full z-10 mt-2 w-48 rounded-2xl border border-neutral-200 bg-white p-3 shadow-xl"
                initial={{ opacity: 0, scale: 0.95, y: -4 }}
                animate={{ opacity: 1, scale: 1, y: 0 }}
                exit={{ opacity: 0, scale: 0.96, y: -4 }}
                transition={{ duration: 0.18, ease: [0.22, 1, 0.36, 1] }}
              >
                <div className="grid grid-cols-5 gap-2">
                  {colors.map((c, i) => (
                    <motion.button
                      key={c}
                      type="button"
                      aria-label={c}
                      initial={{ opacity: 0, scale: 0.6 }}
                      animate={{ opacity: 1, scale: 1 }}
                      transition={{ delay: 0.02 + i * 0.015 }}
                      onClick={() => {
                        setColor(c);
                        setOpen(false);
                      }}
                      className="grid h-8 w-8 place-items-center rounded-lg border border-black/10 text-white"
                      style={{ background: c }}
                    >
                      {color === c && <span className={c === '#f5f5f5' ? 'text-neutral-900' : ''}>✓</span>}
                    </motion.button>
                  ))}
                </div>
                <p className="mt-2 text-center font-mono text-[11px] text-neutral-400">{color}</p>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
        <div className="h-10 w-48 rounded-xl transition-colors duration-200" style={{ background: color }} />
        <p className="text-xs text-neutral-500">点选颜色，预览区同步变色</p>
      </div>
    </div>
  );
}
