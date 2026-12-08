import { useState } from 'react';
import { motion } from 'framer-motion';

/**
 * 赞踩选择
 * 赞 / 踩二选一，点击后选中项放大 1.25 倍并变色，计数实时 +1，切换时旧计数回落
 */
export default function LikeDislike() {
  const [choice, setChoice] = useState<'like' | 'dislike' | null>('like');
  const [likes, setLikes] = useState(128);
  const [dislikes, setDislikes] = useState(12);

  const pick = (c: 'like' | 'dislike') => {
    if (choice === c) {
      setChoice(null);
      if (c === 'like') setLikes((n) => n - 1);
      else setDislikes((n) => n - 1);
      return;
    }
    if (choice === 'like') setLikes((n) => n - 1);
    if (choice === 'dislike') setDislikes((n) => n - 1);
    setChoice(c);
    if (c === 'like') setLikes((n) => n + 1);
    else setDislikes((n) => n + 1);
  };

  const btn = (c: 'like' | 'dislike', label: string, count: number, activeClass: string) => (
    <motion.button
      key={c}
      type="button"
      aria-pressed={choice === c}
      onClick={() => pick(c)}
      whileTap={{ scale: 0.88 }}
      animate={{ scale: choice === c ? 1.12 : 1 }}
      transition={{ type: 'spring', stiffness: 500, damping: 20 }}
      className={`flex items-center gap-2 rounded-full px-4 py-2 text-sm font-semibold shadow-sm transition-colors duration-150 ${
        choice === c ? activeClass : 'bg-white text-neutral-500 ring-1 ring-neutral-200'
      }`}
    >
      {label}
      <motion.span
        key={count}
        initial={{ y: -6, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.15 }}
      >
        {count}
      </motion.span>
    </motion.button>
  );

  return (
    <div className="flex h-full flex-col items-center justify-center gap-3">
      <div className="flex gap-3">
        {btn('like', '▲ 赞', likes, 'bg-sky-500 text-white')}
        {btn('dislike', '▼ 踩', dislikes, 'bg-rose-500 text-white')}
      </div>
      <p className="text-xs text-neutral-500">当前选择：{choice === 'like' ? '赞' : choice === 'dislike' ? '踩' : '未选择'} · 再点一次取消</p>
    </div>
  );
}
