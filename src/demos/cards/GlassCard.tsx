import { motion } from 'framer-motion';

/**
 * 玻璃拟态卡片
 * 半透明毛玻璃卡片悬于彩色光斑之上，悬停上浮 6px、放大 1.03，带白色边框光
 */
export default function GlassCard() {
  return (
    <div className="relative flex h-full items-center justify-center overflow-hidden rounded-xl bg-gradient-to-br from-violet-500 via-fuchsia-400 to-sky-400">
      <div className="absolute -left-8 top-6 h-28 w-28 rounded-full bg-white/30 blur-2xl" />
      <div className="absolute bottom-4 right-6 h-32 w-32 rounded-full bg-sky-300/40 blur-2xl" />
      <motion.div
        whileHover={{ y: -6, scale: 1.03 }}
        transition={{ type: 'spring', stiffness: 260, damping: 20 }}
        className="relative w-64 rounded-3xl border border-white/50 bg-white/20 p-5 shadow-2xl backdrop-blur-xl"
      >
        <p className="text-xs tracking-widest text-white/80">GLASSMORPHISM</p>
        <p className="mt-3 text-lg font-bold text-white">玻璃拟态卡片</p>
        <p className="mt-1 text-xs leading-5 text-white/80">毛玻璃背景 + 半透明边框，悬停时上浮 6px 并放大 1.03。</p>
        <div className="mt-4 flex gap-2">
          <span className="rounded-full bg-white/25 px-3 py-1 text-[11px] text-white">模糊 16px</span>
          <span className="rounded-full bg-white/25 px-3 py-1 text-[11px] text-white">透明度 20%</span>
        </div>
      </motion.div>
    </div>
  );
}
