import { useRef, useState } from 'react';

/**
 * 波纹标签页
 * 点击标签时在点击点扩散出一圈涟漪：600ms 内从 scale(0) 放大到覆盖整个标签并淡出，
 * 同时选中态切换，涟漪结束后从 DOM 移除
 */
const TABS = ['推荐', '视频', '文章', '直播'];

type Ripple = { id: number; x: number; y: number; tab: number };

let nextId = 0;

export default function TabRipple() {
  const [active, setActive] = useState(0);
  const [ripples, setRipples] = useState<Ripple[]>([]);
  const refs = useRef<(HTMLButtonElement | null)[]>([]);

  const onClick = (i: number) => (e: React.MouseEvent) => {
    const el = refs.current[i];
    if (!el) return;
    const r = el.getBoundingClientRect();
    const id = ++nextId;
    setRipples((prev) => [...prev, { id, x: e.clientX - r.left, y: e.clientY - r.top, tab: i }]);
    setActive(i);
    window.setTimeout(() => {
      setRipples((prev) => prev.filter((rp) => rp.id !== id));
    }, 600);
  };

  return (
    <div className="flex h-full flex-col items-center justify-center gap-3">
      <style>{`.tab-ripple { animation: tab-ripple-anim 600ms ease-out forwards; } @keyframes tab-ripple-anim { from { transform: translate(-50%, -50%) scale(0); opacity: 0.35; } to { transform: translate(-50%, -50%) scale(1); opacity: 0; } }`}</style>
      <div className="flex gap-1 rounded-full bg-neutral-100 p-1">
        {TABS.map((label, i) => (
          <button
            key={label}
            type="button"
            ref={(el) => {
              refs.current[i] = el;
            }}
            onClick={onClick(i)}
            className={`relative overflow-hidden rounded-full px-5 py-2 text-sm font-medium transition-colors duration-200 ${
              active === i ? 'bg-neutral-900 text-white' : 'text-neutral-500 hover:text-neutral-900'
            }`}
          >
            {ripples
              .filter((rp) => rp.tab === i)
              .map((rp) => (
                <span
                  key={rp.id}
                  className="tab-ripple pointer-events-none absolute h-24 w-24 rounded-full bg-white/40"
                  style={{ left: rp.x, top: rp.y }}
                />
              ))}
            <span className="relative">{label}</span>
          </button>
        ))}
      </div>
      <p className="text-xs text-neutral-500">点击处扩散涟漪 · 600ms 放大淡出</p>
    </div>
  );
}
