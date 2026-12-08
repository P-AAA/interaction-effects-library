import { useRef, useState } from 'react';

const SECTIONS = [
  { id: 'intro', title: '介绍', body: '产品介绍：轻量、快速、易上手。' },
  { id: 'feature', title: '功能', body: '核心功能：导航、筛选、搜索与收藏。' },
  { id: 'price', title: '价格', body: '价格方案：免费版与专业版任选。' },
  { id: 'faq', title: '问答', body: '常见问题：支持随时取消订阅。' },
];

/**
 * 滚动侦测导航
 * 滚动内容区时左侧导航自动高亮当前章节，点击章节平滑滚动定位
 */
export default function ScrollSpyNav() {
  const [active, setActive] = useState(0);
  const refs = useRef<(HTMLDivElement | null)[]>([]);
  const boxRef = useRef<HTMLDivElement>(null);
  const onScroll = () => {
    const box = boxRef.current;
    if (!box) return;
    let best = 0;
    refs.current.forEach((el, i) => {
      if (el && el.offsetTop - box.scrollTop <= 20) best = i;
    });
    setActive(best);
  };
  const jump = (i: number) => {
    setActive(i);
    boxRef.current?.scrollTo({ top: refs.current[i]?.offsetTop ?? 0, behavior: 'smooth' });
  };
  return (
    <div className="flex h-full gap-3">
      <nav className="flex w-20 shrink-0 flex-col gap-1">
        {SECTIONS.map((s, i) => (
          <button
            key={s.id}
            type="button"
            onClick={() => jump(i)}
            className={
              'rounded-lg px-2 py-2 text-left text-xs transition-all ' +
              (active === i ? 'bg-neutral-900 font-semibold text-white' : 'text-neutral-500 hover:bg-neutral-100')
            }
          >
            {s.title}
          </button>
        ))}
      </nav>
      <div ref={boxRef} onScroll={onScroll} className="flex-1 overflow-y-auto rounded-xl border border-neutral-200 bg-white p-3">
        {SECTIONS.map((s, i) => (
          <div
            key={s.id}
            ref={(el) => {
              refs.current[i] = el;
            }}
            className="mb-3 rounded-lg bg-neutral-50 p-3"
          >
            <p className="text-sm font-semibold text-neutral-800">{s.title}</p>
            <p className="mt-1 text-xs leading-5 text-neutral-500">{s.body}</p>
            <p className="mt-1 text-xs leading-5 text-neutral-400">补充内容行 · 补充内容行 · 补充内容行</p>
          </div>
        ))}
      </div>
    </div>
  );
}
