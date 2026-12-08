import { useState } from 'react';
import { motion } from 'framer-motion';

/**
 * 拖拽旋转立方体：拖动改变 rotateX / rotateY，1px 对应 0.5°
 */
export default function DragRotateCube() {
  const [rot, setRot] = useState({ x: -18, y: 32 });

  const faces = [
    { label: '前', bg: 'bg-sky-500/85', t: 'translateZ(48px)' },
    { label: '后', bg: 'bg-rose-500/85', t: 'rotateY(180deg) translateZ(48px)' },
    { label: '右', bg: 'bg-amber-500/85', t: 'rotateY(90deg) translateZ(48px)' },
    { label: '左', bg: 'bg-emerald-500/85', t: 'rotateY(-90deg) translateZ(48px)' },
    { label: '上', bg: 'bg-violet-500/85', t: 'rotateX(90deg) translateZ(48px)' },
    { label: '下', bg: 'bg-slate-500/85', t: 'rotateX(-90deg) translateZ(48px)' },
  ];

  return (
    <div className="flex h-full flex-col items-center justify-center gap-3 px-6">
      <div
        className="grid h-44 w-full max-w-xs cursor-grab touch-none place-items-center rounded-2xl bg-neutral-100 ring-1 ring-neutral-200 active:cursor-grabbing"
        style={{ perspective: 600 }}
      >
        <motion.div
          drag
          dragConstraints={{ left: 0, right: 0, top: 0, bottom: 0 }}
          dragElastic={0.2}
          dragMomentum={false}
          onDrag={(_e, info) => setRot((r) => ({ x: r.x - info.delta.y * 0.5, y: r.y + info.delta.x * 0.5 }))}
          className="relative h-24 w-24"
          style={{ transformStyle: 'preserve-3d', rotateX: rot.x, rotateY: rot.y }}
        >
          {faces.map((f) => (
            <div
              key={f.label}
              className={`absolute inset-0 grid place-items-center rounded-lg text-lg font-bold text-white ${f.bg}`}
              style={{ transform: f.t, backfaceVisibility: 'hidden' }}
            >
              {f.label}
            </div>
          ))}
        </motion.div>
      </div>
      <p className="text-xs text-neutral-500">
        rotateX {Math.round(rot.x)}° · rotateY {Math.round(rot.y)}° · 拖动旋转立方体
      </p>
    </div>
  );
}
