import { useRef, useState } from 'react';
import type { MouseEvent } from 'react';

const ICONS = [
  { label: '访达', glyph: '⌘', bg: 'bg-gradient-to-b from-sky-400 to-blue-600' },
  { label: '音乐', glyph: '♪', bg: 'bg-gradient-to-b from-rose-400 to-red-500' },
  { label: '邮件', glyph: '✉', bg: 'bg-gradient-to-b from-sky-300 to-sky-500' },
  { label: '照片', glyph: '◍', bg: 'bg-gradient-to-b from-amber-300 to-orange-500' },
  { label: '备忘', glyph: '✎', bg: 'bg-gradient-to-b from-yellow-300 to-amber-500' },
  { label: '设置', glyph: '⚙', bg: 'bg-gradient-to-b from-neutral-400 to-neutral-600' },
];

/**
 * 液态玻璃 Dock
 * 光标 60px 内的图标按余弦衰减放大，最大 scale(1.6) 并上浮 12px；
 * 离开 150ms 内 ease-out 回到 scale(1)；容器 backdrop-blur(20px) 液态玻璃
 */
export default function LiquidGlassDock() {
  const [scales, setScales] = useState<number[]>(ICONS.map(() => 1));
  const [active, setActive] = useState<number | null>(null);
  const refs = useRef<(HTMLButtonElement | null)[]>([]);

  const onMove = (e: MouseEvent<HTMLDivElement>) => {
    const x = e.clientX;
    setScales(
      ICONS.map((_, i) => {
        const el = refs.current[i];
        if (!el) return 1;
        const r = el.getBoundingClientRect();
        const d = Math.abs(x - (r.left + r.width / 2));
        if (d > 60) return 1;
        return 1 + 0.6 * Math.cos((d / 60) * (Math.PI / 2));
      }),
    );
  };

  return (
    <div className="relative flex h-full flex-col items-center justify-center gap-3">
      <p className="text-xs text-neutral-500">把鼠标在 Dock 上横向移动，图标会跟随放大</p>
      <div
        className="flex items-end gap-2 rounded-3xl border border-white/70 bg-white/40 px-3 pb-2 pt-3 shadow-xl shadow-blue-900/10 backdrop-blur-xl"
        onMouseMove={onMove}
        onMouseLeave={() => {
          setScales(ICONS.map(() => 1));
          setActive(null);
        }}
      >
        {ICONS.map((icon, i) => (
          <button
            key={icon.label}
            type="button"
            aria-label={icon.label}
            ref={(el) => {
              refs.current[i] = el;
            }}
            onMouseEnter={() => setActive(i)}
            onClick={() => setActive(i)}
            style={{
              transform: `scale(${scales[i]}) translateY(${(-12 * (scales[i] - 1)) / 0.6}px)`,
              transition: 'transform 150ms ease-out',
              transformOrigin: 'bottom center',
            }}
            className={`flex h-11 w-11 items-center justify-center rounded-2xl text-lg text-white shadow-md outline-none focus-visible:ring-2 focus-visible:ring-sky-500 ${icon.bg}`}
          >
            {icon.glyph}
          </button>
        ))}
      </div>
      <p className="h-4 text-xs font-medium text-neutral-600">
        {active !== null ? ICONS[active].label : ' '}
      </p>
    </div>
  );
}
