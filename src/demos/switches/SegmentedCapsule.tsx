import { useState } from 'react';
import { motion } from 'framer-motion';

const OPTIONS = ['全部', '进行中', '已完成'];

/**
 * 分段胶囊
 * 点击选项，深色胶囊指示器用弹簧滑动到选中项
 */
export default function SegmentedCapsule() {
  const [active, setActive] = useState(0);
  return (
    <div className="flex h-full flex-col items-center justify-center gap-4">
      <div className="flex rounded-full bg-neutral-200/80 p-1">
        {OPTIONS.map((label, i) => (
          <button
            key={label}
            type="button"
            onClick={() => setActive(i)}
            className="relative rounded-full px-5 py-2 text-sm font-medium outline-none focus-visible:ring-2 focus-visible:ring-sky-500"
          >
            {active === i && (
              <motion.span
                layoutId="segmented-capsule-pill"
                className="absolute inset-0 rounded-full bg-neutral-900 shadow"
                transition={{ type: 'spring', stiffness: 500, damping: 35 }}
              />
            )}
            <span className={'relative ' + (active === i ? 'text-white' : 'text-neutral-600')}>
              {label}
            </span>
          </button>
        ))}
      </div>
      <p className="text-xs text-neutral-500">
        当前筛选：{OPTIONS[active]} · 胶囊指示器弹簧滑动切换
      </p>
    </div>
  );
}
