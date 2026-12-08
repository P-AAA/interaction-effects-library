import { useState } from 'react';

/**
 * 下划线生长导航
 * 悬停导航项时 2px 下划线从中心向两侧生长：scaleX(0)→scaleX(1) 用时 250ms，
 * cubic-bezier(0.22,1,0.36,1)；点击固定到选中项
 */
const LINKS = ['首页', '产品', '定价', '关于'];

export default function NavUnderlineGrow() {
  const [active, setActive] = useState(0);

  return (
    <div className="flex h-full flex-col items-center justify-center gap-3">
      <nav className="flex gap-7 border-b border-neutral-200 pb-0">
        {LINKS.map((label, i) => (
          <button
            key={label}
            type="button"
            onClick={() => setActive(i)}
            className={`group relative pb-2.5 text-sm transition-colors duration-200 ${
              active === i ? 'font-semibold text-neutral-900' : 'text-neutral-500 hover:text-neutral-900'
            }`}
          >
            {label}
            <span
              className={`absolute bottom-0 left-0 h-0.5 w-full origin-center rounded-full bg-sky-500 transition-transform duration-[250ms] ease-[cubic-bezier(0.22,1,0.36,1)] ${
                active === i ? 'scale-x-100' : 'scale-x-0 group-hover:scale-x-100'
              }`}
            />
          </button>
        ))}
      </nav>
      <p className="text-xs text-neutral-500">悬停下划线从中心向两侧生长 · 250ms · 点击固定</p>
    </div>
  );
}
