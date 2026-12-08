import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

const ALL = ['推荐', '视频', '文章', '直播', '专栏', '播客', '活动', '榜单'];
const VISIBLE = 4;

/**
 * 标签溢出菜单
 * 标签放不下时多余的收进“＋”菜单，点击菜单项切换选中并把它换到可见区
 */
export default function TabOverflowMenu() {
  const [active, setActive] = useState('推荐');
  const [open, setOpen] = useState(false);
  const visible = ALL.slice(0, VISIBLE);
  const hidden = ALL.slice(VISIBLE);
  return (
    <div className="flex h-full flex-col items-center justify-center gap-3">
      <div className="flex w-full max-w-sm items-center gap-1 rounded-full bg-neutral-100 p-1">
        {visible.map((t) => (
          <button
            key={t}
            type="button"
            onClick={() => setActive(t)}
            className={
              'relative flex-1 rounded-full py-2 text-sm transition-colors ' +
              (active === t ? 'font-semibold text-neutral-900' : 'text-neutral-500 hover:text-neutral-800')
            }
          >
            {active === t && (
              <motion.span layoutId="overflow-tab-bg" transition={{ type: 'spring', stiffness: 500, damping: 35 }} className="absolute inset-0 rounded-full bg-white shadow" />
            )}
            <span className="relative">{t}</span>
          </button>
        ))}
        <div className="relative">
          <button
            type="button"
            onClick={() => setOpen((v) => !v)}
            className={'rounded-full px-3 py-2 text-sm ' + (hidden.includes(active) ? 'font-semibold text-neutral-900' : 'text-neutral-500')}
          >
            ＋{hidden.includes(active) ? ' ' + active : ''}
          </button>
          <AnimatePresence>
            {open && (
              <motion.ul
                initial={{ opacity: 0, y: -6, scale: 0.96 }}
                animate={{ opacity: 1, y: 0, scale: 1 }}
                exit={{ opacity: 0, y: -6, scale: 0.96 }}
                transition={{ duration: 0.18 }}
                className="absolute right-0 top-full z-10 mt-1 w-28 overflow-hidden rounded-xl bg-white py-1 text-sm shadow-xl ring-1 ring-neutral-200"
              >
                {hidden.map((t) => (
                  <li key={t}>
                    <button
                      type="button"
                      onClick={() => {
                        setActive(t);
                        setOpen(false);
                      }}
                      className={'block w-full px-3 py-2 text-left hover:bg-neutral-100 ' + (active === t ? 'font-semibold text-sky-600' : 'text-neutral-700')}
                    >
                      {t}
                    </button>
                  </li>
                ))}
              </motion.ul>
            )}
          </AnimatePresence>
        </div>
      </div>
      <p className="text-xs text-neutral-500">当前频道：{active}</p>
    </div>
  );
}
