import { useRef, useState } from 'react';

/**
 * 旋转音量旋钮：上下拖动旋钮旋转 −135° 到 +135°，270° 弧线环随之填充，
 * 数值 0–100，2px 拖动对应 1 格。
 */
export default function RotaryVolumeKnob() {
  const [value, setValue] = useState(62);
  const dragRef = useRef<{ y: number; v: number } | null>(null);
  const angle = -135 + (value / 100) * 270;
  const C = 2 * Math.PI * 44;
  return (
    <div className="flex h-full flex-col items-center justify-center gap-3">
      <div
        className="relative h-28 w-28 cursor-ns-resize touch-none select-none"
        onPointerDown={(e) => {
          dragRef.current = { y: e.clientY, v: value };
          e.currentTarget.setPointerCapture(e.pointerId);
        }}
        onPointerMove={(e) => {
          const d = dragRef.current;
          if (!d) return;
          setValue(Math.max(0, Math.min(100, Math.round(d.v + (d.y - e.clientY) / 2))));
        }}
        onPointerUp={() => {
          dragRef.current = null;
        }}
        onPointerCancel={() => {
          dragRef.current = null;
        }}
      >
        <svg viewBox="0 0 112 112" className="absolute inset-0 h-full w-full">
          <circle
            cx="56" cy="56" r="44" fill="none" stroke="#e5e5e5" strokeWidth="6" strokeLinecap="round"
            strokeDasharray={C} strokeDashoffset={C * 0.25} transform="rotate(135 56 56)"
          />
          <circle
            cx="56" cy="56" r="44" fill="none" stroke="#0ea5e9" strokeWidth="6" strokeLinecap="round"
            strokeDasharray={C} strokeDashoffset={C * (1 - (value / 100) * 0.75)} transform="rotate(135 56 56)"
            style={{ transition: 'stroke-dashoffset 120ms linear' }}
          />
        </svg>
        <div
          className="absolute inset-[18px] rounded-full bg-neutral-800 shadow-lg"
          style={{ transform: `rotate(${angle}deg)` }}
        >
          <span className="absolute left-1/2 top-2 h-4 w-1 -translate-x-1/2 rounded-full bg-white" />
        </div>
        <span className="pointer-events-none absolute inset-0 grid place-items-center pt-4 text-sm font-bold text-white">
          {value}
        </span>
      </div>
      <p className="text-xs text-neutral-500">上下拖动旋转 · 270° 弧线填充 · 数值 {value} / 100</p>
    </div>
  );
}
