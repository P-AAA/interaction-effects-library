import { useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';

/**
 * 通知中心
 * 点铃铛后面板 260ms 内从右侧滑入，未读数角标同步清零；
 * 点一条标记已读，「全部已读」后列表变为空态
 */
export default function NotificationCenter() {
  const [open, setOpen] = useState(false);
  const [items, setItems] = useState([
    { id: 1, title: '林小北 评论了你的原型', time: '2 分钟前', unread: true },
    { id: 2, title: '设计稿-v3.fig 已同步', time: '1 小时前', unread: true },
    { id: 3, title: '每周备份已完成', time: '昨天', unread: false },
  ]);
  const unread = items.filter((i) => i.unread).length;

  return (
    <div className="relative h-full w-full overflow-hidden">
      <div className="flex h-full flex-col items-center justify-center gap-3">
        <button
          type="button"
          onClick={() => setOpen((v) => !v)}
          className="relative grid h-11 w-11 place-items-center rounded-full border border-neutral-200 bg-white text-lg shadow-sm"
        >
          ♪
          {unread > 0 && (
            <span className="absolute -right-1 -top-1 grid h-5 w-5 place-items-center rounded-full bg-red-500 text-[10px] font-bold text-white">
              {unread}
            </span>
          )}
        </button>
        <p className="text-xs text-neutral-500">{unread > 0 ? '有 ' + unread + ' 条未读通知' : '全部通知已读'}</p>
      </div>

      <AnimatePresence>
        {open && (
          <motion.div
            className="absolute bottom-3 right-3 top-3 flex w-60 flex-col overflow-hidden rounded-2xl bg-white shadow-2xl"
            initial={{ x: 40, opacity: 0 }}
            animate={{ x: 0, opacity: 1 }}
            exit={{ x: 40, opacity: 0 }}
            transition={{ duration: 0.26, ease: [0.22, 1, 0.36, 1] }}
          >
            <div className="flex items-center justify-between border-b border-neutral-100 px-3 py-2.5">
              <p className="text-sm font-semibold">通知中心</p>
              <button
                type="button"
                onClick={() => setItems(items.map((i) => ({ ...i, unread: false })))}
                className="text-[11px] text-sky-600"
              >
                全部已读
              </button>
            </div>
            <div className="flex-1 overflow-auto p-1.5">
              {items.map((it) => (
                <button
                  key={it.id}
                  type="button"
                  onClick={() => setItems(items.map((i) => (i.id === it.id ? { ...i, unread: false } : i)))}
                  className="flex w-full items-start gap-2 rounded-lg px-2.5 py-2 text-left hover:bg-neutral-100"
                >
                  <span className={'mt-1.5 h-2 w-2 shrink-0 rounded-full ' + (it.unread ? 'bg-red-500' : 'bg-neutral-200')} />
                  <span>
                    <span className="block text-xs text-neutral-700">{it.title}</span>
                    <span className="mt-0.5 block text-[11px] text-neutral-400">{it.time}</span>
                  </span>
                </button>
              ))}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
