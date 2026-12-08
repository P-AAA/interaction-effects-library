import { useRef } from 'react';

const ITEMS = [
  { id: 1, label: '晨光咖啡', color: 'bg-amber-400' },
  { id: 2, label: '城市骑行', color: 'bg-sky-400' },
  { id: 3, label: '山间民宿', color: 'bg-emerald-400' },
  { id: 4, label: '海岛度假', color: 'bg-rose-400' },
  { id: 5, label: '雪山徒步', color: 'bg-slate-400' },
  { id: 6, label: '夜市漫步', color: 'bg-violet-400' },
];

/**
 * 横向滚动卡片组
 * 横向滚动条按 scroll-snap 逐张吸附；点左右箭头每次平滑滚动一张卡片宽度（176px）
 */
export default function HorizontalScrollCards() {
  const ref = useRef<HTMLDivElement>(null);
  const scrollBy = (dir: number) => ref.current?.scrollBy({ left: dir * 176, behavior: 'smooth' });

  return (
    <div className="flex h-full flex-col items-center justify-center gap-3">
      <div ref={ref} className="flex w-72 snap-x snap-mandatory gap-3 overflow-x-auto scroll-smooth pb-1 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden">
        {ITEMS.map((item) => (
          <div key={item.id} className="w-40 shrink-0 snap-start rounded-2xl border border-neutral-200 bg-white p-4 shadow-sm">
            <span className={'flex h-12 w-12 items-center justify-center rounded-xl text-xl text-white ' + item.color}>✦</span>
            <p className="mt-3 text-sm font-semibold">{item.label}</p>
            <p className="mt-1 text-xs text-neutral-400">第 {item.id} 张卡片</p>
          </div>
        ))}
      </div>
      <div className="flex items-center gap-3 text-xs text-neutral-500">
        <button type="button" onClick={() => scrollBy(-1)} className="rounded-full border border-neutral-300 bg-white px-3 py-1.5 hover:bg-neutral-50">‹ 上一张</button>
        <span>左右滑动或点箭头 · 逐张吸附</span>
        <button type="button" onClick={() => scrollBy(1)} className="rounded-full border border-neutral-300 bg-white px-3 py-1.5 hover:bg-neutral-50">下一张 ›</button>
      </div>
    </div>
  );
}
