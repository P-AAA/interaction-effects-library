import { useState } from 'react';
import { motion } from 'framer-motion';

/**
 * 全选复选框
 * 全选框随子项状态在未选 / 半选 / 全选之间切换，半选显示横线
 */
const ITEMS = ['设计稿.pdf', '原型图.fig', '动效参考.mp4', '需求文档.docx'];

export default function SelectAllCheckbox() {
  const [checked, setChecked] = useState<string[]>(['设计稿.pdf']);
  const all = checked.length === ITEMS.length;
  const some = checked.length > 0 && !all;

  const toggleAll = () => setChecked(all ? [] : [...ITEMS]);
  const toggle = (item: string) =>
    setChecked((prev) => (prev.includes(item) ? prev.filter((x) => x !== item) : [...prev, item]));

  const box = (state: 'on' | 'half' | 'off') => (
    <span
      className={
        'flex h-5 w-5 items-center justify-center rounded-md border-2 text-xs text-white transition ' +
        (state === 'off' ? 'border-neutral-300 bg-white' : 'border-sky-500 bg-sky-500')
      }
    >
      {state === 'on' && '✓'}
      {state === 'half' && '–'}
    </span>
  );

  return (
    <div className="flex h-full flex-col items-center justify-center gap-3 px-4">
      <div className="w-full max-w-xs rounded-2xl border border-neutral-200 bg-white">
        <button
          type="button"
          onClick={toggleAll}
          className="flex w-full items-center gap-2.5 border-b border-neutral-100 px-4 py-3 text-left transition hover:bg-neutral-50 active:scale-[0.99]"
        >
          {box(all ? 'on' : some ? 'half' : 'off')}
          <span className="text-sm font-semibold text-neutral-900">全选</span>
          <span className="ml-auto text-xs text-neutral-400 tabular-nums">
            {checked.length} / {ITEMS.length}
          </span>
        </button>
        {ITEMS.map((item) => {
          const on = checked.includes(item);
          return (
            <button
              key={item}
              type="button"
              onClick={() => toggle(item)}
              className="flex w-full items-center gap-2.5 px-4 py-2.5 text-left transition hover:bg-neutral-50 active:scale-[0.99]"
            >
              {box(on ? 'on' : 'off')}
              <span className="text-sm text-neutral-700">{item}</span>
              {on && (
                <motion.span
                  initial={{ scale: 0.6, opacity: 0 }}
                  animate={{ scale: 1, opacity: 1 }}
                  className="ml-auto text-xs text-sky-600"
                >
                  已选
                </motion.span>
              )}
            </button>
          );
        })}
      </div>
      <p className="text-xs text-neutral-500">
        {all ? '已全选' : some ? '已选部分（半选态）' : '未选任何文件'}
      </p>
    </div>
  );
}
