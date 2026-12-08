import { useState } from 'react';
import { motion } from 'framer-motion';

const CHIPS = ['设计', '开发', '产品', '运营', '市场', '数据'];

/**
 * 多选芯片组
 * 点击芯片切换选中/取消，选中态填充并弹出 ✓，带弹簧缩放
 */
export default function ChipMultiSelect() {
  const [selected, setSelected] = useState<string[]>(['设计', '开发']);
  const toggle = (chip: string) =>
    setSelected((prev) =>
      prev.includes(chip) ? prev.filter((c) => c !== chip) : [...prev, chip],
    );
  return (
    <div className="flex h-full flex-col items-center justify-center gap-4 px-6">
      <div className="flex max-w-xs flex-wrap justify-center gap-2">
        {CHIPS.map((chip) => {
          const on = selected.includes(chip);
          return (
            <motion.button
              key={chip}
              type="button"
              aria-pressed={on}
              whileTap={{ scale: 0.92 }}
              onClick={() => toggle(chip)}
              animate={{ scale: on ? 1.05 : 1 }}
              transition={{ type: 'spring', stiffness: 400, damping: 22 }}
              className="flex items-center gap-1.5 rounded-full border px-3.5 py-1.5 text-sm font-medium outline-none transition-colors duration-200 focus-visible:ring-2 focus-visible:ring-sky-500"
              style={{
                borderColor: on ? '#0ea5e9' : '#d4d4d4',
                background: on ? '#0ea5e9' : '#ffffff',
                color: on ? '#ffffff' : '#404040',
              }}
            >
              {on && <span className="text-xs leading-none">✓</span>}
              {chip}
            </motion.button>
          );
        })}
      </div>
      <p className="text-xs text-neutral-500">
        已选 {selected.length} 个：{selected.length ? selected.join('、') : '无'}
      </p>
    </div>
  );
}
