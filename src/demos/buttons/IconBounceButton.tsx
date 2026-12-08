import { motion } from 'framer-motion';

/**
 * 图标弹跳按钮
 * 悬停时箭头用弹簧上跳 7px（stiffness 400 / damping 8），带回弹过冲
 */
export default function IconBounceButton() {
  return (
    <div className="flex h-full flex-col items-center justify-center gap-3">
      <motion.button
        type="button"
        whileTap={{ scale: 0.95 }}
        className="flex h-12 items-center gap-2 rounded-2xl bg-teal-600 px-8 text-sm font-semibold text-white shadow-lg shadow-teal-600/25 outline-none focus-visible:ring-2 focus-visible:ring-sky-500"
      >
        返回顶部
        <motion.span
          className="inline-block"
          whileHover={{ y: -7 }}
          transition={{ type: 'spring', stiffness: 400, damping: 8 }}
        >
          ↑
        </motion.span>
      </motion.button>
      <p className="text-xs text-neutral-500">悬停箭头弹簧上跳 7px（stiffness 400 / damping 8），带回弹过冲</p>
    </div>
  );
}
