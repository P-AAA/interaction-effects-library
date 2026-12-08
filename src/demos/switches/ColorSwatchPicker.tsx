import { useState } from 'react';
import { motion } from 'framer-motion';

const COLORS = [
  { name: '珊瑚红', hex: '#f43f5e' },
  { name: '琥珀黄', hex: '#f59e0b' },
  { name: '草绿', hex: '#22c55e' },
  { name: '天空蓝', hex: '#0ea5e9' },
  { name: '紫罗兰', hex: '#8b5cf6' },
  { name: '石墨黑', hex: '#262626' },
];

/**
 * 颜色选择器
 * 点击色块，选中块放大 1.25 倍并出现描边环，下方预览条同步换色
 */
export default function ColorSwatchPicker() {
  const [selected, setSelected] = useState(3);
  const current = COLORS[selected];
  return (
    <div className="flex h-full flex-col items-center justify-center gap-4">
      <div className="flex gap-3">
        {COLORS.map((c, i) => (
          <motion.button
            key={c.hex}
            type="button"
            aria-label={c.name}
            aria-pressed={selected === i}
            onClick={() => setSelected(i)}
            whileTap={{ scale: 0.9 }}
            animate={{ scale: selected === i ? 1.25 : 1 }}
            transition={{ type: 'spring', stiffness: 400, damping: 20 }}
            className="h-9 w-9 rounded-full outline-none focus-visible:ring-2 focus-visible:ring-sky-500 focus-visible:ring-offset-2"
            style={{
              background: c.hex,
              boxShadow:
                selected === i ? '0 0 0 2px #fff, 0 0 0 4px ' + c.hex : '0 2px 6px rgba(0,0,0,.2)',
            }}
          />
        ))}
      </div>
      <div
        className="h-2 w-56 rounded-full transition-colors duration-300"
        style={{ background: current.hex }}
      />
      <p className="text-xs text-neutral-500">
        已选：{current.name} {current.hex} · 选中放大 1.25×
      </p>
    </div>
  );
}
