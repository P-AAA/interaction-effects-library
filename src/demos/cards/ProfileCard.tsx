import { useState } from 'react';
import { motion } from 'framer-motion';

/**
 * 个人资料卡片
 * 悬停时卡片上浮 6px、头像放大 1.1 并出现彩色描边；
 * 点“关注”切换为“已关注”，关注数 +1
 */
export default function ProfileCard() {
  const [following, setFollowing] = useState(false);

  return (
    <div className="flex h-full items-center justify-center">
      <motion.div
        whileHover={{ y: -6 }}
        transition={{ type: 'spring', stiffness: 300, damping: 22 }}
        className="w-64 rounded-2xl border border-neutral-200 bg-white p-5 text-center shadow-[0_8px_20px_rgba(0,0,0,0.08)]"
      >
        <motion.div
          whileHover={{ scale: 1.1 }}
          transition={{ type: 'spring', stiffness: 300, damping: 15 }}
          className="mx-auto flex h-16 w-16 items-center justify-center rounded-full bg-gradient-to-br from-violet-500 to-sky-400 text-2xl text-white ring-4 ring-violet-100"
        >
          ✦
        </motion.div>
        <p className="mt-3 font-semibold">林晓月</p>
        <p className="text-xs text-neutral-400">产品设计师 · 上海</p>
        <p className="mt-3 flex justify-center gap-6 text-sm">
          <span><b>{following ? 1281 : 1280}</b> <span className="text-neutral-400">关注者</span></span>
          <span><b>96</b> <span className="text-neutral-400">作品</span></span>
        </p>
        <button
          type="button"
          onClick={() => setFollowing((f) => !f)}
          className={'mt-4 w-full rounded-full py-2 text-sm font-medium transition-colors ' + (following ? 'bg-neutral-100 text-neutral-600' : 'bg-neutral-900 text-white')}
        >
          {following ? '✓ 已关注' : '+ 关注'}
        </button>
      </motion.div>
    </div>
  );
}
