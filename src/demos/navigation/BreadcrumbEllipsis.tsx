import { useState } from 'react';

/**
 * 面包屑省略导航
 * 中间层级折叠为 …，点击后被隐藏的两个层级在 200ms 内依次淡入展开，
 * 再点 … 收回；当前层级始终加粗显示
 */
const HIDDEN = ['2024 年', '2025 年'];

export default function BreadcrumbEllipsis() {
  const [expanded, setExpanded] = useState(false);
  const [current, setCurrent] = useState('上半年汇总');

  return (
    <div className="flex h-full flex-col items-center justify-center gap-3">
      <nav className="flex items-center gap-1.5 rounded-full bg-white px-4 py-2 text-sm shadow-sm ring-1 ring-neutral-200">
        <button type="button" onClick={() => setCurrent('首页')} className="text-neutral-500 hover:text-neutral-900">
          首页
        </button>
        <span className="text-neutral-300">›</span>
        <button
          type="button"
          aria-expanded={expanded}
          onClick={() => setExpanded((v) => !v)}
          className="rounded-md bg-neutral-100 px-2 py-0.5 font-medium text-neutral-700 transition-colors duration-200 hover:bg-neutral-200"
        >
          …
        </button>
        {HIDDEN.map((label, i) => (
          <span
            key={label}
            style={{ transitionDelay: `${i * 60}ms` }}
            className={`flex items-center gap-1.5 transition-all duration-200 ${
              expanded ? 'max-w-24 opacity-100' : 'max-w-0 overflow-hidden opacity-0'
            }`}
          >
            <button
              type="button"
              onClick={() => setCurrent(label)}
              className="whitespace-nowrap text-neutral-500 hover:text-neutral-900"
            >
              {label}
            </button>
            <span className="text-neutral-300">›</span>
          </span>
        ))}
        <span className="text-neutral-300">›</span>
        <button
          type="button"
          onClick={() => setCurrent('2026 年')}
          className="text-neutral-500 hover:text-neutral-900"
        >
          2026 年
        </button>
        <span className="text-neutral-300">›</span>
        <span className="font-semibold text-neutral-900">{current}</span>
      </nav>
      <p className="text-xs text-neutral-500">点 … 展开被折叠的层级 · 依次淡入间隔 60ms · 200ms</p>
    </div>
  );
}
