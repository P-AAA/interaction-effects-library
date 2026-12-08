import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

const LANGS = [
  { code: 'zh', label: '中文', nav: ['首页', '产品', '关于'] },
  { code: 'en', label: 'English', nav: ['Home', 'Products', 'About'] },
  { code: 'ja', label: '日本語', nav: ['ホーム', '製品', '会社概要'] },
];

/**
 * 导航语言切换
 * 点击语言按钮展开下拉，切换语言后导航文字即时变为对应语言
 */
export default function NavLanguageSwitch() {
  const [open, setOpen] = useState(false);
  const [lang, setLang] = useState(0);
  return (
    <div className="flex h-full flex-col items-center justify-center gap-3">
      <div className="flex h-12 w-full max-w-sm items-center justify-between rounded-xl bg-neutral-900 px-4 text-white">
        <nav className="flex gap-4 text-sm">
          {LANGS[lang].nav.map((t) => (
            <button key={t} type="button" className="hover:text-neutral-300">{t}</button>
          ))}
        </nav>
        <div className="relative">
          <button
            type="button"
            onClick={() => setOpen((v) => !v)}
            className="flex items-center gap-1 rounded-full bg-white/10 px-3 py-1.5 text-xs"
          >
            ◍ {LANGS[lang].label} {open ? '▴' : '▾'}
          </button>
          <AnimatePresence>
            {open && (
              <motion.ul
                initial={{ opacity: 0, y: -6, scale: 0.96 }}
                animate={{ opacity: 1, y: 0, scale: 1 }}
                exit={{ opacity: 0, y: -6, scale: 0.96 }}
                transition={{ duration: 0.18 }}
                className="absolute right-0 top-full z-10 mt-2 w-28 overflow-hidden rounded-xl bg-white py-1 text-sm text-neutral-700 shadow-xl ring-1 ring-neutral-200"
              >
                {LANGS.map((l, i) => (
                  <li key={l.code}>
                    <button
                      type="button"
                      onClick={() => {
                        setLang(i);
                        setOpen(false);
                      }}
                      className={'block w-full px-3 py-2 text-left hover:bg-neutral-100 ' + (lang === i ? 'font-semibold text-sky-600' : '')}
                    >
                      {l.label}
                    </button>
                  </li>
                ))}
              </motion.ul>
            )}
          </AnimatePresence>
        </div>
      </div>
      <p className="text-xs text-neutral-500">当前语言：{LANGS[lang].label}</p>
    </div>
  );
}
