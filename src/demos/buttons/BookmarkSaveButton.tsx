import { useState } from 'react';
import { motion } from 'framer-motion';
export default function BookmarkSaveButton() {
  const [saved, setSaved] = useState(false);
  return (
    <div className="flex h-full flex-col items-center justify-center gap-3">
      <motion.button type="button" onClick={() => setSaved(!saved)} whileTap={{ scale: 0.92 }} animate={{ backgroundColor: saved ? '#f59e0b' : '#ffffff', borderColor: saved ? '#f59e0b' : '#d4d4d4' }} className="flex items-center gap-2 rounded-2xl border px-6 py-3 text-sm font-semibold text-neutral-700 shadow-sm">
        <motion.span animate={saved ? { scale: [1, 1.5, 1], rotate: [0, -12, 0] } : {}} transition={{ duration: 0.4 }} className={saved ? 'text-white' : 'text-amber-500'}>{saved ? '★' : '☆'}</motion.span>
        <span className={saved ? 'text-white' : ''}>{saved ? '已收藏' : '收藏文章'}</span>
      </motion.button>
      <p className="text-xs text-neutral-500">点击收藏星星 0.4s 放大 1.5 倍带 -12° 摇摆</p>
    </div>
  );
}
