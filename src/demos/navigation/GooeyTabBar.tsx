import { useRef, useState } from 'react';

/**
 * 液态胶囊标签页
 * SVG goo 滤镜让选中胶囊像液滴一样拉伸滑向新标签，后面拖着一颗小液滴
 * 主胶囊 600ms、尾滴延迟 90ms，cubic-bezier(0.22,1,0.36,1)
 */
const TABS = ['推荐', '视频', '文章', '直播'];

export default function GooeyTabBar() {
  const [active, setActive] = useState(0);
  const refs = useRef<(HTMLButtonElement | null)[]>([]);
  const [geo, setGeo] = useState({ left: 4, width: 72 });

  const select = (i: number) => {
    const el = refs.current[i];
    if (el) setGeo({ left: el.offsetLeft, width: el.offsetWidth });
    setActive(i);
  };

  return (
    <div className="flex h-full flex-col items-center justify-center gap-3">
      <svg width="0" height="0" aria-hidden="true" className="absolute">
        <defs>
          <filter id="goo-nav">
            <feGaussianBlur in="SourceGraphic" stdDeviation="6" result="blur" />
            <feColorMatrix in="blur" values="1 0 0 0 0  0 1 0 0 0  0 0 1 0 0  0 0 0 22 -10" />
          </filter>
        </defs>
      </svg>
      <div className="relative flex rounded-full bg-neutral-100 p-1">
        <div
          className="absolute top-1 bottom-1 rounded-full bg-neutral-900 transition-all duration-[600ms] ease-[cubic-bezier(0.22,1,0.36,1)]"
          style={{ left: geo.left, width: geo.width, filter: 'url(#goo-nav)' }}
        />
        <div
          className="absolute top-1/2 h-6 w-6 -translate-y-1/2 rounded-full bg-neutral-900 transition-all duration-[600ms] ease-[cubic-bezier(0.22,1,0.36,1)]"
          style={{
            left: geo.left + geo.width / 2 - 12,
            filter: 'url(#goo-nav)',
            transitionDelay: '90ms',
          }}
        />
        {TABS.map((label, i) => (
          <button
            key={label}
            type="button"
            ref={(el) => {
              refs.current[i] = el;
            }}
            onClick={() => select(i)}
            className={`relative z-10 rounded-full px-5 py-2 text-sm font-medium transition-colors duration-300 ${
              active === i ? 'text-white' : 'text-neutral-500 hover:text-neutral-900'
            }`}
          >
            {label}
          </button>
        ))}
      </div>
      <p className="text-xs text-neutral-500">液滴拉伸滑向选中项 · 尾滴延迟 90ms · 600ms</p>
    </div>
  );
}
