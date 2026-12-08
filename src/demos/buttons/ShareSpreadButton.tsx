import { useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
export default function ShareSpreadButton() {
  const [open, setOpen] = useState(false);
  const items = ['✉ 邮件', '◐ 微信', '↗ 链接'];
  return (
    <div className="flex h-full flex-col items-center justify-center gap-3">
      <div className="flex h-24 flex-col items-center justify-end">
        <AnimatePresence>
          {open && (
            <motion.div className="mb-3 flex gap-2" initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: 12 }} transition={{ duration: 0.25 }}>
              {items.map((t, i) => (
                <motion.button key={t} type="button" initial={{ scale: 0, y: 16 }} animate={{ scale: 1, y: 0 }} exit={{ scale: 0, y: 16 }} transition={{ delay: i * 0.06, type: 'spring', stiffness: 400, damping: 18 }} className="rounded-full border border-neutral-200 bg-white px-3 py-1.5 text-xs font-medium text-neutral-700 shadow-sm">{t}</motion.button>
              ))}
            </motion.div>
          )}
        </AnimatePresence>
        <motion.button type="button" onClick={() => setOpen(!open)} whileTap={{ scale: 0.94 }} animate={{ rotate: open ? 45 : 0 }} className="flex h-12 items-center gap-2 rounded-full bg-neutral-900 px-6 text-sm font-semibold text-white shadow-lg">
          <span className="text-base">↗</span> 分享
        </motion.button>
      </div>
      <p className="text-xs text-neutral-500">点击分享，3 个渠道按钮 0.06s 依次弹出</p>
    </div>
  );
}
