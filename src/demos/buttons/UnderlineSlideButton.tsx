import { motion } from 'framer-motion';
export default function UnderlineSlideButton() {

  return (
    <div className="flex h-full flex-col items-center justify-center gap-3">
      <motion.button type="button" whileTap={{ scale: 0.97 }} className="relative rounded-xl bg-white px-8 pb-3.5 pt-3.5 text-sm font-semibold text-neutral-800 shadow-sm">
        <span>阅读文章</span>
        <motion.span className="absolute bottom-2 left-6 right-6 block h-0.5 origin-left bg-sky-600" initial={{ scaleX: 0 }} whileHover={{ scaleX: 1 }} transition={{ duration: 0.3, ease: 'easeOut' }} />
      </motion.button>
      <p className="text-xs text-neutral-500">悬停 0.3s 底部下划线从左向右长满</p>
    </div>
  );
}
