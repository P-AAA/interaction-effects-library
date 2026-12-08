import { useState } from 'react';
import { motion } from 'framer-motion';

const OPTS = ['日', '周', '月'];

/**
 * 分段导航
 * 点击分段选项，白色滑块以弹簧滑到选中段，下方数值随之变化
 */
export default function SegmentedNav() {
  const [active, setActive] = useState(0);
  const values = ['今日新增 128', '本周新增 842', '本月新增 3,214'];
  return (
    <div className="flex h-full flex-col items-center justify-center gap-4">
      <div className="flex rounded-full bg-neutral-200/70 p-1">
        {OPTS.map((o, i) => (
          <button
            key={o}
            type="button"
            onClick={() => setActive(i)}
            className={
              'relative rounded-full px-6 py-2 text-sm font-medium transition-colors ' +
              (active === i ? 'text-neutral-900' : 'text-neutral-500 hover:text-neutral-800')
            }
          >
            {active === i && (
              <motion.span layoutId="segmented-nav-thumb" transition={{ type: 'spring', stiffness: 500, damping: 35 }} className="absolute inset-0 rounded-full bg-white shadow" />
            )}
            <span className="relative">{o}</span>
          </button>
        ))}
      </div>
      <motion.p
        key={active}
        initial={{ opacity: 0, y: 6 }}
        animate={{ opacity: 1, y: 0 }}
        className="text-sm text-neutral-600"
      >
        {values[active]}
      </motion.p>
    </div>
  );
}
