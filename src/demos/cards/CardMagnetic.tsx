import { useRef, useState } from 'react';
import type { MouseEvent } from 'react';
import { motion } from 'framer-motion';

/**
 * 卡片磁吸
 * 鼠标在卡片附近移动时，卡片朝光标方向吸附偏移，最大 12px，
 * 偏移量为光标到卡片中心距离的 0.25 倍；移出后弹簧回正
 */
export default function CardMagnetic() {
  const ref = useRef<HTMLDivElement>(null);
  const [pos, setPos] = useState({ x: 0, y: 0 });

  const onMove = (e: MouseEvent<HTMLDivElement>) => {
    const r = ref.current?.getBoundingClientRect();
    if (!r) return;
    const dx = e.clientX - (r.left + r.width / 2);
    const dy = e.clientY - (r.top + r.height / 2);
    setPos({ x: Math.max(-12, Math.min(12, dx * 0.25)), y: Math.max(-12, Math.min(12, dy * 0.25)) });
  };

  return (
    <div className="flex h-full items-center justify-center">
      <motion.div
        ref={ref}
        onMouseMove={onMove}
        onMouseLeave={() => setPos({ x: 0, y: 0 })}
        animate={{ x: pos.x, y: pos.y }}
        transition={{ type: 'spring', stiffness: 250, damping: 18 }}
        className="w-64 cursor-pointer rounded-2xl border border-neutral-200 bg-white p-5 text-center shadow-[0_8px_20px_rgba(0,0,0,0.08)]"
      >
        <p className="text-2xl text-rose-500">◎</p>
        <p className="mt-2 font-semibold">卡片磁吸</p>
        <p className="mt-1 text-xs leading-5 text-neutral-500">在卡片上移动鼠标，卡片会被轻轻吸向光标，最大偏移 12px；移出后弹簧回正。</p>
        <p className="mt-3 text-xs text-neutral-400">当前偏移 x {Math.round(pos.x)} · y {Math.round(pos.y)}</p>
      </motion.div>
    </div>
  );
}
