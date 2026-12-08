import { useRef, useState } from 'react';

/**
 * 滚动联动标签页
 * 滚动下方内容区时，顶部标签指示随当前可见章节滑动切换；
 * 点击标签则以 scroll-behavior:smooth 在约 400ms 内平滑滚到对应章节
 */
const SECTIONS = [
  { label: '概览', lines: ['概览第 1 行 · 向下滚动，标签指示会联动切换', '概览第 2 行 · 向下滚动，标签指示会联动切换', '概览第 3 行 · 向下滚动，标签指示会联动切换'] },
  { label: '详情', lines: ['详情第 1 行 · 向下滚动，标签指示会联动切换', '详情第 2 行 · 向下滚动，标签指示会联动切换', '详情第 3 行 · 向下滚动，标签指示会联动切换'] },
  { label: '评价', lines: ['评价第 1 行 · 向下滚动，标签指示会联动切换', '评价第 2 行 · 向下滚动，标签指示会联动切换', '评价第 3 行 · 向下滚动，标签指示会联动切换'] },
];

export default function ScrollLinkedTabs() {
  const [active, setActive] = useState(0);
  const boxRef = useRef<HTMLDivElement>(null);
  const secRefs = useRef<(HTMLDivElement | null)[]>([]);

  const onScroll = () => {
    const box = boxRef.current;
    if (!box) return;
    let idx = 0;
    secRefs.current.forEach((el, i) => {
      if (el && el.offsetTop - box.scrollTop <= 60) idx = i;
    });
    setActive(idx);
  };

  const jump = (i: number) => {
    const box = boxRef.current;
    const el = secRefs.current[i];
    if (!box || !el) return;
    box.scrollTo({ top: el.offsetTop, behavior: 'smooth' });
    setActive(i);
  };

  return (
    <div className="flex h-full flex-col items-center justify-center gap-3">
      <div className="w-80 overflow-hidden rounded-xl bg-white shadow-sm ring-1 ring-neutral-200">
        <div className="flex gap-1 border-b border-neutral-100 bg-white p-1.5">
          {SECTIONS.map((s, i) => (
            <button
              key={s.label}
              type="button"
              onClick={() => jump(i)}
              className={`relative flex-1 rounded-lg px-3 py-2 text-sm font-medium transition-colors duration-200 ${
                active === i ? 'text-neutral-900' : 'text-neutral-400 hover:text-neutral-700'
              }`}
            >
              {s.label}
              {active === i && (
                <span className="absolute right-3 bottom-0 left-3 h-0.5 rounded-full bg-sky-500" />
              )}
            </button>
          ))}
        </div>
        <div
          ref={boxRef}
          onScroll={onScroll}
          className="h-36 overflow-y-auto scroll-smooth px-4 py-2 text-[13px] leading-7 text-neutral-600"
        >
          {SECTIONS.map((s, i) => (
            <div
              key={s.label}
              ref={(el) => {
                secRefs.current[i] = el;
              }}
            >
              <p className="font-semibold text-neutral-900">{s.label}</p>
              {s.lines.map((line) => (
                <p key={line}>{line}</p>
              ))}
            </div>
          ))}
        </div>
      </div>
      <p className="text-xs text-neutral-500">滚动内容联动切换标签 · 点击平滑滚动约 400ms</p>
    </div>
  );
}
