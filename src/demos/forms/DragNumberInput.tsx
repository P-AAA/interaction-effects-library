import { useRef, useState } from 'react';

/**
 * 拖拽数字输入框
 * 按住数字左右拖动 scrub 数值，拖得越快数值跳得越快
 */
export default function DragNumberInput() {
  const [value, setValue] = useState(24);
  const [dragging, setDragging] = useState(false);
  const [velocity, setVelocity] = useState(0);
  const dragRef = useRef<{ startX: number; startValue: number; lastX: number; lastT: number } | null>(null);

  function onPointerDown(e: React.PointerEvent<HTMLDivElement>) {
    (e.target as HTMLElement).setPointerCapture(e.pointerId);
    dragRef.current = { startX: e.clientX, startValue: value, lastX: e.clientX, lastT: performance.now() };
    setDragging(true);
  }

  function onPointerMove(e: React.PointerEvent<HTMLDivElement>) {
    const d = dragRef.current;
    if (!d) return;
    const dx = e.clientX - d.startX;
    const now = performance.now();
    const dt = Math.max(1, now - d.lastT);
    setVelocity(Math.round(((e.clientX - d.lastX) / dt) * 100) / 100);
    d.lastX = e.clientX;
    d.lastT = now;
    setValue(Math.max(0, Math.min(999, Math.round(d.startValue + dx / 2))));
  }

  function onPointerUp() {
    dragRef.current = null;
    setDragging(false);
    setVelocity(0);
  }

  return (
    <div className="flex h-full flex-col items-center justify-center gap-3 px-4">
      <div
        onPointerDown={onPointerDown}
        onPointerMove={onPointerMove}
        onPointerUp={onPointerUp}
        className={
          'cursor-ew-resize select-none rounded-xl border px-6 py-4 text-center transition-all duration-150 ' +
          (dragging ? 'scale-[1.03] border-sky-500 bg-sky-50 shadow-[0_0_0_3px_rgba(14,165,233,0.2)]' : 'border-neutral-300 bg-white')
        }
      >
        <span className="text-4xl font-bold tabular-nums text-neutral-900">{value}</span>
        <span className="ml-1 text-xs text-neutral-400">px</span>
      </div>
      <p className="text-xs text-neutral-500">
        {dragging ? '拖动中 · 速度 ' + velocity + ' px/ms，每 2px 改 1 单位' : '按住数字左右拖动 scrub 数值'}
      </p>
    </div>
  );
}
