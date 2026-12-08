import { useRef, useState } from 'react';
import { motion } from 'framer-motion';
import type { PointerEvent as RPointerEvent } from 'react';

/**
 * 价格区间滑块
 * 双旋钮拖动选区间，最小值与最大值之间保持 10 的间距，选中区间高亮
 */
export default function RangeSlider() {
  const [min, setMin] = useState(25);
  const [max, setMax] = useState(75);
  const ref = useRef<HTMLDivElement>(null);
  const [drag, setDrag] = useState<'min' | 'max' | null>(null);

  const valueFromX = (clientX: number) => {
    const r = ref.current?.getBoundingClientRect();
    if (!r) return 0;
    return Math.round(Math.max(0, Math.min(100, ((clientX - r.left) / r.width) * 100)));
  };
  const onDown = (which: 'min' | 'max') => (e: RPointerEvent<HTMLButtonElement>) => {
    setDrag(which);
    e.currentTarget.setPointerCapture(e.pointerId);
  };
  const onMove = (e: RPointerEvent<HTMLDivElement>) => {
    if (!drag) return;
    const v = valueFromX(e.clientX);
    if (drag === 'min') setMin(Math.min(v, max - 10));
    else setMax(Math.max(v, min + 10));
  };

  return (
    <div className="flex h-full flex-col items-center justify-center gap-4 px-6">
      <p className="text-sm font-semibold text-neutral-800">
        ¥{min * 10} — ¥{max * 10}
      </p>
      <div
        ref={ref}
        className="relative h-2 w-full max-w-[260px] touch-none rounded-full bg-neutral-200"
        onPointerMove={onMove}
        onPointerUp={() => setDrag(null)}
      >
        <div
          className="absolute top-0 h-2 rounded-full bg-sky-500"
          style={{ left: `${min}%`, width: `${max - min}%` }}
        />
        {(['min', 'max'] as const).map((which) => (
          <motion.button
            key={which}
            type="button"
            aria-label={which === 'min' ? '最低价' : '最高价'}
            className="absolute top-1/2 h-6 w-6 -translate-x-1/2 -translate-y-1/2 cursor-grab rounded-full border-2 border-sky-500 bg-white shadow"
            style={{ left: `${which === 'min' ? min : max}%` }}
            animate={{ scale: drag === which ? 1.25 : 1 }}
            transition={{ type: 'spring', stiffness: 500, damping: 22 }}
            onPointerDown={onDown(which)}
          />
        ))}
      </div>
      <p className="text-xs text-neutral-500">拖动两端旋钮 · 间距至少 10 · 区间高亮跟随</p>
    </div>
  );
}
