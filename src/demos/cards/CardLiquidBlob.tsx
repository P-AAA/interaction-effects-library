import { useRef, useState } from 'react';
import { motion } from 'framer-motion';

/**
 * 卡片液态光斑
 * 鼠标在卡片内移动时，一团模糊的彩色光斑用弹簧跟随光标，移出后 0.25s 淡出
 */
export default function CardLiquidBlob() {
  const ref = useRef<HTMLDivElement>(null);
  const [pos, setPos] = useState({ x: 128, y: 88 });
  const [inside, setInside] = useState(false);

  return (
    <div className="flex h-full flex-col items-center justify-center gap-3">
      <div
        ref={ref}
        onMouseMove={(e) => {
          const r = ref.current?.getBoundingClientRect();
          if (r) setPos({ x: e.clientX - r.left, y: e.clientY - r.top });
        }}
        onMouseEnter={() => setInside(true)}
        onMouseLeave={() => setInside(false)}
        className="relative h-44 w-64 cursor-pointer overflow-hidden rounded-2xl border border-neutral-200 bg-white p-5 shadow-[0_8px_20px_rgba(0,0,0,0.08)]"
      >
        <motion.div
          animate={{ x: pos.x - 60, y: pos.y - 60, opacity: inside ? 0.7 : 0 }}
          transition={{ type: 'spring', stiffness: 200, damping: 20, opacity: { duration: 0.25 } }}
          className="pointer-events-none absolute left-0 top-0 h-[120px] w-[120px] rounded-full bg-gradient-to-br from-sky-400 via-violet-400 to-pink-400 blur-2xl"
        />
        <div className="relative">
          <p className="text-2xl">◍</p>
          <p className="mt-2 font-semibold">卡片液态光斑</p>
          <p className="mt-1 text-xs leading-5 text-neutral-500">把鼠标移进来，一团彩色光斑会用弹簧跟随光标；移出后 0.25s 淡出。</p>
        </div>
      </div>
      <p className="text-xs text-neutral-500">{inside ? '光斑跟随中 · spring(200, 20)' : '移入卡片唤醒光斑'}</p>
    </div>
  );
}
