import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

const MENU = ['个人资料', '我的收藏', '账号设置', '退出登录'];

/**
 * 导航头像菜单
 * 点击头像展开下拉菜单，菜单项悬停高亮，选中后在下方显示操作结果
 */
export default function NavAvatarMenu() {
  const [open, setOpen] = useState(false);
  const [picked, setPicked] = useState('');
  return (
    <div className="flex h-full flex-col items-center justify-center gap-3">
      <div className="flex h-12 w-full max-w-sm items-center justify-between rounded-xl bg-neutral-900 px-4 text-white">
        <span className="text-sm font-bold">◆ 导航</span>
        <div className="relative">
          <button
            type="button"
            onClick={() => setOpen((v) => !v)}
            aria-label="用户菜单"
            className="grid h-8 w-8 place-items-center rounded-full bg-sky-500 text-sm font-bold text-white ring-2 ring-white/30 transition-transform active:scale-90"
          >
            枫
          </button>
          <AnimatePresence>
            {open && (
              <motion.ul
                initial={{ opacity: 0, y: -6, scale: 0.96 }}
                animate={{ opacity: 1, y: 0, scale: 1 }}
                exit={{ opacity: 0, y: -6, scale: 0.96 }}
                transition={{ duration: 0.18 }}
                className="absolute right-0 top-full z-10 mt-2 w-36 overflow-hidden rounded-xl bg-white py-1 text-sm text-neutral-700 shadow-xl ring-1 ring-neutral-200"
              >
                {MENU.map((m) => (
                  <li key={m}>
                    <button
                      type="button"
                      onClick={() => {
                        setPicked(m);
                        setOpen(false);
                      }}
                      className="block w-full px-3 py-2 text-left hover:bg-neutral-100"
                    >
                      {m}
                    </button>
                  </li>
                ))}
              </motion.ul>
            )}
          </AnimatePresence>
        </div>
      </div>
      <p className="text-xs text-neutral-500">{picked ? '已选：' + picked : '点击头像展开菜单'}</p>
    </div>
  );
}
