import { useState } from 'react';
import { motion } from 'framer-motion';

const STOPS = [64, 180, 320];
const LABELS = ['收起', '半开', '全开'];

/**
 * 上滑展开面板：拖动把手在 64 / 180 / 320 三档间吸附
 */
export default function PullUpPanel() {
  const [stop, setStop] = useState(0);

  return (
    <div className="flex h-full flex-col items-center justify-center gap-3 px-6">
      <div className="relative h-72 w-full max-w-xs overflow-hidden rounded-2xl bg-neutral-100 ring-1 ring-neutral-200">
        <p className="absolute inset-x-0 top-4 text-center text-xs text-neutral-400">页面内容区</p>
        <motion.div
          drag="y"
          dragConstraints={{ top: 0, bottom: 0 }}
          dragElastic={0.1}
          dragMomentum={false}
          animate={{ y: 288 - STOPS[stop] }}
          onDragEnd={(_e, info) => {
            const current = STOPS[stop] - info.offset.y;
            let best = 0;
            STOPS.forEach((s, i) => {
              if (Math.abs(s - current) < Math.abs(STOPS[best] - current)) best = i;
            });
            if (info.velocity.y < -500 && stop < 2) best = stop + 1;
            if (info.velocity.y > 500 && stop > 0) best = stop - 1;
            setStop(best);
          }}
          transition={{ type: 'spring', stiffness: 350, damping: 30 }}
          className="absolute inset-x-0 top-0 cursor-grab rounded-t-2xl bg-white p-3 shadow-xl active:cursor-grabbing"
          style={{ height: 320 }}
        >
          <div className="mx-auto mb-3 h-1.5 w-10 rounded-full bg-neutral-300" />
          <p className="text-sm font-semibold text-neutral-800">底部面板 · {LABELS[stop]}</p>
          <p className="mt-1 text-xs leading-relaxed text-neutral-500">
            拖动把手上下滑动，松手吸附到最近的档位；快速上甩直接跳一档。
          </p>
          <div className="mt-3 flex gap-2">
            {LABELS.map((l, i) => (
              <button
                key={l}
                type="button"
                onClick={() => setStop(i)}
                className={`rounded-full px-3 py-1 text-xs ${i === stop ? 'bg-neutral-900 text-white' : 'bg-neutral-100 text-neutral-600'}`}
              >
                {l}
              </button>
            ))}
          </div>
        </motion.div>
      </div>
      <p className="text-xs text-neutral-500">三档高度 64 / 180 / 320px · 松手吸附最近档</p>
    </div>
  );
}
