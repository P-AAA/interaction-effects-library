import { useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';

/**
 * 搜索建议下拉
 * 输入关键词实时过滤建议，上下键可移动高亮，回车或点击填入
 */
const ALL = [
  '交互动效案例库',
  '交互设计规范',
  '交互原型工具',
  '动效曲线参考',
  '动效落地指南',
  '按钮按压反馈',
  '表单验证提示',
  '搜索框展开',
];

export default function SearchSuggest() {
  const [value, setValue] = useState('');
  const [active, setActive] = useState(0);
  const open = value.trim().length > 0;
  const list = ALL.filter((s) => s.includes(value.trim())).slice(0, 5);

  const choose = (s: string) => {
    setValue(s);
    setActive(0);
  };

  return (
    <div className="relative flex h-full flex-col items-center justify-center gap-3 px-4">
      <div className="w-full max-w-xs">
        <div className="flex items-center gap-2 rounded-xl border border-neutral-300 bg-white px-3 py-2.5 transition focus-within:border-sky-500 focus-within:ring-2 focus-within:ring-sky-200">
          <span className="text-neutral-400">⌕</span>
          <input
            value={value}
            onChange={(e) => {
              setValue(e.target.value);
              setActive(0);
            }}
            onKeyDown={(e) => {
              if (e.key === 'ArrowDown') {
                e.preventDefault();
                setActive((a) => Math.min(list.length - 1, a + 1));
              } else if (e.key === 'ArrowUp') {
                e.preventDefault();
                setActive((a) => Math.max(0, a - 1));
              } else if (e.key === 'Enter' && list[active]) {
                choose(list[active]);
              }
            }}
            placeholder="输入关键词，如“动效”"
            className="min-w-0 flex-1 text-sm outline-none"
          />
          {value && (
            <button
              type="button"
              aria-label="清空"
              onClick={() => setValue('')}
              className="flex h-5 w-5 items-center justify-center rounded-full bg-neutral-100 text-[10px] text-neutral-500 active:scale-90"
            >
              ✕
            </button>
          )}
        </div>
        <AnimatePresence>
          {open && list.length > 0 && (
            <motion.ul
              initial={{ opacity: 0, y: -6, scale: 0.97 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: -6, scale: 0.97 }}
              transition={{ duration: 0.16, ease: 'easeOut' }}
              className="absolute left-4 right-4 top-[calc(50%+28px)] z-10 mx-auto w-full max-w-xs origin-top overflow-hidden rounded-xl border border-neutral-200 bg-white py-1 shadow-xl"
            >
              {list.map((s, i) => (
                <li key={s}>
                  <button
                    type="button"
                    onMouseEnter={() => setActive(i)}
                    onClick={() => choose(s)}
                    className={
                      'flex w-full items-center gap-2 px-3 py-2 text-left text-sm transition ' +
                      (i === active ? 'bg-sky-50 text-sky-700' : 'text-neutral-700')
                    }
                  >
                    <span className="text-neutral-400">⌕</span>
                    {s}
                  </button>
                </li>
              ))}
            </motion.ul>
          )}
        </AnimatePresence>
      </div>
      <p className="text-xs text-neutral-500">
        {value ? '找到 ' + list.length + ' 条建议 · ↑↓ 移动，Enter 填入' : '试试输入“动效”或“搜索”'}
      </p>
    </div>
  );
}
