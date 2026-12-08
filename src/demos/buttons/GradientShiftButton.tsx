import { motion } from 'framer-motion';
export default function GradientShiftButton() {

  return (
    <div className="flex h-full flex-col items-center justify-center gap-3">
      <motion.button type="button" whileTap={{ scale: 0.97 }} className="relative overflow-hidden rounded-2xl bg-indigo-600 px-8 py-3.5 text-sm font-semibold text-white shadow-lg">
        <motion.span className="absolute inset-0 block" style={{ backgroundImage: 'linear-gradient(90deg,#6366f1,#ec4899,#f59e0b,#6366f1)', backgroundSize: '200% 100%' }} animate={{ x: ['-50%', '0%'] }} transition={{ duration: 2.2, repeat: Infinity, ease: 'linear' }} />
        <span className="relative z-10">开始体验</span>
      </motion.button>
      <p className="text-xs text-neutral-500">渐变带每 2.2s 从左向右流动一圈</p>
    </div>
  );
}
