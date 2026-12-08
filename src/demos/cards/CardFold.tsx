import { useState } from 'react';
import { motion } from 'framer-motion';

/**
 * 卡片折叠
 * 点击卡片下半部分时，它绕顶部折线在 0.4s 内向上折起 rotateX -75°，
 * 露出下方隐藏的备注区；再点展开回平
 */
export default function CardFold() {
  const [folded, setFolded] = useState(false);

  return (
    <div className="flex h-full flex-col items-center justify-center gap-3" style={{ perspective: 700 }}>
      <div className="w-64">
        <div className="rounded-t-2xl border border-b-0 border-neutral-200 bg-white p-5 pb-3 shadow-[0_8px_20px_rgba(0,0,0,0.08)]">
          <p className="font-semibold">会议纪要</p>
          <p className="mt-1 text-xs leading-5 text-neutral-500">12 月第 2 周产品评审会，讨论了新版首页的三个方案。</p>
        </div>
        <motion.div
          onClick={() => setFolded((f) => !f)}
          animate={{ rotateX: folded ? -75 : 0 }}
          transition={{ duration: 0.4, ease: 'easeInOut' }}
          style={{ transformOrigin: 'top' }}
          className="cursor-pointer rounded-b-2xl border border-t border-dashed border-neutral-200 bg-amber-50 p-4 text-center shadow-[0_8px_20px_rgba(0,0,0,0.08)]"
        >
          <p className="text-xs font-medium text-amber-700">{folded ? '已折起 · 点击展开' : '⌄ 点击折起下半部分'}</p>
          {!folded && <p className="mt-1 text-xs leading-5 text-amber-600/80">备注：方案 B 需补一张空状态图，周五前发给设计组。</p>}
        </motion.div>
      </div>
      <p className="text-xs text-neutral-400">折叠角度 -75° · 时长 0.4s</p>
    </div>
  );
}
