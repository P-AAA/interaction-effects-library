import { useState } from 'react';
import { motion } from 'framer-motion';

/**
 * 图标形变按钮
 * 点击加号旋转 45° 变叉号，按钮同步从蓝变红，0.3s ease-in-out
 */
export default function IconMorphButton() {
  const [open, setOpen] = useState(false);
  return (
    <div className="flex h-full flex-col items-center justify-center gap-3">
      <motion.button
        type="button"
        onClick={() => setOpen((o) => !o)}
        aria-expanded={open}
        aria-label={open ? '关闭' : '展开'}
        whileTap={{ scale: 0.9 }}
        animate={{ backgroundColor: open ? '#ef4444' : '#0284c7' }}
        transition={{ duration: 0.3, ease: 'easeInOut' }}
        className="flex h-12 w-12 items-center justify-center rounded-full text-white shadow-lg outline-none focus-visible:ring-2 focus-visible:ring-sky-400"
      >
        <motion.span
          animate={{ rotate: open ? 45 : 0 }}
          transition={{ duration: 0.3, ease: 'easeInOut' }}
          className="text-2xl font-light leading-none"
        >
          ＋
        </motion.span>
      </motion.button>
      <p className="text-xs text-neutral-500">{open ? '已展开 · 加号旋转 45° 变叉号' : '点击展开 · 0.3s 旋转形变'}</p>
    </div>
  );
}
