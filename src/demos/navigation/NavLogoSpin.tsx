import { useState } from 'react';
import { motion } from 'framer-motion';

const LINKS = ['首页', '产品', '关于'];

/**
 * 导航标志旋转
 * 悬停标志时菱形标志旋转 360°，点击切换导航选中项并让标志弹跳一下
 */
export default function NavLogoSpin() {
  const [active, setActive] = useState(0);
  const [spin, setSpin] = useState(0);
  return (
    <div className="flex h-full flex-col items-center justify-center gap-3">
      <div className="flex w-full max-w-sm items-center justify-between rounded-xl bg-white px-4 py-3 shadow-md ring-1 ring-neutral-200">
        <motion.button
          type="button"
          onClick={() => setSpin((s) => s + 1)}
          whileHover={{ rotate: 360 }}
          animate={{ rotate: spin * 360 }}
          transition={{ duration: 0.5, ease: 'easeInOut' }}
          className="grid h-9 w-9 place-items-center rounded-lg bg-neutral-900 text-lg text-white"
          aria-label="标志"
        >
          ◆
        </motion.button>
        <nav className="flex gap-4">
          {LINKS.map((t, i) => (
            <button
              key={t}
              type="button"
              onClick={() => {
                setActive(i);
                setSpin((s) => s + 1);
              }}
              className={'text-sm transition-colors ' + (active === i ? 'font-semibold text-neutral-900 underline' : 'text-neutral-500 hover:text-neutral-900')}
            >
              {t}
            </button>
          ))}
        </nav>
      </div>
      <p className="text-xs text-neutral-500">悬停标志旋转 360° · 点击导航项标志也转一圈：{LINKS[active]}</p>
    </div>
  );
}
