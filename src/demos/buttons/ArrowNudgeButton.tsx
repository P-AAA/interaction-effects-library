import { motion } from 'framer-motion';
export default function ArrowNudgeButton() {

  return (
    <div className="flex h-full flex-col items-center justify-center gap-3">
      <motion.button type="button" whileTap={{ scale: 0.97 }} className="group flex items-center gap-2 rounded-2xl bg-neutral-900 px-8 py-3.5 text-sm font-semibold text-white">
        <span>继续</span>
        <motion.span className="inline-block" whileHover={{ x: 5 }} transition={{ duration: 0.25, ease: 'easeOut' }}>→</motion.span>
      </motion.button>
      <p className="text-xs text-neutral-500">悬停箭头 0.25s 右移 5px，引导前进</p>
    </div>
  );
}
