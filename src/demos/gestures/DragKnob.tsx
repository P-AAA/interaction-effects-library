import { useRef, useState } from 'react';
import { motion } from 'framer-motion';

/**
 * 拖拽旋钮：绕圆心拖动旋转，角度映射 0–100，带刻度与数值
 */
export default function DragKnob() {
  const [value, setValue] = useState(40);
  const ref = useRef<HTMLDivElement>(null);

  const update = (e: React.PointerEvent) => {
    const r = ref.current?.getBoundingClientRect();
    if (!r) return;
    const dx = e.clientX - (r.left + r.width / 2);
    const dy = e.clientY - (r.top + r.height / 2);
    const deg = (Math.atan2(dy, dx) * 180) / Math.PI + 135;
    const norm = ((deg % 360) + 360) % 360;
    setValue(Math.round(Math.min(270, Math.max(0, norm)) / 2.7));
  };
  const angle = -135 + value * 2.7;

  return (
    <div className="flex h-full flex-col items-center justify-center gap-3 px-6">
      <div
        ref={ref}
        onPointerDown={(e) => {
          e.currentTarget.setPointerCapture(e.pointerId);
          update(e);
          const move = (ev: PointerEvent) => update(ev as unknown as React.PointerEvent);
          const up = () => {
            window.removeEventListener('pointermove', move);
            window.removeEventListener('pointerup', up);
          };
          window.addEventListener('pointermove', move);
          window.addEventListener('pointerup', up);
        }}
        className="relative h-36 w-36 cursor-grab touch-none rounded-full bg-white shadow-md ring-1 ring-neutral-200 active:cursor-grabbing"
      >
        <svg viewBox="0 0 144 144" className="absolute inset-0 h-full w-full">
          <circle cx="72" cy="72" r="58" fill="none" stroke="#e5e5e5" strokeWidth="6" strokeDasharray="273 365" strokeLinecap="round" transform="rotate(135 72 72)" />
          <circle cx="72" cy="72" r="58" fill="none" stroke="#0ea5e9" strokeWidth="6" strokeLinecap="round" strokeDasharray={`${value * 2.73} 365`} transform="rotate(135 72 72)" />
        </svg>
        <motion.div
          animate={{ rotate: angle }}
          transition={{ type: 'spring', stiffness: 300, damping: 24 }}
          className="absolute inset-0 grid place-items-center"
        >
          <span className="absolute top-3 h-5 w-1.5 rounded-full bg-neutral-900" />
        </motion.div>
        <div className="absolute inset-0 grid place-items-center">
          <div className="text-center">
            <div className="text-2xl font-bold text-neutral-800">{value}</div>
            <div className="text-[10px] text-neutral-400">音量</div>
          </div>
        </div>
      </div>
      <p className="text-xs text-neutral-500">绕圆心拖动旋钮 · 0–100 · 旋转 270° 满量程</p>
    </div>
  );
}
