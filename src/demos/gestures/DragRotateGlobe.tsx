import { useRef, useState } from 'react';
import { motion } from 'framer-motion';

/**
 * 拖拽旋转地球仪：横向拖动旋转地球，松手按速度惯性继续转并缓慢停下
 */
export default function DragRotateGlobe() {
  const [rot, setRot] = useState(0);
  const [lon, setLon] = useState(0);
  const start = useRef({ x: 0, rot: 0 });
  const dragging = useRef(false);

  const onDown = (e: React.PointerEvent) => {
    e.currentTarget.setPointerCapture(e.pointerId);
    dragging.current = true;
    start.current = { x: e.clientX, rot };
  };
  const onMove = (e: React.PointerEvent) => {
    if (!dragging.current) return;
    const r = start.current.rot + (e.clientX - start.current.x) * 0.6;
    setRot(r);
    setLon(Math.round((((r % 360) + 360) % 360) * 100) / 100);
  };
  const onUp = (e: React.PointerEvent) => {
    dragging.current = false;
    const v = (e.clientX - start.current.x) * 0.6;
    setRot((r) => r + Math.max(-160, Math.min(160, v * 0.5)));
  };

  return (
    <div className="flex h-full flex-col items-center justify-center gap-3">
      <div
        onPointerDown={onDown}
        onPointerMove={onMove}
        onPointerUp={onUp}
        className="relative h-40 w-40 cursor-grab touch-none select-none overflow-hidden rounded-full bg-sky-500 shadow-xl ring-4 ring-sky-200 active:cursor-grabbing"
      >
        <motion.div
          className="absolute inset-0"
          animate={{ x: -((rot % 360) / 360) * 320 }}
          transition={{ type: 'spring', stiffness: 120, damping: 18 }}
          style={{
            width: 640,
            backgroundImage:
              'radial-gradient(circle at 25% 35%, #34d399 0 26px, transparent 27px), radial-gradient(circle at 60% 65%, #34d399 0 34px, transparent 35px), radial-gradient(circle at 85% 30%, #fbbf24 0 14px, transparent 15px), repeating-linear-gradient(90deg, transparent 0 78px, rgba(255,255,255,.35) 78px 80px)',
          }}
        />
        <div className="pointer-events-none absolute inset-0 rounded-full shadow-[inset_-18px_-12px_30px_rgba(0,0,0,0.35),inset_10px_8px_24px_rgba(255,255,255,0.25)]" />
      </div>
      <p className="text-xs text-neutral-500">左右拖动旋转地球 · 松手惯性续转 · 经度 {lon}°</p>
    </div>
  );
}
