import { useEffect, useRef, useState } from 'react';

/**
 * 拖拽抛掷落体：拖动小球甩出，松手带入初速度，受重力下落、触地反弹衰减
 */
export default function DragThrowGravity() {
  const boxRef = useRef<HTMLDivElement>(null);
  const [pos, setPos] = useState({ x: 120, y: 20 });
  const state = useRef({ x: 120, y: 20, vx: 0, vy: 0, dragging: false, lastX: 0, lastY: 0, t: 0 });
  const raf = useRef(0);

  useEffect(() => () => cancelAnimationFrame(raf.current), []);

  const physics = () => {
    const s = state.current;
    s.vy += 0.9;
    s.x += s.vx;
    s.y += s.vy;
    if (s.x < 16) {
      s.x = 16;
      s.vx = -s.vx * 0.6;
    }
    if (s.x > 288) {
      s.x = 288;
      s.vx = -s.vx * 0.6;
    }
    if (s.y > 140) {
      s.y = 140;
      s.vy = -s.vy * 0.55;
      s.vx *= 0.8;
      if (Math.abs(s.vy) < 1.5) {
        s.vy = 0;
        s.vx *= 0.9;
      }
    }
    setPos({ x: s.x, y: s.y });
    if (Math.abs(s.vx) > 0.1 || Math.abs(s.vy) > 0.1 || s.y < 140) {
      raf.current = requestAnimationFrame(physics);
    }
  };

  const onDown = (e: React.PointerEvent) => {
    e.currentTarget.setPointerCapture(e.pointerId);
    cancelAnimationFrame(raf.current);
    const s = state.current;
    s.dragging = true;
    s.lastX = e.clientX;
    s.lastY = e.clientY;
    s.t = performance.now();
    s.vx = 0;
    s.vy = 0;
  };
  const onMove = (e: React.PointerEvent) => {
    const s = state.current;
    if (!s.dragging) return;
    const now = performance.now();
    const dt = Math.max(1, now - s.t);
    s.vx = ((e.clientX - s.lastX) / dt) * 16;
    s.vy = ((e.clientY - s.lastY) / dt) * 16;
    s.lastX = e.clientX;
    s.lastY = e.clientY;
    s.t = now;
    const r = boxRef.current?.getBoundingClientRect();
    if (!r) return;
    s.x = Math.max(16, Math.min(288, e.clientX - r.left));
    s.y = Math.max(16, Math.min(140, e.clientY - r.top));
    setPos({ x: s.x, y: s.y });
  };
  const onUp = () => {
    const s = state.current;
    s.dragging = false;
    s.vx = Math.max(-22, Math.min(22, s.vx));
    s.vy = Math.max(-22, Math.min(22, s.vy));
    raf.current = requestAnimationFrame(physics);
  };

  return (
    <div className="flex h-full flex-col items-center justify-center gap-3">
      <div ref={boxRef} className="relative h-44 w-full max-w-xs overflow-hidden rounded-2xl bg-gradient-to-b from-sky-100 to-sky-200 ring-1 ring-sky-200">
        <div className="absolute inset-x-0 bottom-0 h-2 bg-emerald-500/70" />
        <div
          onPointerDown={onDown}
          onPointerMove={onMove}
          onPointerUp={onUp}
          className="absolute z-10 flex h-8 w-8 cursor-grab touch-none items-center justify-center rounded-full bg-orange-500 text-white shadow-lg active:cursor-grabbing"
          style={{ left: pos.x - 16, top: pos.y - 16 }}
        >
          ●
        </div>
      </div>
      <p className="text-xs text-neutral-500">拖动小球甩出 · 松手带初速度 · 重力下落、触地反弹衰减 0.55</p>
    </div>
  );
}
