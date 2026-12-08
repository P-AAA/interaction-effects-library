import { useEffect, useRef, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';

interface ToastItem {
  id: number;
  text: string;
}

const MESSAGES = ['文件已保存', '图片已上传', '设置已更新', '链接已复制', '任务已创建'];

/**
 * 提示堆叠
 * 每次点击新增一条提示堆在右下角，最多 3 条，每条 3 秒后自动滑出
 */
export default function ToastStack() {
  const [toasts, setToasts] = useState<ToastItem[]>([]);
  const nextId = useRef(1);
  const msgIndex = useRef(0);

  useEffect(() => {
    const timers = toasts.map((t) =>
      window.setTimeout(() => setToasts((list) => list.filter((x) => x.id !== t.id)), 3000),
    );
    return () => timers.forEach((t) => window.clearTimeout(t));
  }, [toasts]);

  const push = () => {
    const id = nextId.current;
    nextId.current += 1;
    const text = MESSAGES[msgIndex.current % MESSAGES.length];
    msgIndex.current += 1;
    setToasts((list) => [...list.slice(-2), { id, text }]);
  };

  return (
    <div className="relative h-full overflow-hidden">
      <div className="flex h-full flex-col items-center justify-center gap-3">
        <p className="text-sm text-neutral-500">点击按钮，右下角堆叠一条新提示</p>
        <button
          type="button"
          onClick={push}
          className="rounded-full bg-neutral-900 px-5 py-2 text-sm font-semibold text-white outline-none focus-visible:ring-2 focus-visible:ring-sky-500"
        >
          推送一条提示
        </button>
        <p className="text-xs text-neutral-400">最多同时显示 3 条 · 每条 3 秒后消失</p>
      </div>
      <div className="pointer-events-none absolute bottom-4 right-4 flex flex-col items-end gap-2">
        <AnimatePresence>
          {toasts.map((t) => (
            <motion.div
              key={t.id}
              className="flex items-center gap-2 rounded-xl bg-neutral-900 px-4 py-2.5 text-sm text-white shadow-xl"
              layout
              initial={{ x: 120, opacity: 0 }}
              animate={{ x: 0, opacity: 1 }}
              exit={{ x: 120, opacity: 0 }}
              transition={{ type: 'spring', stiffness: 400, damping: 30 }}
            >
              <span className="flex h-5 w-5 items-center justify-center rounded-full bg-emerald-500 text-xs">✓</span>
              {t.text}
            </motion.div>
          ))}
        </AnimatePresence>
      </div>
    </div>
  );
}
