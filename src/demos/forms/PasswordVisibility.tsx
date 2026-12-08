import { useState } from 'react';
import { motion } from 'framer-motion';

/**
 * 密码可见切换
 * 点眼睛在明文 / 密文之间切换，切换时图标翻转淡入
 */
export default function PasswordVisibility() {
  const [value, setValue] = useState('Muse-2026');
  const [visible, setVisible] = useState(false);

  return (
    <div className="flex h-full flex-col items-center justify-center gap-3 px-4">
      <div className="flex w-full max-w-xs items-center gap-2 rounded-xl border border-neutral-300 bg-white px-3 py-2.5 focus-within:border-sky-500 focus-within:ring-2 focus-within:ring-sky-200">
        <input
          type={visible ? 'text' : 'password'}
          value={value}
          onChange={(e) => setValue(e.target.value)}
          placeholder="输入密码"
          className="min-w-0 flex-1 text-sm text-neutral-900 outline-none"
        />
        <motion.button
          type="button"
          whileTap={{ scale: 0.85 }}
          onClick={() => setVisible((v) => !v)}
          aria-label={visible ? '隐藏密码' : '显示密码'}
          className="flex shrink-0 items-center gap-1 rounded-md px-1.5 py-1 text-xs font-medium text-neutral-500 transition hover:bg-neutral-100 hover:text-neutral-800"
        >
          <motion.span
            key={String(visible)}
            initial={{ rotateX: 90, opacity: 0 }}
            animate={{ rotateX: 0, opacity: 1 }}
            transition={{ duration: 0.2 }}
            className="text-base leading-none"
          >
            {visible ? '◉' : '◌'}
          </motion.span>
          {visible ? '隐藏' : '显示'}
        </motion.button>
      </div>
      <p className="text-xs text-neutral-500">
        当前状态：{visible ? '明文可见' : '密文隐藏'} · 长度 {value.length} 位
      </p>
    </div>
  );
}
