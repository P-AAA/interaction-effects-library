import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

const INITIAL = [
  { text: '小明 评论了你的文章', unread: true },
  { text: '系统：本周报表已生成', unread: true },
  { text: '小红 点赞了你的作品', unread: true },
];

/**
 * 导航通知铃
 * 点击铃铛弹出通知列表，未读条目带蓝点，“全部已读”后角标清零
 */
export default function NavNotificationBell() {
  const [open, setOpen] = useState(false);
  const [notes, setNotes] = useState(INITIAL);
  const unread = notes.filter((n) => n.unread).length;
  return (
    <div className="flex h-full flex-col items-center justify-center gap-3">
      <div className="flex h-12 w-full max-w-sm items-center justify-between rounded-xl bg-neutral-900 px-4 text-white">
        <span className="text-sm font-bold">◆ 导航</span>
        <div className="relative">
          <motion.button
            type="button"
            whileTap={{ scale: 0.85, rotate: -8 }}
            onClick={() => setOpen((v) => !v)}
            aria-label="通知"
            className="relative grid h-9 w-9 place-items-center rounded-full bg-white/10 text-lg"
          >
            ♪
            <AnimatePresence>
              {unread > 0 && (
                <motion.span
                  key="badge"
                  initial={{ scale: 0 }}
                  animate={{ scale: 1 }}
                  exit={{ scale: 0 }}
                  className="absolute -right-0.5 -top-0.5 grid h-4 min-w-4 place-items-center rounded-full bg-red-500 px-1 text-[10px] font-bold"
                >
                  {unread}
                </motion.span>
              )}
            </AnimatePresence>
          </motion.button>
          <AnimatePresence>
            {open && (
              <motion.div
                initial={{ opacity: 0, y: -6, scale: 0.96 }}
                animate={{ opacity: 1, y: 0, scale: 1 }}
                exit={{ opacity: 0, y: -6, scale: 0.96 }}
                transition={{ duration: 0.18 }}
                className="absolute right-0 top-full z-10 mt-2 w-64 overflow-hidden rounded-xl bg-white text-neutral-700 shadow-xl ring-1 ring-neutral-200"
              >
                <div className="flex items-center justify-between border-b border-neutral-100 px-3 py-2">
                  <span className="text-sm font-semibold text-neutral-900">通知</span>
                  <button type="button" onClick={() => setNotes(notes.map((n) => ({ ...n, unread: false })))} className="text-xs text-sky-600 hover:underline">
                    全部已读
                  </button>
                </div>
                {notes.map((n, i) => (
                  <button key={i} type="button" onClick={() => setNotes(notes.map((x, j) => (j === i ? { ...x, unread: false } : x)))} className="flex w-full items-center gap-2 px-3 py-2.5 text-left text-xs hover:bg-neutral-50">
                    {n.unread && <span className="h-2 w-2 shrink-0 rounded-full bg-sky-500" />}
                    <span className={n.unread ? 'font-medium text-neutral-800' : 'text-neutral-500'}>{n.text}</span>
                  </button>
                ))}
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </div>
      <p className="text-xs text-neutral-500">点击铃铛查看通知 · 未读 {unread} 条</p>
    </div>
  );
}
