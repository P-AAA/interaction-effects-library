import { useState } from 'react';
import { motion } from 'framer-motion';

const FANS = [
  { id: 1, label: '设计', color: 'bg-rose-400' },
  { id: 2, label: '开发', color: 'bg-amber-400' },
  { id: 3, label: '产品', color: 'bg-emerald-400' },
  { id: 4, label: '运营', color: 'bg-sky-400' },
  { id: 5, label: '市场', color: 'bg-violet-400' },
];

/**
 * 卡片扇形展开
 * 点击主卡后 5 张小卡在 0.35s 内扇形展开：每张按 -36° 到 36° 旋转、
 * 横向错开 44px 并上浮，spring(stiffness:260, damping:18)；再点收拢
 */
export default function CardFan() {
  const [open, setOpen] = useState(false);

  return (
    <div className="flex h-full flex-col items-center justify-center gap-3">
      <div className="relative flex h-40 w-72 items-end justify-center">
        {FANS.map((f, i) => {
          const off = i - 2;
          return (
            <motion.div
              key={f.id}
              animate={open ? { x: off * 44, y: -Math.abs(off) * -8 - 24, rotate: off * 18 } : { x: 0, y: 0, rotate: 0 }}
              transition={{ type: 'spring', stiffness: 260, damping: 18 }}
              className={'absolute bottom-0 flex h-28 w-20 flex-col items-center justify-center rounded-xl text-sm font-semibold text-white shadow-lg ' + f.color}
            >
              {f.label}
            </motion.div>
          );
        })}
      </div>
      <button type="button" onClick={() => setOpen((o) => !o)} className="rounded-full bg-neutral-900 px-4 py-1.5 text-xs font-medium text-white hover:bg-neutral-700">
        {open ? '收拢卡片' : '扇形展开'}
      </button>
    </div>
  );
}
