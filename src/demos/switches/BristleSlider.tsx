import { useRef, useState } from 'react';

/**
 * 刷毛滑块：拖动金色旋钮时，附近的青色刷毛被推开弯曲最多 22° 并染成金色，
 * 旋钮离开后 150ms 内弹回直立。
 */
const BRISTLES = Array.from({ length: 25 }, (_, i) => i);

export default function BristleSlider() {
  const [value, setValue] = useState(50);
  const trackRef = useRef<HTMLDivElement>(null);
  const setFromClientX = (clientX: number) => {
    const el = trackRef.current;
    if (!el) return;
    const r = el.getBoundingClientRect();
    setValue(Math.max(0, Math.min(100, Math.round(((clientX - r.left) / r.width) * 100))));
  };
  return (
    <div className="flex h-full flex-col items-center justify-center gap-3">
      <div
        ref={trackRef}
        className="relative w-60 cursor-pointer touch-none select-none"
        onPointerDown={(e) => {
          e.currentTarget.setPointerCapture(e.pointerId);
          setFromClientX(e.clientX);
        }}
        onPointerMove={(e) => {
          if (e.buttons === 1) setFromClientX(e.clientX);
        }}
      >
        <div className="flex h-10 items-end justify-between">
          {BRISTLES.map((i) => {
            const pos = (i / (BRISTLES.length - 1)) * 100;
            const dist = Math.abs(pos - value);
            const bend = Math.max(0, 1 - dist / 28);
            const dir = pos < value ? 1 : -1;
            return (
              <span
                key={i}
                className="block w-0.5 rounded-full transition-all duration-150"
                style={{
                  height: 28,
                  transform: `rotate(${dir * bend * 22}deg)`,
                  backgroundColor: bend > 0.4 ? '#d97706' : '#0d9488',
                  transformOrigin: 'bottom',
                }}
              />
            );
          })}
        </div>
        <div className="relative mt-1 h-1.5 rounded-full bg-neutral-200">
          <div className="absolute left-0 top-0 h-full rounded-full bg-teal-600" style={{ width: `${value}%` }} />
        </div>
        <div
          className="absolute h-5 w-5 rounded-full bg-amber-600 shadow-md ring-2 ring-white"
          style={{ left: `calc(${value}% - 10px)`, top: 37 }}
        />
      </div>
      <p className="text-xs text-neutral-500">刷毛随旋钮弯曲变金 · 弯曲 22° · 150ms 跟随</p>
    </div>
  );
}
