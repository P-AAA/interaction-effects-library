import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

const LINKS = ['首页', '工作台', '消息', '我的'];

/**
 * 侧滑抽屉导航
 * 点击汉堡按钮，左侧抽屉从屏幕外滑入，遮罩淡入，点击遮罩或链接关闭
 */
export default function SlideDrawerNav() {
  const [open, setOpen] = useState(false);
  const [active, setActive] = useState('首页');
  return (
    <div className="relative flex h-full items-center justify-center overflow-hidden rounded-xl bg-neutral-100">
      <button
        type="button"
        onClick={() => setOpen(true)}
        className="rounded-lg bg-neutral-900 px-4 py-2 text-sm text-white transition-transform active:scale-95"
      >
        ☰ 打开导航抽屉
      </button>
      <p className="absolute bottom-3 text-xs text-neutral-500">当前页面：{active}</p>
      <AnimatePresence>
        {open && (
          <>
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.2 }}
              onClick={() => setOpen(false)}
              className="absolute inset-0 z-10 bg-black/40"
            />
            <motion.aside
              initial={{ x: '-100%' }}
              animate={{ x: 0 }}
              exit={{ x: '-100%' }}
              transition={{ type: 'spring', stiffness: 350, damping: 32 }}
              className="absolute inset-y-0 left-0 z-20 flex w-48 flex-col bg-white p-3 shadow-2xl"
            >
              <div className="mb-2 flex items-center justify-between px-1">
                <span className="text-sm font-bold text-neutral-900">◆ 导航</span>
                <button type="button" onClick={() => setOpen(false)} className="rounded px-2 py-1 text-neutral-400 hover:bg-neutral-100" aria-label="关闭">×</button>
              </div>
              {LINKS.map((l) => (
                <button
                  key={l}
                  type="button"
                  onClick={() => {
                    setActive(l);
                    setOpen(false);
                  }}
                  className={
                    'rounded-lg px-3 py-2.5 text-left text-sm transition-colors ' +
                    (active === l ? 'bg-neutral-900 font-semibold text-white' : 'text-neutral-600 hover:bg-neutral-100')
                  }
                >
                  {l}
                </button>
              ))}
            </motion.aside>
          </>
        )}
      </AnimatePresence>
    </div>
  );
}
