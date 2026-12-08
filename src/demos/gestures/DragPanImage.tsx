import { useRef, useState } from 'react';
import { motion } from 'framer-motion';

const TILES = ['山', '海', '云', '日', '月', '星'];

/**
 * 拖拽平移图片：裁剪框内拖动大图平移，支持 100%–200% 缩放
 */
export default function DragPanImage() {
  const ref = useRef<HTMLDivElement>(null);
  const [scale, setScale] = useState(1);

  return (
    <div className="flex h-full flex-col items-center justify-center gap-3 px-6">
      <div
        ref={ref}
        className="relative h-44 w-full max-w-xs overflow-hidden rounded-2xl ring-1 ring-neutral-200"
      >
        <motion.div
          drag
          dragConstraints={ref}
          dragElastic={0.12}
          animate={{ scale }}
          transition={{ type: 'spring', stiffness: 260, damping: 22 }}
          className="flex h-[300px] w-[420px] cursor-grab items-center justify-center active:cursor-grabbing"
          style={{ background: 'linear-gradient(135deg,#38bdf8 0%,#818cf8 45%,#e879f9 100%)' }}
        >
          <div className="grid grid-cols-3 gap-3 p-4">
            {TILES.map((t) => (
              <span
                key={t}
                className="flex h-16 w-16 items-center justify-center rounded-xl bg-white/25 text-2xl font-bold text-white backdrop-blur-sm"
              >
                {t}
              </span>
            ))}
          </div>
        </motion.div>
        <span className="pointer-events-none absolute left-2 top-2 rounded-full bg-black/50 px-2 py-0.5 text-[11px] text-white">
          拖动平移 · 可缩放查看
        </span>
      </div>
      <div className="flex items-center gap-2">
        <button
          type="button"
          aria-label="缩小"
          onClick={() => setScale((s) => Math.max(1, +(s - 0.25).toFixed(2)))}
          className="flex h-7 w-7 items-center justify-center rounded-full bg-neutral-900 text-sm text-white"
        >
          −
        </button>
        <span className="w-12 text-center text-xs text-neutral-500">{Math.round(scale * 100)}%</span>
        <button
          type="button"
          aria-label="放大"
          onClick={() => setScale((s) => Math.min(2, +(s + 0.25).toFixed(2)))}
          className="flex h-7 w-7 items-center justify-center rounded-full bg-neutral-900 text-sm text-white"
        >
          +
        </button>
      </div>
    </div>
  );
}
