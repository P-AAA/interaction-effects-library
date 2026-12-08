import { useState } from 'react';
import { motion } from 'framer-motion';

/**
 * 三态开关：关 / 自动 / 开三档，滑块移动时先拉伸再回缩，
 * 到达“开”档时变为墨绿色。
 */
const STATES = [
  { label: '关', color: 'bg-neutral-400' },
  { label: '自动', color: 'bg-amber-500' },
  { label: '开', color: 'bg-emerald-600' },
];

export default function TriStateSwitch() {
  const [idx, setIdx] = useState(1);
  return (
    <div className="flex h-full flex-col items-center justify-center gap-3">
      <div className="relative flex rounded-full bg-neutral-200 p-1" role="radiogroup" aria-label="三态开关">
        <motion.span
          className={`absolute bottom-1 top-1 w-[61px] rounded-full shadow ${STATES[idx].color}`}
          style={{ left: 4 }}
          animate={{ x: idx * 61.33, scaleX: [1, 1.3, 1] }}
          transition={{ duration: 0.35, ease: 'easeOut' }}
        />
        {STATES.map((s, i) => (
          <button
            key={s.label}
            type="button"
            role="radio"
            aria-checked={idx === i}
            onClick={() => setIdx(i)}
            className={`relative z-10 h-9 w-[61px] rounded-full text-xs font-medium outline-none focus-visible:ring-2 focus-visible:ring-sky-500 ${
              idx === i ? 'text-white' : 'text-neutral-500'
            }`}
          >
            {s.label}
          </button>
        ))}
      </div>
      <p className="text-xs text-neutral-500">关 / 自动 / 开 · 滑块拉伸 1.3 倍移动 · 350ms 回缩</p>
    </div>
  );
}
