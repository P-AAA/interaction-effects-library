import { useState } from 'react';
import { motion } from 'framer-motion';

const CRUMBS = ['首页', '工作台', '项目', '交互效果库'];

/**
 * 面包屑滑动
 * 悬停时指示胶囊以 spring(stiffness:500, damping:35) 在 200ms 内滑到该项下方；
 * 点击把该项设为当前层级，颜色加深
 */
export default function BreadcrumbSlide() {
  const [hover, setHover] = useState<number | null>(null);
  const [active, setActive] = useState(3);
  return (
    <div className="flex h-full flex-col items-center justify-center gap-3">
      <nav
        className="flex items-center gap-1 rounded-full bg-white px-2 py-1.5 shadow-md ring-1 ring-neutral-200"
        onMouseLeave={() => setHover(null)}
      >
        {CRUMBS.map((c, i) => (
          <span key={c} className="flex items-center">
            <button
              type="button"
              onMouseEnter={() => setHover(i)}
              onClick={() => setActive(i)}
              className={
                'relative rounded-full px-3 py-1.5 text-sm transition-colors ' +
                (active === i ? 'font-semibold text-neutral-900' : 'text-neutral-500 hover:text-neutral-900')
              }
            >
              {hover === i && (
                <motion.span
                  layoutId="crumb-slide"
                  transition={{ type: 'spring', stiffness: 500, damping: 35 }}
                  className="absolute inset-0 rounded-full bg-neutral-100"
                />
              )}
              <span className="relative">{c}</span>
            </button>
            {i < CRUMBS.length - 1 && <span className="px-0.5 text-neutral-300">›</span>}
          </span>
        ))}
      </nav>
      <p className="text-xs text-neutral-500">
        当前层级：{CRUMBS[active]} · 悬停滑动指示
      </p>
    </div>
  );
}
