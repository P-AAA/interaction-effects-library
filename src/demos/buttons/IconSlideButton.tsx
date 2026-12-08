import { motion } from 'framer-motion';
export default function IconSlideButton() {

  return (
    <div className="flex h-full flex-col items-center justify-center gap-3">
      <motion.button type="button" whileTap={{ scale: 0.97 }} className="group flex items-center gap-2 rounded-2xl bg-teal-600 px-8 py-3.5 text-sm font-semibold text-white shadow-lg shadow-teal-600/25">
        <span>下一步</span>
        <motion.span className="inline-block" whileHover={{ x: 6 }} transition={{ duration: 0.25, ease: 'easeOut' }}>→</motion.span>
      </motion.button>
      <p className="text-xs text-neutral-500">悬停图标在 0.25s 内向右滑 6px</p>
    </div>
  );
}
