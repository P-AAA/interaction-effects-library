import { useState } from 'react';
import { motion } from 'framer-motion';

const DOTS = [
  { color: '#0ea5e9', delay: 0 },
  { color: '#8b5cf6', delay: 0.5 },
  { color: '#f59e0b', delay: 1 },
];

/**
 * 轨道圆点
 * 三个彩色圆点沿同一轨道匀速环绕中心，点击按钮开始或停止
 */
export default function OrbitDots() {
  const [orbiting, setOrbiting] = useState(true);

  return (
    <div className="flex h-full flex-col items-center justify-center gap-6">
      <div className="relative h-28 w-28">
        <span className="absolute inset-0 rounded-full border border-dashed border-neutral-300" />
        <span className="absolute left-1/2 top-1/2 grid h-10 w-10 -translate-x-1/2 -translate-y-1/2 place-items-center rounded-full bg-neutral-900 text-sm font-bold text-white">
          核
        </span>
        {DOTS.map((d) => (
          <motion.span
            key={d.color}
            className="absolute left-1/2 top-1/2"
            animate={orbiting ? { rotate: 360 } : { rotate: 0 }}
            transition={orbiting ? { duration: 1.5, repeat: Infinity, ease: 'linear', delay: d.delay } : { duration: 0.3 }}
          >
            <span
              className="block h-4 w-4 -translate-x-1/2 rounded-full"
              style={{ background: d.color, transform: 'translate(-50%, -56px)' }}
            />
          </motion.span>
        ))}
      </div>
      <p className="text-sm text-neutral-500">{orbiting ? '圆点环绕中，每圈 1.5 秒' : '轨道已停止'}</p>
      <button
        type="button"
        onClick={() => setOrbiting((v) => !v)}
        className="rounded-full bg-neutral-900 px-5 py-2 text-sm font-semibold text-white outline-none focus-visible:ring-2 focus-visible:ring-sky-500"
      >
        {orbiting ? '停止环绕' : '开始环绕'}
      </button>
    </div>
  );
}
