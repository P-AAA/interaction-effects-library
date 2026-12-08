import { useRef, useState } from 'react';

/**
 * 标签页手势滑动
 * 在内容区左右滑动切换标签：滑动超过 60px 触发，内容 300ms 内
 * 以 cubic-bezier(0.22,1,0.36,1) 横向滑走、新内容从同向滑入；也可点标签切换
 */
const TABS = [
  { label: '推荐', color: 'bg-sky-100 text-sky-700', text: '推荐内容' },
  { label: '视频', color: 'bg-violet-100 text-violet-700', text: '视频内容' },
  { label: '文章', color: 'bg-rose-100 text-rose-700', text: '文章内容' },
];

export default function TabSwipeGesture() {
  const [active, setActive] = useState(0);
  const [dir, setDir] = useState<1 | -1>(1);
  const startX = useRef<number | null>(null);

  const go = (next: number, d: 1 | -1) => {
    if (next < 0 || next >= TABS.length || next === active) return;
    setDir(d);
    setActive(next);
  };

  const onDown = (e: React.PointerEvent) => {
    startX.current = e.clientX;
  };
  const onUp = (e: React.PointerEvent) => {
    if (startX.current === null) return;
    const dx = e.clientX - startX.current;
    startX.current = null;
    if (dx < -60) go(active + 1, 1);
    else if (dx > 60) go(active - 1, -1);
  };

  return (
    <div className="flex h-full flex-col items-center justify-center gap-3">
      <style>{`.tab-swipe-in { animation: tab-swipe-in-anim 300ms cubic-bezier(0.22,1,0.36,1) both; } @keyframes tab-swipe-in-anim { from { opacity: 0; transform: translateX(var(--swipe-from, 24px)); } to { opacity: 1; transform: translateX(0); } }`}</style>
      <div className="w-72">
        <div className="flex gap-1 rounded-full bg-neutral-100 p-1">
          {TABS.map((tab, i) => (
            <button
              key={tab.label}
              type="button"
              onClick={() => go(i, i > active ? 1 : -1)}
              className={`flex-1 rounded-full px-4 py-2 text-sm font-medium transition-colors duration-200 ${
                active === i ? 'bg-neutral-900 text-white' : 'text-neutral-500 hover:text-neutral-900'
              }`}
            >
              {tab.label}
            </button>
          ))}
        </div>
        <div
          onPointerDown={onDown}
          onPointerUp={onUp}
          className={`mt-3 grid h-24 cursor-grab touch-none place-items-center rounded-xl text-sm font-medium select-none ${TABS[active].color}`}
        >
          <div
            key={active}
            className="tab-swipe-in"
            style={{ ['--swipe-from' as string]: `${dir * 24}px` }}
          >
            {TABS[active].text} · 左右滑动切换
          </div>
        </div>
        <div className="mt-2 flex justify-center gap-1.5">
          {TABS.map((tab, i) => (
            <span
              key={tab.label}
              className={`h-1.5 rounded-full transition-all duration-300 ${active === i ? 'w-5 bg-neutral-900' : 'w-1.5 bg-neutral-300'}`}
            />
          ))}
        </div>
      </div>
      <p className="text-xs text-neutral-500">滑动超过 60px 切换 · 新内容 300ms 滑入</p>
    </div>
  );
}
