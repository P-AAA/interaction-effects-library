import { useState } from 'react';
import { motion } from 'framer-motion';

const HOURS = Array.from({ length: 24 }, (_, i) => i);
const MINUTES = [0, 15, 30, 45];

function Wheel({ values, value, onChange, format }: {
  values: number[];
  value: number;
  onChange: (v: number) => void;
  format: (v: number) => string;
}) {
  return (
    <div className="relative h-36 w-16 overflow-hidden rounded-xl bg-white shadow-sm ring-1 ring-neutral-200">
      <div className="pointer-events-none absolute inset-x-0 top-1/2 z-10 h-9 -translate-y-1/2 rounded-md bg-sky-500/10 ring-1 ring-sky-400" />
      <motion.div
        drag="y"
        dragConstraints={{ top: -(values.length - 1) * 36, bottom: 0 }}
        dragElastic={0.1}
        animate={{ y: -values.indexOf(value) * 36 + 54 }}
        onDragEnd={(_e, info) => {
          const idx = Math.min(values.length - 1, Math.max(0, values.indexOf(value) - Math.round(info.offset.y / 36)));
          onChange(values[idx]);
        }}
        transition={{ type: 'spring', stiffness: 350, damping: 30 }}
        className="flex cursor-grab flex-col items-center pt-1.5 active:cursor-grabbing"
      >
        {values.map((v) => (
          <button
            key={v}
            type="button"
            onClick={() => onChange(v)}
            className={`grid h-9 w-full place-items-center text-base ${v === value ? 'font-bold text-neutral-900' : 'text-neutral-300'}`}
          >
            {format(v)}
          </button>
        ))}
      </motion.div>
    </div>
  );
}

/**
 * 滑动选择时间：时、分两列滚轮，上下滑动松手吸附
 */
export default function SwipeTimePicker() {
  const [hour, setHour] = useState(9);
  const [minute, setMinute] = useState(30);

  return (
    <div className="flex h-full flex-col items-center justify-center gap-3 px-6">
      <div className="flex items-center gap-2">
        <Wheel values={HOURS} value={hour} onChange={setHour} format={(v) => String(v).padStart(2, '0')} />
        <span className="text-lg font-bold text-neutral-400">:</span>
        <Wheel values={MINUTES} value={minute} onChange={setMinute} format={(v) => String(v).padStart(2, '0')} />
      </div>
      <p className="text-xs text-neutral-500">
        已选 {String(hour).padStart(2, '0')}:{String(minute).padStart(2, '0')} · 上下滑动滚轮，松手吸附
      </p>
    </div>
  );
}
