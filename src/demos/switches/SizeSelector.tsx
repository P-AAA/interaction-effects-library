import { useState } from 'react';
import { motion } from 'framer-motion';

/**
 * 尺码选择器
 * S–XXL 五档尺码，点击后选中块放大 1.1 倍并变蓝，缺货尺码置灰不可点
 */
const SIZES = [
  { label: 'S', stock: true },
  { label: 'M', stock: true },
  { label: 'L', stock: true },
  { label: 'XL', stock: false },
  { label: 'XXL', stock: true },
];

export default function SizeSelector() {
  const [sel, setSel] = useState('M');
  return (
    <div className="flex h-full flex-col items-center justify-center gap-3 px-6">
      <div className="flex gap-2">
        {SIZES.map((s) => (
          <motion.button
            key={s.label}
            type="button"
            disabled={!s.stock}
            onClick={() => setSel(s.label)}
            whileTap={s.stock ? { scale: 0.9 } : undefined}
            animate={{ scale: sel === s.label ? 1.1 : 1 }}
            transition={{ type: 'spring', stiffness: 500, damping: 22 }}
            className={`flex h-11 w-11 items-center justify-center rounded-xl border-2 text-sm font-bold transition-colors duration-150 ${
              !s.stock
                ? 'cursor-not-allowed border-neutral-100 bg-neutral-50 text-neutral-300 line-through'
                : sel === s.label
                  ? 'border-sky-500 bg-sky-500 text-white shadow'
                  : 'border-neutral-300 bg-white text-neutral-700 hover:border-sky-300'
            }`}
          >
            {s.label}
          </motion.button>
        ))}
      </div>
      <p className="text-xs text-neutral-500">已选尺码：{sel} · XL 缺货置灰 · 点击切换</p>
    </div>
  );
}
