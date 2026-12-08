import { useRef, useState } from 'react';

/**
 * 放大图标导航
 * macOS Dock 式放大：指针靠近时图标按距离放大，中心处放大到 1.6 倍，
 * 80px 外恢复 1 倍；缩放跟随指针移动实时计算，过渡 120ms linear
 */
const ICONS = ['⌂', '▦', '✉', '◍', '⚙'];

export default function DockMagnifyNav() {
  const [scales, setScales] = useState<number[]>(ICONS.map(() => 1));
  const refs = useRef<(HTMLButtonElement | null)[]>([]);

  const onMove = (e: React.MouseEvent) => {
    setScales(
      ICONS.map((_, i) => {
        const el = refs.current[i];
        if (!el) return 1;
        const r = el.getBoundingClientRect();
        const d = Math.abs(e.clientX - (r.left + r.width / 2));
        const t = Math.max(0, 1 - d / 80);
        return 1 + 0.6 * t;
      }),
    );
  };

  return (
    <div className="flex h-full flex-col items-center justify-center gap-3">
      <div
        className="flex items-end gap-2 rounded-3xl bg-neutral-900/90 px-4 pt-3 pb-2 shadow-xl backdrop-blur"
        onMouseMove={onMove}
        onMouseLeave={() => setScales(ICONS.map(() => 1))}
      >
        {ICONS.map((icon, i) => (
          <button
            key={icon}
            type="button"
            aria-label={`图标 ${i + 1}`}
            ref={(el) => {
              refs.current[i] = el;
            }}
            style={{ transform: `scale(${scales[i]})`, transitionDuration: '120ms' }}
            className="flex h-11 w-11 items-center justify-center rounded-2xl bg-white/10 text-xl text-white transition-transform duration-100 ease-linear hover:bg-white/20"
          >
            {icon}
          </button>
        ))}
      </div>
      <p className="text-xs text-neutral-500">指针靠近图标放大至 1.6 倍 · 80px 外恢复原大</p>
    </div>
  );
}
