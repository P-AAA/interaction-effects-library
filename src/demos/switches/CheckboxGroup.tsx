import { useState } from 'react';
import { motion } from 'framer-motion';

/**
 * 复选框组
 * 四个兴趣选项可多选，顶部「全选」带半选态，勾选时对勾描边弹出
 */
const OPTIONS = ['音乐', '电影', '运动', '阅读'];

export default function CheckboxGroup() {
  const [sel, setSel] = useState<string[]>(['音乐']);
  const all = sel.length === OPTIONS.length;
  const some = sel.length > 0 && !all;
  const toggle = (o: string) =>
    setSel((s) => (s.includes(o) ? s.filter((x) => x !== o) : [...s, o]));
  const toggleAll = () => setSel(all ? [] : [...OPTIONS]);

  const box = (checked: boolean, indeterminate = false) => (
    <span
      className={`flex h-5 w-5 items-center justify-center rounded-md border-2 text-[11px] font-bold text-white transition-colors duration-150 ${
        checked || indeterminate ? 'border-sky-500 bg-sky-500' : 'border-neutral-300 bg-white'
      }`}
    >
      {indeterminate ? '–' : checked ? '✓' : ''}
    </span>
  );

  return (
    <div className="flex h-full flex-col items-center justify-center gap-2 px-6">
      <button type="button" onClick={toggleAll} className="flex w-full max-w-[220px] items-center gap-2 rounded-lg px-2 py-1.5 text-sm font-semibold text-neutral-800 hover:bg-neutral-100">
        {box(all, some)} 全选
        <span className="ml-auto text-xs font-normal text-neutral-400">{sel.length}/{OPTIONS.length}</span>
      </button>
      <div className="h-px w-full max-w-[220px] bg-neutral-200" />
      {OPTIONS.map((o) => (
        <motion.button
          key={o}
          type="button"
          onClick={() => toggle(o)}
          whileTap={{ scale: 0.97 }}
          className="flex w-full max-w-[220px] items-center gap-2 rounded-lg px-2 py-1.5 text-sm text-neutral-700 hover:bg-neutral-100"
        >
          {box(sel.includes(o))} {o}
        </motion.button>
      ))}
      <p className="mt-1 text-xs text-neutral-500">全选带半选态 · 已选 {sel.length} 项</p>
    </div>
  );
}
