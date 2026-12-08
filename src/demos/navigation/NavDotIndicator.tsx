import { useState } from 'react';
import { motion } from 'framer-motion';

const PAGES = ['概览', '数据', '报表', '设置'];

/**
 * 导航圆点指示器
 * 点击圆点切换页面，选中圆点拉长为胶囊并变色，页面标题同步切换
 */
export default function NavDotIndicator() {
  const [active, setActive] = useState(0);
  return (
    <div className="flex h-full flex-col items-center justify-center gap-4">
      <div className="flex h-24 w-full max-w-xs items-center justify-center rounded-xl bg-neutral-100 text-sm font-medium text-neutral-700">
        {PAGES[active]}页面
      </div>
      <div className="flex items-center gap-2">
        {PAGES.map((p, i) => (
          <button
            key={p}
            type="button"
            onClick={() => setActive(i)}
            aria-label={p}
            className="grid h-6 place-items-center"
          >
            <motion.span
              animate={active === i ? { width: 24, backgroundColor: '#171717' } : { width: 8, backgroundColor: '#d4d4d4' }}
              transition={{ type: 'spring', stiffness: 500, damping: 30 }}
              className="block h-2 rounded-full"
            />
          </button>
        ))}
      </div>
      <p className="text-xs text-neutral-500">点击圆点切换 · 选中项拉长为胶囊</p>
    </div>
  );
}
