import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

const ACTIONS = [
  { icon: '⌂', label: '首页', dx: 0, dy: -64 },
  { icon: '✎', label: '新建', dx: 56, dy: -32 },
  { icon: '⌕', label: '搜索', dx: 56, dy: 32 },
  { icon: '⚙', label: '设置', dx: 0, dy: 64 },
];

/**
 * 悬浮导航球
 * 点击右下角圆球，主按钮旋转 45°，四个子按钮呈扇形依次弹出
 */
export default function FloatingNavBall() {
  const [open, setOpen] = useState(false);
  const [picked, setPicked] = useState('');
  return (
    <div className="relative flex h-full items-center justify-center">
      <p className="text-xs text-neutral-500">点击右下角圆球展开扇形菜单{picked ? ' · 已选：' + picked : ''}</p>
      <div className="absolute bottom-2 right-2">
        <AnimatePresence>
          {open &&
            ACTIONS.map((a, i) => (
              <motion.button
                key={a.label}
                type="button"
                initial={{ opacity: 0, x: 0, y: 0, scale: 0.6 }}
                animate={{ opacity: 1, x: a.dx, y: a.dy, scale: 1 }}
                exit={{ opacity: 0, x: 0, y: 0, scale: 0.6 }}
                transition={{ type: 'spring', stiffness: 400, damping: 24, delay: i * 0.04 }}
                onClick={() => {
                  setPicked(a.label);
                  setOpen(false);
                }}
                className="absolute bottom-0 right-0 grid h-11 w-11 place-items-center rounded-full bg-white text-base text-neutral-700 shadow-lg ring-1 ring-neutral-200"
                aria-label={a.label}
              >
                {a.icon}
              </motion.button>
            ))}
        </AnimatePresence>
        <motion.button
          type="button"
          onClick={() => setOpen((v) => !v)}
          animate={{ rotate: open ? 45 : 0 }}
          transition={{ type: 'spring', stiffness: 400, damping: 25 }}
          className="relative grid h-12 w-12 place-items-center rounded-full bg-neutral-900 text-xl text-white shadow-xl"
          aria-label="展开导航"
        >
          ＋
        </motion.button>
      </div>
    </div>
  );
}
