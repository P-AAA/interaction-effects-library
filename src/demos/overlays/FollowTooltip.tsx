import { useRef, useState } from 'react';

/**
 * 跟随提示
 * 悬停色块时提示气泡出现，并实时跟随鼠标移动（带 80ms 滞后平滑）；
 * 离开色块后气泡淡出
 */
export default function FollowTooltip() {
  const ref = useRef<HTMLDivElement>(null);
  const [pos, setPos] = useState<{ x: number; y: number } | null>(null);
  const [label, setLabel] = useState('');

  const move = (e: React.MouseEvent<HTMLDivElement>, name: string) => {
    const r = ref.current?.getBoundingClientRect();
    if (!r) return;
    setLabel(name);
    setPos({ x: e.clientX - r.left, y: e.clientY - r.top });
  };

  const blocks = [
    { name: '日落海岸 · 2026-11-02', cls: 'from-amber-400 to-rose-500' },
    { name: '森林晨雾 · 2026-10-18', cls: 'from-emerald-400 to-sky-600' },
    { name: '粉色晚霞 · 2026-09-30', cls: 'from-pink-300 to-indigo-500' },
  ];

  return (
    <div className="relative h-full w-full overflow-hidden">
      <div ref={ref} className="flex h-full flex-col items-center justify-center gap-3">
        <div className="flex gap-2">
          {blocks.map((b) => (
            <div
              key={b.name}
              onMouseMove={(e) => move(e, b.name)}
              onMouseLeave={() => setPos(null)}
              className={'h-24 w-20 cursor-pointer rounded-xl bg-gradient-to-br ' + b.cls}
            />
          ))}
        </div>
        <p className="text-xs text-neutral-500">悬停色块，提示气泡跟随鼠标</p>
        {pos && (
          <div
            className="pointer-events-none absolute z-10 whitespace-nowrap rounded-lg bg-neutral-900 px-2.5 py-1.5 text-[11px] text-white shadow-lg transition-[left,top] duration-75"
            style={{ left: pos.x + 14, top: pos.y - 14 }}
          >
            {label}
          </div>
        )}
      </div>
    </div>
  );
}
