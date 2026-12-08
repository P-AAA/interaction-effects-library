import { useRef, useState } from 'react';
import type { MouseEvent } from 'react';

const SWATCHES = ['#f87171', '#fbbf24', '#34d399', '#60a5fa', '#a78bfa', '#f472b6'];

/**
 * 液态放大镜
 * 鼠标移到卡片上出现直径 112px 的圆形透镜，跟随光标移动，
 * 透镜内是 2 倍放大的同内容副本，移出后透镜消失
 */
export default function LiquidMagnifier() {
  const ref = useRef<HTMLDivElement>(null);
  const [pos, setPos] = useState({ x: 0, y: 0, on: false });

  const onMove = (e: MouseEvent<HTMLDivElement>) => {
    const r = ref.current?.getBoundingClientRect();
    if (!r) return;
    setPos({ x: e.clientX - r.left, y: e.clientY - r.top, on: true });
  };

  const content = (
    <div className="flex h-full w-full flex-col gap-2 p-4">
      <p className="text-sm font-bold text-neutral-800">液态放大镜</p>
      <p className="text-[11px] leading-4 text-neutral-500">把鼠标移到卡片上，圆形透镜会跟随光标，把经过的文字和色块放大 2 倍。</p>
      <div className="mt-1 grid grid-cols-6 gap-1.5">
        {SWATCHES.map((c) => (
          <span key={c} className="h-6 rounded" style={{ background: c }} />
        ))}
      </div>
      <p className="text-[11px] text-neutral-400">Aa 字体 12px → 放大后 24px</p>
    </div>
  );

  return (
    <div className="flex h-full items-center justify-center">
      <div
        ref={ref}
        onMouseMove={onMove}
        onMouseLeave={() => setPos((p) => ({ ...p, on: false }))}
        className="relative h-48 w-72 cursor-none overflow-hidden rounded-2xl border border-neutral-200 bg-white shadow-lg"
      >
        <div className="absolute inset-0">{content}</div>
        {pos.on && (
          <div
            className="pointer-events-none absolute z-10 h-28 w-28 overflow-hidden rounded-full border-2 border-white shadow-xl"
            style={{ left: pos.x, top: pos.y, transform: 'translate(-50%, -50%)' }}
          >
            <div
              className="absolute"
              style={{ width: 288, height: 192, left: 56 - pos.x * 2, top: 56 - pos.y * 2, transform: 'scale(2)', transformOrigin: '0 0' }}
            >
              {content}
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
