import { useState } from 'react';
import { motion } from 'framer-motion';

/**
 * 导航主题切换
 * 点击月亮/太阳开关，迷你导航在 300ms 内从浅色平滑过渡到深色，滑块滑动
 */
export default function NavThemeToggle() {
  const [dark, setDark] = useState(false);
  return (
    <div className="flex h-full flex-col items-center justify-center gap-3">
      <motion.div
        animate={{ backgroundColor: dark ? '#171717' : '#ffffff', color: dark ? '#ffffff' : '#171717' }}
        transition={{ duration: 0.3 }}
        className="flex w-full max-w-sm items-center justify-between rounded-xl px-4 py-3 shadow-md ring-1 ring-neutral-200"
      >
        <span className="text-sm font-bold">◆ 导航</span>
        <span className={'text-xs ' + (dark ? 'text-neutral-400' : 'text-neutral-500')}>{dark ? '深色模式' : '浅色模式'}</span>
        <button
          type="button"
          onClick={() => setDark((v) => !v)}
          aria-label="切换主题"
          className={'relative h-7 w-12 rounded-full transition-colors duration-300 ' + (dark ? 'bg-sky-500' : 'bg-neutral-300')}
        >
          <motion.span
            layout
            transition={{ type: 'spring', stiffness: 500, damping: 30 }}
            className={'absolute top-0.5 grid h-6 w-6 place-items-center rounded-full bg-white text-[11px] shadow ' + (dark ? 'right-0.5' : 'left-0.5')}
          >
            {dark ? '☾' : '☀'}
          </motion.span>
        </button>
      </motion.div>
      <p className="text-xs text-neutral-500">点击开关切换导航主题</p>
    </div>
  );
}
