import { useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';

/**
 * 动作表单
 * 点击后操作项从底部依次上滑：面板 280ms 内上滑入场，
 * 每个操作项错开 30ms 淡入上移，遮罩同步淡入 40% 黑
 */
const ACTIONS = [
  { label: '拍照', mark: '◉' },
  { label: '从相册选择', mark: '▦' },
  { label: '扫一扫', mark: '⌜⌝' },
];

export default function ActionSheet() {
  const [open, setOpen] = useState(false);
  const [picked, setPicked] = useState('');

  return (
    <div className="relative h-full w-full overflow-hidden">
      <div className="flex h-full flex-col items-center justify-center gap-3">
        <button
          type="button"
          onClick={() => setOpen(true)}
          className="rounded-xl bg-neutral-900 px-4 py-2 text-sm font-medium text-white outline-none focus-visible:ring-2 focus-visible:ring-sky-500"
        >
          更多操作
        </button>
        <p className="text-xs text-neutral-500">
          {picked ? '你选择了：「' + picked + '」' : '底部弹出操作项'}
        </p>
      </div>

      <AnimatePresence>
        {open && (
          <>
            <motion.div
              className="absolute inset-0 bg-black/40"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.28 }}
              onClick={() => setOpen(false)}
            />
            <motion.div
              className="absolute inset-x-3 bottom-3 overflow-hidden rounded-2xl bg-white shadow-2xl"
              initial={{ y: '110%' }}
              animate={{ y: 0 }}
              exit={{ y: '110%' }}
              transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
            >
              <div className="mx-auto mt-2 h-1.5 w-10 rounded-full bg-neutral-300" />
              <ul className="p-2">
                {ACTIONS.map((item, i) => (
                  <motion.li
                    key={item.label}
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.08 + i * 0.03, duration: 0.2 }}
                  >
                    <button
                      type="button"
                      onClick={() => {
                        setPicked(item.label);
                        setOpen(false);
                      }}
                      className="flex w-full items-center gap-3 rounded-xl px-3 py-2.5 text-left text-sm text-neutral-700 hover:bg-neutral-100"
                    >
                      <span className="w-5 text-center text-neutral-400">{item.mark}</span>
                      {item.label}
                    </button>
                  </motion.li>
                ))}
              </ul>
              <div className="border-t border-neutral-100 p-2">
                <button
                  type="button"
                  onClick={() => setOpen(false)}
                  className="w-full rounded-xl bg-neutral-100 py-2.5 text-sm font-medium text-neutral-700"
                >
                  取消
                </button>
              </div>
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </div>
  );
}
