import { motion } from 'framer-motion';

/**
 * 旋转光环按钮
 * 青紫粉三色光环绕边框 2.5s 转一圈，无限循环
 */
export default function RotatingHaloButton() {
  return (
    <div className="flex h-full flex-col items-center justify-center gap-3">
      <div className="relative overflow-hidden rounded-full p-[2px]">
        <motion.div
          className="absolute left-1/2 top-1/2 h-[300px] w-[300px]"
          style={{
            x: '-50%',
            y: '-50%',
            background: 'conic-gradient(from 0deg, #22d3ee, #a78bfa, #f472b6, #22d3ee)',
          }}
          animate={{ rotate: 360 }}
          transition={{ duration: 2.5, ease: 'linear', repeat: Infinity }}
        />
        <button
          type="button"
          className="relative rounded-full bg-neutral-950 px-8 py-3 text-sm font-semibold text-white outline-none focus-visible:ring-2 focus-visible:ring-sky-500"
        >
          旋转光环按钮
        </button>
      </div>
      <p className="text-xs text-neutral-500">青紫粉三色光环绕边框 2.5s 转一圈，无限循环</p>
    </div>
  );
}
