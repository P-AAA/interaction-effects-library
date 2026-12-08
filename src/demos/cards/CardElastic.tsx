import { motion } from 'framer-motion';

/**
 * 卡片弹性拉伸
 * 左右拖动卡片：它像被橡皮筋拉住一样跟随手指，越拉阻力越大，
 * 最大拉出 80px；松手后用 spring(stiffness:300, damping:15) 弹回原位
 */
export default function CardElastic() {
  return (
    <div className="flex h-full flex-col items-center justify-center gap-3">
      <motion.div
        drag="x"
        dragConstraints={{ left: -80, right: 80 }}
        dragElastic={0.4}
        dragTransition={{ bounceStiffness: 300, bounceDamping: 15 }}
        whileDrag={{ scale: 1.03 }}
        className="w-64 cursor-grab rounded-2xl border border-neutral-200 bg-white p-5 text-center shadow-[0_8px_20px_rgba(0,0,0,0.08)] active:cursor-grabbing"
      >
        <p className="text-2xl text-emerald-500">↔</p>
        <p className="mt-2 font-semibold">卡片弹性拉伸</p>
        <p className="mt-1 text-xs leading-5 text-neutral-500">左右拉我：像橡皮筋一样越拉越紧，最多拉出 80px，松手弹回。</p>
      </motion.div>
      <p className="text-xs text-neutral-400">拖拽范围 ±80px · 回弹 spring(300, 15)</p>
    </div>
  );
}
