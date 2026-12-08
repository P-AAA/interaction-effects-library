import { useState } from 'react';
import { motion } from 'framer-motion';

const SWATCHES = ['#0ea5e9', '#22c55e', '#f59e0b', '#ef4444', '#8b5cf6', '#ec4899'];

/**
 * 颜色选择输入框
 * 选中色环以弹簧滑到新色块，预览区颜色平滑过渡
 */
export default function ColorSwatchInput() {
  const [color, setColor] = useState(SWATCHES[0]);

  return (
    <div className="flex h-full flex-col items-center justify-center gap-4 px-4">
      <motion.div
        animate={{ backgroundColor: color }}
        transition={{ duration: 0.3, ease: 'easeOut' }}
        className="flex h-16 w-full max-w-xs items-center justify-between rounded-xl px-4 text-sm font-semibold text-white shadow-sm"
      >
        <span>当前颜色</span>
        <span className="rounded-md bg-black/20 px-2 py-1 font-mono text-xs uppercase">{color}</span>
      </motion.div>
      <div className="flex items-center gap-3">
        {SWATCHES.map((c) => (
          <button
            key={c}
            type="button"
            aria-label={'选择颜色 ' + c}
            onClick={() => setColor(c)}
            className="relative h-9 w-9 rounded-full transition-transform duration-150 hover:scale-110 active:scale-90"
            style={{ backgroundColor: c }}
          >
            {color === c && (
              <motion.span
                layoutId="swatch-ring"
                transition={{ type: 'spring', stiffness: 400, damping: 28 }}
                className="absolute -inset-1.5 rounded-full border-2 border-neutral-900"
              />
            )}
          </button>
        ))}
      </div>
      <p className="text-xs text-neutral-500">点一个色块，黑色圆环以 spring(stiffness:400, damping:28) 滑过去</p>
    </div>
  );
}
