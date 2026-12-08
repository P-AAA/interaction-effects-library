import { useState } from 'react';
import { motion } from 'framer-motion';

const LINKS = ['首页', '产品', '解决方案', '文档', '关于我们'];

/**
 * 导航下划线
 * 悬停时 2px 蓝色下划线以弹簧滑动跟随鼠标，点击固定到选中项
 */
export default function NavUnderline() {
  const [active, setActive] = useState(0);
  const [hovered, setHovered] = useState<number | null>(null);
  const shown = hovered ?? active;
  return (
    <div className="flex h-full flex-col items-center justify-center gap-3">
      <nav className="flex gap-6 border-b border-neutral-200 pb-0" onMouseLeave={() => setHovered(null)}>
        {LINKS.map((t, i) => (
          <button
            key={t}
            type="button"
            onMouseEnter={() => setHovered(i)}
            onClick={() => setActive(i)}
            className={
              'relative pb-2 text-sm transition-colors ' +
              (shown === i ? 'font-semibold text-neutral-900' : 'text-neutral-500 hover:text-neutral-900')
            }
          >
            {t}
            {shown === i && (
              <motion.span
                layoutId="nav-underline"
                transition={{ type: 'spring', stiffness: 500, damping: 35 }}
                className="absolute inset-x-0 -bottom-px h-0.5 rounded-full bg-sky-500"
              />
            )}
          </button>
        ))}
      </nav>
      <p className="text-xs text-neutral-500">悬停滑动跟随 · 点击固定：{LINKS[active]}</p>
    </div>
  );
}
