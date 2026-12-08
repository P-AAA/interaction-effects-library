import { useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';

/**
 * 下拉选择浮层
 * 点击后选项列表 180ms 内从上方 6px 下落淡入；
 * 选中项打勾并回填，列表支持滚动（6 个以上选项）
 */
export default function DropdownSelect() {
  const [open, setOpen] = useState(false);
  const [value, setValue] = useState('全部状态');
  const options = ['全部状态', '进行中', '待审核', '已完成', '已归档', '已取消'];

  return (
    <div className="relative h-full w-full overflow-hidden">
      <div className="flex h-full flex-col items-center justify-center gap-3">
        <div className="relative">
          <button
            type="button"
            onClick={() => setOpen((v) => !v)}
            className="flex w-48 items-center justify-between rounded-xl border border-neutral-200 bg-white px-3 py-2.5 text-sm text-neutral-700 shadow-sm outline-none focus-visible:ring-2 focus-visible:ring-sky-500"
          >
            {value}
            <motion.span animate={{ rotate: open ? 180 : 0 }} transition={{ duration: 0.18 }} className="text-neutral-400">
              ▾
            </motion.span>
          </button>
          <AnimatePresence>
            {open && (
              <motion.ul
                className="absolute left-0 top-full z-10 mt-2 max-h-44 w-48 overflow-auto rounded-xl border border-neutral-200 bg-white p-1 shadow-xl"
                initial={{ opacity: 0, y: -6, scale: 0.97 }}
                animate={{ opacity: 1, y: 0, scale: 1 }}
                exit={{ opacity: 0, y: -4, scale: 0.97 }}
                transition={{ duration: 0.18, ease: [0.22, 1, 0.36, 1] }}
              >
                {options.map((o, i) => (
                  <motion.li
                    key={o}
                    initial={{ opacity: 0, x: -6 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: 0.02 + i * 0.02 }}
                  >
                    <button
                      type="button"
                      onClick={() => {
                        setValue(o);
                        setOpen(false);
                      }}
                      className="flex w-full items-center justify-between rounded-lg px-3 py-2 text-left text-sm text-neutral-600 hover:bg-neutral-100"
                    >
                      {o}
                      {value === o && <span className="text-neutral-900">✓</span>}
                    </button>
                  </motion.li>
                ))}
              </motion.ul>
            )}
          </AnimatePresence>
        </div>
        <p className="text-xs text-neutral-500">当前选择：{value}</p>
      </div>
    </div>
  );
}
