import { useState } from 'react';
import { motion } from 'framer-motion';

/**
 * 翻转卡片
 * 点击后整卡绕 Y 轴翻转 180°（0.6s），正反两面 backface 隐藏
 */
export default function FlipCard() {
  const [flipped, setFlipped] = useState(false);

  return (
    <div className="flex h-full flex-col items-center justify-center gap-3" style={{ perspective: 900 }}>
      <motion.button
        type="button"
        onClick={() => setFlipped((f) => !f)}
        animate={{ rotateY: flipped ? 180 : 0 }}
        transition={{ duration: 0.6, ease: [0.4, 0, 0.2, 1] }}
        style={{ transformStyle: 'preserve-3d' }}
        className="relative h-44 w-64 outline-none focus-visible:ring-2 focus-visible:ring-sky-500"
      >
        <div
          className="absolute inset-0 flex flex-col justify-between rounded-2xl bg-neutral-900 p-5 text-left text-white shadow-xl"
          style={{ backfaceVisibility: 'hidden' }}
        >
          <span className="text-2xl">✦</span>
          <div>
            <p className="text-lg font-bold">今日推荐</p>
            <p className="text-xs opacity-70">点击翻到背面看详情</p>
          </div>
        </div>
        <div
          className="absolute inset-0 flex flex-col justify-between rounded-2xl border border-neutral-200 bg-white p-5 text-left shadow-xl"
          style={{ backfaceVisibility: 'hidden', transform: 'rotateY(180deg)' }}
        >
          <p className="text-sm font-semibold">背面详情</p>
          <p className="text-xs leading-5 text-neutral-500">每天一篇精选内容，涵盖设计、效率与灵感，阅读约 3 分钟。</p>
          <span className="text-xs text-sky-600">再次点击翻回 →</span>
        </div>
      </motion.button>
      <p className="text-xs text-neutral-500">{flipped ? '背面 · 已翻转 180°' : '正面 · 点击翻转'}</p>
    </div>
  );
}
