import { useRef, useState } from 'react';

/**
 * 拖拽竖向音量条：上下拖动竖条调节音量，松手吸附到最近的 5 刻度
 */
export default function DragVerticalVolume() {
  const [value, setValue] = useState(60);
  const trackRef = useRef<HTMLDivElement>(null);
  const dragging = useRef(false);

  const fromEvent = (clientY: number) => {
    const r = trackRef.current?.getBoundingClientRect();
    if (!r) return 0;
    return Math.round(Math.max(0, Math.min(100, ((r.bottom - clientY) / r.height) * 100)));
  };
  const onDown = (e: React.PointerEvent) => {
    e.currentTarget.setPointerCapture(e.pointerId);
    dragging.current = true;
    setValue(fromEvent(e.clientY));
  };
  const onMove = (e: React.PointerEvent) => {
    if (dragging.current) setValue(fromEvent(e.clientY));
  };
  const onUp = () => {
    dragging.current = false;
    setValue((v) => Math.round(v / 5) * 5);
  };

  return (
    <div className="flex h-full flex-col items-center justify-center gap-3">
      <div className="flex items-end gap-4">
        <div
          ref={trackRef}
          onPointerDown={onDown}
          onPointerMove={onMove}
          onPointerUp={onUp}
          className="relative h-40 w-10 cursor-grab touch-none overflow-hidden rounded-full bg-neutral-100 ring-1 ring-neutral-200 active:cursor-grabbing"
        >
          <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-sky-500 to-cyan-300 transition-[height] duration-100" style={{ height: `${value}%` }} />
          <div className="absolute inset-x-0 bottom-0 flex items-center justify-center pb-1 text-[10px] font-bold text-white">{value}</div>
        </div>
        <div className="flex flex-col items-center gap-1 text-neutral-400">
          <span className="text-lg">🔊</span>
          <span className="text-xs font-bold text-neutral-700">{value}%</span>
          <span className="text-[10px]">音量</span>
        </div>
      </div>
      <p className="text-xs text-neutral-500">上下拖动竖条调音量 · 松手吸附到最近 5 刻度 · 100ms 跟随</p>
    </div>
  );
}
