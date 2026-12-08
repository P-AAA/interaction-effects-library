import { useState } from 'react';
import { motion } from 'framer-motion';

/**
 * 切换按钮组
 * 粗体 / 斜体 / 下划线三个开关按钮，可多选，选中态下沉并变蓝
 */
const OPTS = [
  { id: 'bold', label: 'B', style: 'font-bold' },
  { id: 'italic', label: 'I', style: 'italic' },
  { id: 'underline', label: 'U', style: 'underline' },
];

export default function ToggleGroup() {
  const [sel, setSel] = useState<string[]>(['bold']);
  const toggle = (id: string) =>
    setSel((s) => (s.includes(id) ? s.filter((x) => x !== id) : [...s, id]));

  return (
    <div className="flex h-full flex-col items-center justify-center gap-4 px-6">
      <p className={`text-xl text-neutral-800 ${sel.includes('bold') ? 'font-bold' : ''} ${sel.includes('italic') ? 'italic' : ''} ${sel.includes('underline') ? 'underline' : ''}`}>
        示例文字
      </p>
      <div className="flex gap-1 rounded-xl border border-neutral-200 bg-neutral-100 p-1">
        {OPTS.map((o) => (
          <motion.button
            key={o.id}
            type="button"
            aria-pressed={sel.includes(o.id)}
            onClick={() => toggle(o.id)}
            whileTap={{ scale: 0.9 }}
            className={`flex h-9 w-11 items-center justify-center rounded-lg text-base transition-colors duration-150 ${o.style} ${
              sel.includes(o.id) ? 'bg-sky-500 text-white shadow' : 'bg-white text-neutral-600'
            }`}
          >
            {o.label}
          </motion.button>
        ))}
      </div>
      <p className="text-xs text-neutral-500">多选切换 · 选中态变蓝下沉 · 预览文字同步应用</p>
    </div>
  );
}
