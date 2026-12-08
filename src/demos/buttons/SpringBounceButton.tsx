import { motion } from 'framer-motion';
export default function SpringBounceButton() {

  return (
    <div className="flex h-full flex-col items-center justify-center gap-3">
      <motion.button type="button" whileTap={{ scale: 0.82 }} transition={{ type: 'spring', stiffness: 500, damping: 9 }} className="rounded-2xl bg-cyan-600 px-8 py-3.5 text-sm font-semibold text-white shadow-lg shadow-cyan-600/25">
        按我回弹
      </motion.button>
      <p className="text-xs text-neutral-500">按压压到 0.82，松开用弹簧 stiffness 500 回弹</p>
    </div>
  );
}
