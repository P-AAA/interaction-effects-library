import { useRef, useState } from 'react';

/**
 * 磁吸导航
 * 悬停时导航项被光标轻微吸附：按指针与项中心的横向偏移 ×0.3 平移，
 * 离开后 300ms 以 cubic-bezier(0.22,1,0.36,1) 回弹原位
 */
const ITEMS = ['首页', '发现', '消息', '我的'];

export default function MagneticNav() {
  const [active, setActive] = useState(0);
  const [offsets, setOffsets] = useState<number[]>(ITEMS.map(() => 0));
  const refs = useRef<(HTMLButtonElement | null)[]>([]);

  const onMove = (i: number) => (e: React.MouseEvent) => {
    const el = refs.current[i];
    if (!el) return;
    const r = el.getBoundingClientRect();
    const dx = e.clientX - (r.left + r.width / 2);
    setOffsets((prev) => prev.map((v, j) => (j === i ? dx * 0.3 : v)));
  };

  const onLeave = () => setOffsets(ITEMS.map(() => 0));

  return (
    <div className="flex h-full flex-col items-center justify-center gap-3">
      <nav
        className="flex gap-1 rounded-full bg-neutral-900 p-1.5 shadow-lg"
        onMouseLeave={onLeave}
      >
        {ITEMS.map((label, i) => (
          <button
            key={label}
            type="button"
            ref={(el) => {
              refs.current[i] = el;
            }}
            onMouseMove={onMove(i)}
            onClick={() => setActive(i)}
            style={{ transform: `translateX(${offsets[i]}px)` }}
            className={`rounded-full px-5 py-2 text-sm font-medium transition-colors duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] ${
              active === i ? 'bg-white text-neutral-900' : 'text-neutral-400 hover:text-white'
            }`}
          >
            {label}
          </button>
        ))}
      </nav>
      <p className="text-xs text-neutral-500">悬停吸附 · 离开回弹 · 当前：{ITEMS[active]} · 300ms</p>
    </div>
  );
}
