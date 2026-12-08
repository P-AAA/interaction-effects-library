import { useRef, useState } from 'react';

/**
 * 拖拽旋转拨号盘：绕圆心拖动旋转，松手吸附到最近的数字刻度
 */
export default function DragRotaryDial() {
  const ref = useRef<HTMLDivElement>(null);
  const [angle, setAngle] = useState(0);
  const [digit, setDigit] = useState(0);
  const dragging = useRef(false);

  const angleOf = (e: React.PointerEvent | PointerEvent) => {
    const r = ref.current?.getBoundingClientRect();
    if (!r) return 0;
    return (Math.atan2(e.clientY - (r.top + r.height / 2), e.clientX - (r.left + r.width / 2)) * 180) / Math.PI;
  };

  const onDown = (e: React.PointerEvent) => {
    e.currentTarget.setPointerCapture(e.pointerId);
    dragging.current = true;
    const move = (ev: PointerEvent) => {
      const a = angleOf(ev);
      setAngle(a);
      const d = Math.round((((a + 90 + 360) % 360) / 36)) % 10;
      setDigit(d);
    };
    const up = (ev: PointerEvent) => {
      dragging.current = false;
      const a = angleOf(ev);
      const snapped = Math.round(a / 36) * 36;
      setAngle(snapped);
      setDigit(Math.round((((snapped + 90 + 360) % 360) / 36)) % 10);
      window.removeEventListener('pointermove', move);
      window.removeEventListener('pointerup', up);
    };
    window.addEventListener('pointermove', move);
    window.addEventListener('pointerup', up);
  };

  return (
    <div className="flex h-full flex-col items-center justify-center gap-3">
      <div
        ref={ref}
        onPointerDown={onDown}
        className="relative h-40 w-40 cursor-grab touch-none rounded-full bg-neutral-900 shadow-xl ring-4 ring-neutral-300 active:cursor-grabbing"
      >
        {[0, 1, 2, 3, 4, 5, 6, 7, 8, 9].map((n) => {
          const a = (n * 36 - 90) * (Math.PI / 180);
          return (
            <span
              key={n}
              className="absolute text-sm font-bold text-neutral-300"
              style={{ left: `calc(50% + ${Math.cos(a) * 62}px)`, top: `calc(50% + ${Math.sin(a) * 62}px)`, transform: 'translate(-50%,-50%)' }}
            >
              {n}
            </span>
          );
        })}
        <div
          className="absolute inset-0 grid place-items-center"
          style={{ transform: `rotate(${angle}deg)`, transition: dragging.current ? 'none' : 'transform 250ms cubic-bezier(.34,1.56,.64,1)' }}
        >
          <span className="absolute top-2 h-6 w-1.5 rounded-full bg-amber-400" />
        </div>
        <div className="absolute inset-0 grid place-items-center">
          <span className="flex h-12 w-12 items-center justify-center rounded-full bg-neutral-700 text-xl font-bold text-white">{digit}</span>
        </div>
      </div>
      <p className="text-xs text-neutral-500">绕圆心拖动拨号盘 · 松手吸附到最近数字 · 当前 {digit}</p>
    </div>
  );
}
