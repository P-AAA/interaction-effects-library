import { useRef, useState } from 'react';
import { motion } from 'framer-motion';

/**
 * 双指缩放图片：双指张合缩放 1–3 倍，滚轮与按钮也可缩放
 */
export default function PinchZoomImage() {
  const [scale, setScale] = useState(1);
  const pointers = useRef(new Map<number, { x: number; y: number }>());
  const startDist = useRef(0);
  const startScale = useRef(1);

  const onPointerDown = (e: React.PointerEvent<HTMLDivElement>) => {
    e.currentTarget.setPointerCapture(e.pointerId);
    pointers.current.set(e.pointerId, { x: e.clientX, y: e.clientY });
    if (pointers.current.size === 2) {
      const [a, b] = [...pointers.current.values()];
      startDist.current = Math.hypot(a.x - b.x, a.y - b.y);
      startScale.current = scale;
    }
  };
  const onPointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    if (!pointers.current.has(e.pointerId)) return;
    pointers.current.set(e.pointerId, { x: e.clientX, y: e.clientY });
    if (pointers.current.size === 2 && startDist.current > 0) {
      const [a, b] = [...pointers.current.values()];
      const d = Math.hypot(a.x - b.x, a.y - b.y);
      setScale(Math.min(3, Math.max(1, startScale.current * (d / startDist.current))));
    }
  };
  const onPointerUp = (e: React.PointerEvent<HTMLDivElement>) => {
    pointers.current.delete(e.pointerId);
  };
  const zoom = (d: number) => setScale((s) => Math.min(3, Math.max(1, +(s + d).toFixed(2))));

  return (
    <div className="flex h-full flex-col items-center justify-center gap-3 px-6">
      <div
        onPointerDown={onPointerDown}
        onPointerMove={onPointerMove}
        onPointerUp={onPointerUp}
        onPointerCancel={onPointerUp}
        onWheel={(e) => zoom(e.deltaY < 0 ? 0.2 : -0.2)}
        className="grid h-44 w-full max-w-xs touch-none place-items-center overflow-hidden rounded-2xl bg-neutral-100 ring-1 ring-neutral-200"
      >
        <motion.div
          animate={{ scale }}
          transition={{ type: 'spring', stiffness: 260, damping: 22 }}
          className="grid h-32 w-48 place-items-center rounded-xl bg-gradient-to-br from-sky-400 via-indigo-400 to-fuchsia-400 text-lg font-bold tracking-widest text-white shadow-lg"
        >
          山 海 云
        </motion.div>
      </div>
      <div className="flex items-center gap-3">
        <button type="button" onClick={() => zoom(-0.5)} className="h-7 w-7 rounded-full bg-neutral-900 text-sm text-white">−</button>
        <span className="w-12 text-center text-xs text-neutral-500">{Math.round(scale * 100)}%</span>
        <button type="button" onClick={() => zoom(0.5)} className="h-7 w-7 rounded-full bg-neutral-900 text-sm text-white">+</button>
        <button type="button" onClick={() => setScale(1)} className="rounded-full bg-neutral-200 px-3 py-1 text-xs text-neutral-700">复位</button>
      </div>
      <p className="text-xs text-neutral-500">双指张合缩放 1–3 倍 · 也可用滚轮或按钮</p>
    </div>
  );
}
