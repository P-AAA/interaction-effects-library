import { useEffect, useRef, useState } from 'react';

/**
 * 拖拽横向滚动：拖动横向卡片带，松手按速度惯性滑行并吸附到最近卡片
 */
export default function DragScrollCarousel() {
  const cards = ['🌄 山川', '🌊 海洋', '🌲 森林', '🏜️ 沙漠', '❄️ 雪原', '🌋 火山'];
  const [x, setX] = useState(0);
  const [snapping, setSnapping] = useState(false);
  const state = useRef({ sx: 0, bx: 0, v: 0, last: 0, t: 0, dragging: false });
  const raf = useRef(0);

  useEffect(() => () => cancelAnimationFrame(raf.current), []);

  const onDown = (e: React.PointerEvent) => {
    e.currentTarget.setPointerCapture(e.pointerId);
    cancelAnimationFrame(raf.current);
    setSnapping(false);
    state.current = { sx: e.clientX, bx: x, v: 0, last: e.clientX, t: performance.now(), dragging: true };
  };
  const onMove = (e: React.PointerEvent) => {
    const s = state.current;
    if (!s.dragging) return;
    const now = performance.now();
    s.v = (e.clientX - s.last) / Math.max(1, now - s.t);
    s.last = e.clientX;
    s.t = now;
    setX(Math.max(-320, Math.min(0, s.bx + (e.clientX - s.sx))));
  };
  const onUp = () => {
    const s = state.current;
    s.dragging = false;
    let pos = x;
    let v = s.v * 16;
    const step = () => {
      v *= 0.94;
      pos += v;
      if (pos > 0) {
        pos = 0;
        v = 0;
      }
      if (pos < -320) {
        pos = -320;
        v = 0;
      }
      setX(pos);
      if (Math.abs(v) > 0.5) raf.current = requestAnimationFrame(step);
      else {
        const snap = Math.round(pos / 80) * 80;
        setSnapping(true);
        setX(snap);
      }
    };
    raf.current = requestAnimationFrame(step);
  };

  return (
    <div className="flex h-full flex-col items-center justify-center gap-3">
      <div
        onPointerDown={onDown}
        onPointerMove={onMove}
        onPointerUp={onUp}
        className="h-32 w-full max-w-xs cursor-grab touch-none select-none overflow-hidden rounded-2xl bg-neutral-100 ring-1 ring-neutral-200 active:cursor-grabbing"
      >
        <div
          className="flex h-full gap-2 px-2 py-3"
          style={{ transform: `translateX(${x}px)`, transition: snapping ? 'transform 250ms cubic-bezier(.34,1.56,.64,1)' : 'none' }}
        >
          {cards.map((c, i) => (
            <div key={c} className={`flex h-full w-20 shrink-0 flex-col items-center justify-center rounded-xl text-sm font-bold text-white ${['bg-sky-500', 'bg-teal-500', 'bg-emerald-500', 'bg-amber-500', 'bg-slate-500', 'bg-rose-500'][i]}`}>
              {c}
            </div>
          ))}
        </div>
      </div>
      <p className="text-xs text-neutral-500">拖动卡片带 · 松手惯性滑行（摩擦 0.94）· 吸附到最近卡片</p>
    </div>
  );
}
