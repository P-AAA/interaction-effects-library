import { useState } from 'react';
import { motion } from 'framer-motion';

/**
 * 主题切换器
 * 浅色 / 深色 / 跟随系统三档，选中档带滑块指示器，预览卡片同步换肤
 */
const THEMES = [
  { id: 'light', label: '浅色', icon: '☀' },
  { id: 'dark', label: '深色', icon: '☾' },
  { id: 'auto', label: '跟随系统', icon: '◐' },
] as const;

export default function ThemeSwitcher() {
  const [theme, setTheme] = useState<string>('light');
  const dark = theme === 'dark';
  return (
    <div className="flex h-full flex-col items-center justify-center gap-4 px-6">
      <div
        className={`w-full max-w-[260px] rounded-2xl border p-4 transition-colors duration-300 ${
          dark ? 'border-neutral-700 bg-neutral-900' : 'border-neutral-200 bg-white'
        }`}
      >
        <p className={`text-sm font-semibold ${dark ? 'text-white' : 'text-neutral-900'}`}>预览卡片</p>
        <p className={`mt-1 text-xs ${dark ? 'text-neutral-400' : 'text-neutral-500'}`}>
          当前主题：{THEMES.find((t) => t.id === theme)?.label}
        </p>
        <div className={`mt-3 h-2 w-3/4 rounded-full ${dark ? 'bg-neutral-700' : 'bg-neutral-100'}`} />
        <div className={`mt-2 h-2 w-1/2 rounded-full ${dark ? 'bg-neutral-700' : 'bg-neutral-100'}`} />
      </div>
      <div className="relative flex rounded-full bg-neutral-200 p-1">
        {THEMES.map((t) => (
          <button
            key={t.id}
            type="button"
            onClick={() => setTheme(t.id)}
            className={`relative z-10 rounded-full px-3 py-1.5 text-xs font-medium transition-colors duration-200 ${
              theme === t.id ? 'text-white' : 'text-neutral-600'
            }`}
          >
            {theme === t.id && (
              <motion.span
                layoutId="theme-pill"
                className="absolute inset-0 -z-10 rounded-full bg-neutral-900"
                transition={{ type: 'spring', stiffness: 500, damping: 35 }}
              />
            )}
            {t.icon} {t.label}
          </button>
        ))}
      </div>
      <p className="text-xs text-neutral-500">三档切换 · 指示器弹簧滑动 · 预览卡片同步换肤</p>
    </div>
  );
}
