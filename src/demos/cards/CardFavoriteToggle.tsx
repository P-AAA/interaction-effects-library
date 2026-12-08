import { useState } from 'react';
import { motion } from 'framer-motion';

/**
 * 卡片收藏切换
 * 点爱心时爱心在 0.25s 内由空心变实心红、弹跳放大到 1.4 再回 1，
 * 收藏数 +1；再点取消，数字 -1
 */
export default function CardFavoriteToggle() {
  const [fav, setFav] = useState(false);
  const count = fav ? 129 : 128;

  return (
    <div className="flex h-full items-center justify-center">
      <div className="w-64 overflow-hidden rounded-2xl border border-neutral-200 bg-white shadow-[0_8px_20px_rgba(0,0,0,0.08)]">
        <div className="flex h-28 items-center justify-center bg-gradient-to-br from-rose-400 to-orange-300 text-5xl text-white">✿</div>
        <div className="flex items-center justify-between p-4">
          <div>
            <p className="text-sm font-semibold">春日花市</p>
            <p className="mt-0.5 text-xs text-neutral-400">{count} 人收藏</p>
          </div>
          <motion.button
            type="button"
            aria-label={fav ? '取消收藏' : '收藏'}
            whileTap={{ scale: 0.8 }}
            onClick={() => setFav((f) => !f)}
            className="flex h-10 w-10 items-center justify-center rounded-full bg-neutral-100"
          >
            <motion.span
              key={String(fav)}
              initial={{ scale: 0.6 }}
              animate={{ scale: [1.4, 1] }}
              transition={{ duration: 0.25 }}
              className={'text-xl ' + (fav ? 'text-rose-500' : 'text-neutral-400')}
            >
              {fav ? '♥' : '♡'}
            </motion.span>
          </motion.button>
        </div>
      </div>
    </div>
  );
}
