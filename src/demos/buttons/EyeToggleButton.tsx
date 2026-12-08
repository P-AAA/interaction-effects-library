import { useState } from 'react';
import { motion } from 'framer-motion';
export default function EyeToggleButton() {
  const [show, setShow] = useState(false);
  return (
    <div className="flex h-full flex-col items-center justify-center gap-3">
      <div className="flex items-center gap-3">
        <div className="rounded-xl border border-neutral-200 bg-white px-4 py-3 text-sm font-medium text-neutral-700 shadow-sm">{show ? '密码 123456' : '密码 ••••••'}</div>
        <motion.button type="button" onClick={() => setShow(!show)} whileTap={{ scale: 0.9 }} aria-label={show ? '隐藏密码' : '显示密码'} className="flex h-11 w-11 items-center justify-center rounded-full border border-neutral-200 bg-white text-xl text-neutral-700 shadow-sm">
          <motion.span key={show ? 'o' : 'c'} initial={{ scale: 0.6, opacity: 0 }} animate={{ scale: 1, opacity: 1 }} transition={{ duration: 0.2 }}>{show ? '◉' : '○'}</motion.span>
        </motion.button>
      </div>
      <p className="text-xs text-neutral-500">点击眼睛 0.2s 切换密码明文与圆点</p>
    </div>
  );
}
