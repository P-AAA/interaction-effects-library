import { useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';

const RINGS = [0, 1, 2];

/**
 * 成功涟漪
 * 点击确认，三圈涟漪从中心扩散，勾选随之弹出
 */
export default function SuccessRipple() {
  const [burst, setBurst] = useState(0);

  return (
    <div className="flex h-full flex-col items-center justify-center gap-6">
      <div className="relative grid h-28 w-28 place-items-center">
        <AnimatePresence>
          {burst > 0 &&
            RINGS.map((i) => (
              <motion.span
                key={burst + '-' + i}
                className="absolute h-16 w-16 rounded-full border-2 border-emerald-500"
                initial={{ scale: 0.5, opacity: 0.9 }}
                animate={{ scale: 2, opacity: 0 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.9, delay: i * 0.15, ease: 'easeOut' }}
              />
            ))}
        </AnimatePresence>
        <motion.span
          key={'check-' + burst}
          className="relative grid h-16 w-16 place-items-center rounded-full bg-emerald-500 text-2xl text-white shadow-lg"
          initial={burst > 0 ? { scale: 0.6 } : { scale: 1 }}
          animate={{ scale: 1 }}
          transition={{ type: 'spring', stiffness: 350, damping: 16 }}
        >
          ✓
        </motion.span>
      </div>
      <button
        type="button"
        onClick={() => setBurst((b) => b + 1)}
        className="rounded-full bg-neutral-900 px-5 py-2 text-sm font-semibold text-white outline-none focus-visible:ring-2 focus-visible:ring-emerald-500"
      >
        确认完成
      </button>
    </div>
  );
}
