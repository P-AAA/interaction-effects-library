import { useState } from 'react';
import type { UIEvent } from 'react';

const LINES = Array.from({ length: 24 }, (_, i) => '第 ' + (i + 1) + ' 行 · 滚动这段文字，顶部进度条会实时跟随');

/**
 * 滚动进度条
 * 容器内滚动时，顶部 3px 进度条宽度按 scrollTop / (scrollHeight - clientHeight)
 * 实时变化，transition 80ms linear 平滑跟随
 */
export default function ScrollProgress() {
  const [p, setP] = useState(0);
  const onScroll = (e: UIEvent<HTMLDivElement>) => {
    const el = e.currentTarget;
    const max = el.scrollHeight - el.clientHeight;
    setP(max > 0 ? el.scrollTop / max : 0);
  };
  return (
    <div className="relative flex h-full flex-col overflow-hidden rounded-xl bg-white">
      <div className="absolute inset-x-0 top-0 z-10 h-[3px] bg-neutral-100">
        <div
          className="h-full bg-sky-500 transition-[width] duration-75 ease-linear"
          style={{ width: p * 100 + '%' }}
        />
      </div>
      <div
        onScroll={onScroll}
        className="h-full overflow-y-auto px-4 pb-3 pt-4 text-[13px] leading-7 text-neutral-600"
      >
        {LINES.map((l) => (
          <p key={l}>{l}</p>
        ))}
      </div>
      <p className="absolute bottom-2 right-3 rounded-full bg-neutral-900/80 px-2 py-0.5 text-[11px] text-white">
        {Math.round(p * 100)}%
      </p>
    </div>
  );
}
