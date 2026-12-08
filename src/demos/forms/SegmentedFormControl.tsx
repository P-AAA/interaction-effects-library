import { useState } from 'react';
import { motion } from 'framer-motion';

const OPTIONS = ['日', '周', '月', '年'];

/**
 * 分段选择表单
 * iOS 风格分段选择器，高亮胶囊滑动跟随并自适应每段宽度
 */
export default function SegmentedFormControl() {
  const [selected, setSelected] = useState('周');

  return (
    <div className="flex h-full flex-col items-center justify-center gap-3 px-4">
      <div className="flex rounded-full bg-neutral-200/80 p-1">
        {OPTIONS.map((opt) => (
          <button
            key={opt}
            type="button"
            onClick={() => setSelected(opt)}
            className={
              'relative rounded-full px-5 py-2 text-sm font-medium transition-colors duration-200 ' +
              (selected === opt ? 'text-neutral-900' : 'text-neutral-500 hover:text-neutral-700')
            }
          >
            {selected === opt && (
              <motion.span
                layoutId="segment-pill"
                transition={{ type: 'spring', stiffness: 400, damping: 32 }}
                className="absolute inset-0 rounded-full bg-white shadow"
              />
            )}
            <span className="relative">{opt}视图</span>
          </button>
        ))}
      </div>
      <p className="text-xs text-neutral-500">
        当前按「{selected}」查看 · 胶囊以 spring(stiffness:400, damping:32) 滑到所选段
      </p>
    </div>
  );
}
