import { useState } from 'react';
import { motion } from 'framer-motion';

/**
 * 卡片主题切换
 * 点击开关，卡片在 0.4s 内由浅色主题过渡到深色主题，月亮图标旋转 180° 出现
 */
export default function CardThemeSwitch() {
  const [dark, setDark] = useState(false);

  return (
    <div className="flex h-full flex-col items-center justify-center gap-3">
      <motion.div
        animate={{
          backgroundColor: dark ? '#171717' : '#ffffff',
          color: dark ? '#fafafa' : '#171717',
          borderColor: dark ? '#404040' : '#e5e5e5',
        }}
        transition={{ duration: 0.4, ease: 'easeInOut' }}
        className="w-64 rounded-2xl border p-5 shadow-[0_8px_20px_rgba(0,0,0,0.08)]"
      >
        <div className="flex items-start justify-between">
          <motion.span
            animate={{ rotate: dark ? 180 : 0 }}
            transition={{ duration: 0.4, ease: 'easeInOut' }}
            className="text-2xl"
          >
            {dark ? '☾' : '☀'}
          </motion.span>
          <button
            type="button"
            role="switch"
            aria-checked={dark}
            onClick={() => setDark((d) => !d)}
            className={'relative h-6 w-11 rounded-full transition-colors duration-300 outline-none focus-visible:ring-2 focus-visible:ring-sky-500 ' + (dark ? 'bg-sky-500' : 'bg-neutral-300')}
          >
            <motion.span
              animate={{ x: dark ? 20 : 0 }}
              transition={{ type: 'spring', stiffness: 400, damping: 28 }}
              className="absolute left-[2px] top-[2px] h-5 w-5 rounded-full bg-white shadow"
            />
          </button>
        </div>
        <p className="mt-3 font-semibold">卡片主题切换</p>
        <p className={'mt-1 text-xs leading-5 transition-colors duration-300 ' + (dark ? 'text-neutral-400' : 'text-neutral-500')}>
          点击右上角开关，卡片在 0.4s 内由浅色过渡到深色，图标同步旋转 180°。
        </p>
        <p className="mt-3">
          <span className={'rounded-full px-3 py-1 text-[11px] font-medium ' + (dark ? 'bg-white/10 text-sky-300' : 'bg-sky-50 text-sky-600')}>
            当前：{dark ? '深色主题' : '浅色主题'}
          </span>
        </p>
      </motion.div>
      <p className="text-xs text-neutral-500">主题过渡 0.4s · 开关弹簧 spring(400, 28)</p>
    </div>
  );
}
