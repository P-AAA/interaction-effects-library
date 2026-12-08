import { motion } from 'framer-motion';

/**
 * 渐变边框按钮
 * 悬停时边框由灰变流动渐变，渐变带 2s 流转一圈
 */
export default function GradientBorderButton() {
  return (
    <div className="flex h-full flex-col items-center justify-center gap-3">
      <div className="group relative rounded-full bg-neutral-300 p-[2px]">
        <motion.span
          className="absolute inset-0 rounded-full opacity-0 transition-opacity duration-300 group-hover:opacity-100"
          style={{
            backgroundImage:
              'linear-gradient(90deg,#6366f1,#ec4899,#f59e0b,#6366f1)',
            backgroundSize: '200% 100%',
          }}
          animate={{ backgroundPosition: ['0% 0%', '200% 0%'] }}
          transition={{ duration: 2, ease: 'linear', repeat: Infinity }}
        />
        <button
          type="button"
          className="relative rounded-full bg-white px-8 py-3 text-sm font-semibold text-neutral-800 outline-none transition-transform duration-300 group-hover:-translate-y-0.5 focus-visible:ring-2 focus-visible:ring-sky-500"
        >
          悬停看渐变边框
        </button>
      </div>
      <p className="text-xs text-neutral-500">悬停 0.3s 边框由灰变流动渐变，2s 流转一圈</p>
    </div>
  );
}
