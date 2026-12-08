import { motion } from 'framer-motion';

/**
 * 卡片阴影加深
 * 悬停时阴影在 0.25s 内由 0 6px 16px/8% 加深到 0 20px 40px/20%，
 * 同时卡片上浮 4px，移出后平滑恢复
 */
export default function CardShadowDeep() {
  return (
    <div className="flex h-full items-center justify-center">
      <motion.div
        whileHover={{ y: -4, boxShadow: '0 20px 40px rgba(0,0,0,0.20)' }}
        transition={{ duration: 0.25, ease: 'easeOut' }}
        className="w-64 cursor-pointer rounded-2xl border border-neutral-200 bg-white p-5 shadow-[0_6px_16px_rgba(0,0,0,0.08)]"
      >
        <p className="text-2xl text-violet-500">▣</p>
        <p className="mt-2 font-semibold">卡片阴影加深</p>
        <p className="mt-1 text-xs leading-5 text-neutral-500">悬停时阴影从 6px/8% 加深到 20px/20%，卡片上浮 4px；移出后 0.25s 恢复。</p>
        <p className="mt-3 text-xs text-neutral-400">默认 shadow: 0 6px 16px · 悬停: 0 20px 40px</p>
      </motion.div>
    </div>
  );
}
