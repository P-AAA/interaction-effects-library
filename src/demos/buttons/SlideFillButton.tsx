import { motion } from 'framer-motion';
export default function SlideFillButton() {

  return (
    <div className="flex h-full flex-col items-center justify-center gap-3">
      <motion.button type="button" whileTap={{ scale: 0.97 }} className="group relative overflow-hidden rounded-2xl border-2 border-emerald-600 bg-white px-8 py-3.5 text-sm font-semibold text-emerald-700">
        <motion.span className="absolute inset-0 block bg-emerald-500" initial={{ x: '-101%' }} whileHover={{ x: '0%' }} transition={{ duration: 0.35, ease: 'easeOut' }} />
        <span className="relative z-10 transition-colors duration-300 group-hover:text-white">了解更多</span>
      </motion.button>
      <p className="text-xs text-neutral-500">悬停 0.35s 填充色从左滑满整个按钮</p>
    </div>
  );
}
