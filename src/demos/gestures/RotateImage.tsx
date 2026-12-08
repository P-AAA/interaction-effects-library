import { useState } from 'react';
import { motion } from 'framer-motion';

/**
 * 旋转图片：横向拖动 1px 转 0.6°，按钮 ±45° 弹簧旋转
 */
export default function RotateImage() {
  const [angle, setAngle] = useState(0);
  const [dragging, setDragging] = useState(false);

  return (
    <div className="flex h-full flex-col items-center justify-center gap-3 px-6">
      <div className="grid h-44 w-full max-w-xs place-items-center overflow-hidden rounded-2xl bg-neutral-100 ring-1 ring-neutral-200">
        <motion.div
          drag="x"
          dragConstraints={{ left: 0, right: 0 }}
          dragElastic={0.2}
          dragMomentum={false}
          onDragStart={() => setDragging(true)}
          onDrag={(_e, info) => setAngle((a) => a + info.delta.x * 0.6)}
          onDragEnd={() => setDragging(false)}
          animate={{ rotate: angle }}
          transition={dragging ? { duration: 0 } : { type: 'spring', stiffness: 260, damping: 22 }}
          className="grid h-28 w-40 cursor-grab place-items-center rounded-xl bg-gradient-to-br from-amber-400 to-rose-500 text-lg font-bold tracking-widest text-white shadow-lg active:cursor-grabbing"
        >
          旋转卡片
        </motion.div>
      </div>
      <div className="flex items-center gap-3">
        <button type="button" onClick={() => setAngle((a) => a - 45)} className="rounded-full bg-neutral-900 px-3 py-1 text-xs text-white">⟲ −45°</button>
        <span className="w-16 text-center text-xs text-neutral-500">{Math.round(((angle % 360) + 360) % 360)}°</span>
        <button type="button" onClick={() => setAngle((a) => a + 45)} className="rounded-full bg-neutral-900 px-3 py-1 text-xs text-white">+45° ⟳</button>
        <button type="button" onClick={() => setAngle(0)} className="rounded-full bg-neutral-200 px-3 py-1 text-xs text-neutral-700">复位</button>
      </div>
      <p className="text-xs text-neutral-500">横向拖动旋转 · 1px 对应 0.6°</p>
    </div>
  );
}
