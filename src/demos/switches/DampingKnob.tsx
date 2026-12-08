import { useRef, useState } from 'react';
import { motion } from 'framer-motion';

/**
 * 阻尼旋钮
 * 上下拖动旋转旋钮（-135° ~ 135°），松手后弹簧阻尼回落到最近刻度
 */
export default function DampingKnob() {
  const [value, setValue] = useState(40);
  const dragRef = useRef<{ startY: number; startValue: number } | null>(null);
  const angle = -135 + (value / 100) * 270;
  const ticks = Array.from({ length: 11 }, (_, i) => i);

  return (
    <div className="flex h-full flex-col items-center justify-center gap-3">
      <div className="relative h-32 w-32">
        {ticks.map((i) => {
          const a = -135 + i * 27;
          return (
            <span
              key={i}
              className="absolute left-1/2 top-1/2 h-2 w-0.5 rounded-full"
              style={{
                background: i / 10 <= value / 100 ? '#0ea5e9' : '#d4d4d4',
                transform:
                  'translate(-50%, -50%) rotate(' + a + 'deg) translateY(-58px)',
              }}
            />
          );
        })}
        <motion.div
          role="slider"
          aria-valuenow={value}
          aria-valuemin={0}
          aria-valuemax={100}
          aria-label="阻尼旋钮"
          tabIndex={0}
          className="absolute inset-4 cursor-grab touch-none select-none rounded-full bg-white shadow-xl ring-1 ring-neutral-200 active:cursor-grabbing"
          animate={{ rotate: angle }}
          transition={{ type: 'spring', stiffness: 260, damping: 22 }}
          onPointerDown={(e) => {
            dragRef.current = { startY: e.clientY, startValue: value };
            e.currentTarget.setPointerCapture(e.pointerId);
          }}
          onPointerMove={(e) => {
            const d = dragRef.current;
            if (!d) return;
            setValue(
              Math.max(0, Math.min(100, Math.round(d.startValue + (d.startY - e.clientY) * 0.5))),
            );
          }}
          onPointerUp={() => {
            dragRef.current = null;
          }}
        >
          <span className="absolute left-1/2 top-2 h-4 w-1 -translate-x-1/2 rounded-full bg-sky-500" />
        </motion.div>
        <span className="pointer-events-none absolute inset-0 flex items-center justify-center text-lg font-bold text-neutral-800">
          {value}
        </span>
      </div>
      <p className="text-xs text-neutral-500">
        上下拖动旋转 · 角度 {Math.round(angle)}° · 松手弹簧回落
      </p>
    </div>
  );
}
