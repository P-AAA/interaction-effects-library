import { useRef, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';

/**
 * 通知堆叠
 * 点击发送，通知从右侧 40px 外 + 透明度 0 在 260ms 内滑入堆叠，
 * 每条 3.5 秒后自动上滑淡出；手动点 ✕ 可立即关闭
 */
type Notice = { id: number; title: string; body: string; tone: string };

const KINDS: Omit<Notice, 'id'>[] = [
  { title: '上传完成', body: '设计稿-v3.fig 已同步到云端', tone: 'bg-emerald-500' },
  { title: '新评论', body: '林小北 回复了你的原型', tone: 'bg-sky-500' },
  { title: '系统提醒', body: '每周备份将于今晚 02:00 执行', tone: 'bg-amber-500' },
];

export default function NotificationStack() {
  const [notices, setNotices] = useState<Notice[]>([]);
  const nextId = useRef(0);
  const kindIdx = useRef(0);

  const push = () => {
    const id = ++nextId.current;
    const kind = KINDS[kindIdx.current % KINDS.length];
    kindIdx.current += 1;
    setNotices((list) => [...list.slice(-2), { ...kind, id }]);
    window.setTimeout(() => {
      setNotices((list) => list.filter((n) => n.id !== id));
    }, 3500);
  };

  return (
    <div className="relative h-full w-full overflow-hidden">
      <div className="flex h-full flex-col items-center justify-center gap-3">
        <button
          type="button"
          onClick={push}
          className="rounded-xl bg-neutral-900 px-4 py-2 text-sm font-medium text-white outline-none focus-visible:ring-2 focus-visible:ring-sky-500"
        >
          发送通知
        </button>
        <p className="text-xs text-neutral-500">通知从右上角依次滑入堆叠，3.5 秒后自动消失</p>
      </div>

      <div className="pointer-events-none absolute right-3 top-3 z-10 flex w-52 flex-col gap-2">
        <AnimatePresence>
          {notices.map((n) => (
            <motion.div
              key={n.id}
              className="pointer-events-auto flex items-start gap-2.5 rounded-xl border border-neutral-100 bg-white p-3 shadow-xl"
              initial={{ opacity: 0, x: 40, scale: 0.96 }}
              animate={{ opacity: 1, x: 0, scale: 1 }}
              exit={{ opacity: 0, x: 24, scale: 0.97 }}
              transition={{ duration: 0.26, ease: [0.22, 1, 0.36, 1] }}
              layout
            >
              <span className={'mt-0.5 h-2 w-2 shrink-0 rounded-full ' + n.tone} />
              <div className="min-w-0 flex-1">
                <p className="text-xs font-semibold">{n.title}</p>
                <p className="mt-0.5 truncate text-[11px] text-neutral-500">{n.body}</p>
              </div>
              <button
                type="button"
                aria-label="关闭通知"
                onClick={() => setNotices((list) => list.filter((x) => x.id !== n.id))}
                className="shrink-0 text-neutral-300 hover:text-neutral-600"
              >
                ✕
              </button>
            </motion.div>
          ))}
        </AnimatePresence>
      </div>
    </div>
  );
}
