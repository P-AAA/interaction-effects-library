import { useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
export default function ExpandFabButton() {
  const [open, setOpen] = useState(false);
  const acts = ['✎ 写', '⌘ 命令', '↑ 分享'];
  return (
    <div className="flex h-full flex-col items-center justify-center gap-3">
      <div className="relative flex h-40 w-40 items-end justify-center">
        <AnimatePresence>
          {open && acts.map((t, i) => (
            <motion.button key={t} type="button" initial={{ scale: 0, y: 0, opacity: 0 }} animate={{ scale: 1, y: -(56 + i * 44), opacity: 1 }} exit={{ scale: 0, y: 0, opacity: 0 }} transition={{ delay: i * 0.07, type: 'spring', stiffness: 380, damping: 18 }} className="absolute bottom-16 rounded-full border border-neutral-200 bg-white px-4 py-2 text-xs font-medium text-neutral-700 shadow-md">{t}</motion.button>
          ))}
        </AnimatePresence>
        <motion.button type="button" onClick={() => setOpen(!open)} whileTap={{ scale: 0.9 }} animate={{ rotate: open ? 45 : 0, backgroundColor: open ? '#ef4444' : '#2563eb' }} className="absolute bottom-0 flex h-14 w-14 items-center justify-center rounded-full text-2xl text-white shadow-xl">
          +
        </motion.button>
      </div>
      <p className="text-xs text-neutral-500">点击加号旋转 45° 变红，3 个小按钮依次向上弹出</p>
    </div>
  );
}
