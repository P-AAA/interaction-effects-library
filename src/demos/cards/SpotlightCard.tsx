import { useRef, useState } from 'react';
import type { MouseEvent } from 'react';

/**
 * 聚光灯卡片
 * 鼠标在卡片上移动时，一束 220px 半径的聚光跟随光标照亮经过区域，
 * 移出后 200ms 内淡出
 */
export default function SpotlightCard() {
  const ref = useRef<HTMLDivElement>(null);
  const [pos, setPos] = useState({ x: -200, y: -200, on: false });

  const onMove = (e: MouseEvent<HTMLDivElement>) => {
    const r = ref.current?.getBoundingClientRect();
    if (!r) return;
    setPos({ x: e.clientX - r.left, y: e.clientY - r.top, on: true });
  };

  return (
    <div className="flex h-full items-center justify-center">
      <div
        ref={ref}
        onMouseMove={onMove}
        onMouseLeave={() => setPos((p) => ({ ...p, on: false }))}
        className="relative w-72 overflow-hidden rounded-2xl border border-neutral-800 bg-neutral-900 p-5 text-white"
      >
        <div
          className="pointer-events-none absolute inset-0 transition-opacity duration-200"
          style={{
            opacity: pos.on ? 1 : 0,
            background: 'radial-gradient(220px circle at ' + pos.x + 'px ' + pos.y + 'px, rgba(56,189,248,.25), transparent 70%)',
          }}
        />
        <p className="relative text-sm font-semibold">聚光灯卡片</p>
        <p className="relative mt-2 text-xs leading-5 text-neutral-400">
          鼠标移到卡片上，聚光跟随光标移动，照亮经过的区域；移出后 200ms 淡出。
        </p>
        <div className="relative mt-4 flex gap-2">
          <span className="rounded-full border border-neutral-700 px-3 py-1 text-[11px]">悬停</span>
          <span className="rounded-full border border-neutral-700 px-3 py-1 text-[11px]">跟随</span>
          <span className="rounded-full border border-neutral-700 px-3 py-1 text-[11px]">半径 220px</span>
        </div>
      </div>
    </div>
  );
}
