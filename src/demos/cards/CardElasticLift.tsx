import { motion } from 'framer-motion';

/**
 * 卡片弹性抬升
 * 悬停时卡片以弹性曲线上浮 12px 并带轻微过冲，按下时下沉 2px 回弹
 */
export default function CardElasticLift() {
  return (
    <div className="flex h-full flex-col items-center justify-center gap-3">
      <motion.div
        whileHover={{ y: -12, scale: 1.02 }}
        whileTap={{ y: -2, scale: 0.98 }}
        transition={{ type: 'spring', stiffness: 260, damping: 12 }}
        className="w-64 cursor-pointer rounded-2xl border border-neutral-200 bg-white p-5 shadow-[0_8px_20px_rgba(0,0,0,0.08)] hover:shadow-[0_24px_40px_rgba(0,0,0,0.16)]"
      >
        <p className="text-2xl text-violet-500">⇪</p>
        <p className="mt-2 font-semibold">卡片弹性抬升</p>
        <p className="mt-1 text-xs leading-5 text-neutral-500">悬停时卡片以弹簧曲线上浮 12px，带轻微过冲；按下时下沉 2px 再弹回。</p>
        <p className="mt-3">
          <span className="rounded-full bg-violet-50 px-3 py-1 text-[11px] font-medium text-violet-600">spring(260, 12) · 过冲回弹</span>
        </p>
      </motion.div>
      <p className="text-xs text-neutral-500">悬停上浮 12px · 按下下沉 2px</p>
    </div>
  );
}
