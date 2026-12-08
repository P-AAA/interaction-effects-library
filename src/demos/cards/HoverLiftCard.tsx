import { motion } from 'framer-motion';

/**
 * 悬停浮起卡片
 * 悬停时整卡上浮 10px、放大 1.02，阴影由 8px/8% 加深到 24px/18%，
 * 移出后 spring(stiffness:300, damping:20) 回落
 */
export default function HoverLiftCard() {
  return (
    <div className="flex h-full items-center justify-center">
      <motion.div
        whileHover={{ y: -10, scale: 1.02, boxShadow: '0 24px 40px rgba(0,0,0,.18)' }}
        transition={{ type: 'spring', stiffness: 300, damping: 20 }}
        className="w-64 cursor-pointer rounded-2xl border border-neutral-200 bg-white p-5 shadow-[0_8px_20px_rgba(0,0,0,0.08)]"
      >
        <p className="text-2xl text-sky-500">✈</p>
        <p className="mt-2 font-semibold">悬停浮起卡片</p>
        <p className="mt-1 text-xs leading-5 text-neutral-500">把鼠标放上来，卡片会上浮 10px 并放大 1.02，阴影同步加深；移出后弹簧回落。</p>
        <p className="mt-3 inline-block rounded-full bg-sky-50 px-3 py-1 text-xs text-sky-600">上浮 10px · 放大 1.02</p>
      </motion.div>
    </div>
  );
}
