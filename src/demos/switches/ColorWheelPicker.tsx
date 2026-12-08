import { useRef, useState } from 'react';
import { motion } from 'framer-motion';
import type { PointerEvent as RPointerEvent } from 'react';

/**
 * 色轮选择器
 * 拖动色轮上的取色点绕圆环旋转，中心圆实时显示选中颜色与色相角
 */
export default function ColorWheelPicker() {
  const [angle, setAngle] = useState(200);
  const ref = useRef<HTMLDivElement>(null);
  const [dragging, setDragging] = useState(false);

  const setFromPoint = (clientX: number, clientY: number) => {
    const r = ref.current?.getBoundingClientRect();
    if (!r) return;
    const dx = clientX - (r.left + r.width / 2);
    const dy = clientY - (r.top + r.height / 2);
    let a = (Math.atan2(dy, dx) * 180) / Math.PI;
    if (a < 0) a += 360;
    setAngle(Math.round(a));
  };
  const onDown = (e: RPointerEvent<HTMLDivElement>) => {
    setDragging(true);
    e.currentTarget.setPointerCapture(e.pointerId);
    setFromPoint(e.clientX, e.clientY);
  };
  const rad = (angle * Math.PI) / 180;
  const dotX = 50 + Math.cos(rad) * 50;
  const dotY = 50 + Math.sin(rad) * 50;

  return (
    <div className="flex h-full flex-col items-center justify-center gap-3">
      <div
        ref={ref}
        className="relative h-28 w-28 touch-none rounded-full"
        style={{ background: 'conic-gradient(#f00, #ff0, #0f0, #0ff, #00f, #f0f, #f00)' }}
        onPointerDown={onDown}
        onPointerMove={(e) => dragging && setFromPoint(e.clientX, e.clientY)}
        onPointerUp={() => setDragging(false)}
      >
        <span className="absolute inset-[18px] rounded-full bg-white shadow-inner" />
        <motion.span
          className="absolute inset-0 grid place-items-center rounded-full text-xs font-bold text-white"
          animate={{ backgroundColor: `hsl(${angle}, 80%, 55%)` }}
          style={{ margin: 26 }}
        >
          {angle}°
        </motion.span>
        <motion.span
          className="absolute h-5 w-5 -translate-x-1/2 -translate-y-1/2 rounded-full border-[3px] border-white bg-transparent shadow"
          style={{ left: `${dotX}%`, top: `${dotY}%` }}
          animate={{ scale: dragging ? 1.3 : 1 }}
        />
      </div>
      <p className="text-xs text-neutral-500">拖动圆环取色 · 中心显示色相角</p>
    </div>
  );
}
