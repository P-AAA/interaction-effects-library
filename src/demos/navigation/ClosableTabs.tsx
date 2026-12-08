import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

const INITIAL = ['首页', '工作台', '报表', '设置'];

/**
 * 可关闭标签页
 * 点击 × 关闭标签，关闭时标签收缩淡出；全部关完后出现恢复按钮
 */
export default function ClosableTabs() {
  const [tabs, setTabs] = useState(INITIAL);
  const [active, setActive] = useState('首页');
  const close = (t: string) => {
    const next = tabs.filter((x) => x !== t);
    setTabs(next);
    if (active === t) setActive(next[0] ?? '');
  };
  return (
    <div className="flex h-full flex-col items-center justify-center gap-3">
      <div className="flex flex-wrap items-center gap-1 rounded-xl bg-neutral-100 p-1">
        <AnimatePresence>
          {tabs.map((t) => (
            <motion.span
              key={t}
              layout
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.8, width: 0, margin: 0, padding: 0 }}
              transition={{ duration: 0.2 }}
              className={
                'flex items-center gap-1.5 overflow-hidden rounded-lg px-3 py-1.5 text-sm ' +
                (active === t ? 'bg-white font-semibold text-neutral-900 shadow-sm' : 'text-neutral-500 hover:text-neutral-800')
              }
            >
              <button type="button" onClick={() => setActive(t)}>{t}</button>
              <button
                type="button"
                onClick={() => close(t)}
                aria-label={'关闭' + t}
                className="rounded-full px-1 text-xs leading-none text-neutral-400 hover:bg-neutral-200 hover:text-neutral-800"
              >
                ×
              </button>
            </motion.span>
          ))}
        </AnimatePresence>
        {tabs.length === 0 && (
          <button type="button" onClick={() => { setTabs(INITIAL); setActive('首页'); }} className="rounded-lg bg-neutral-900 px-3 py-1.5 text-sm text-white">
            恢复全部标签
          </button>
        )}
      </div>
      <p className="text-xs text-neutral-500">{tabs.length ? '当前标签：' + active : '标签已全部关闭'}</p>
    </div>
  );
}
