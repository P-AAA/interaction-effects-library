import { useState } from 'react';
import { motion } from 'framer-motion';

/**
 * 卡片形态变形
 * 点击卡片时它在 0.5s 内由 256×176 的圆角矩形变形为 176×176 的圆形头像卡，
 * 圆角由 16px 变为 50%，文字淡出、头像符号放大显现；再点变回
 */
export default function CardMorph() {
  const [morphed, setMorphed] = useState(false);

  return (
    <div className="flex h-full flex-col items-center justify-center gap-3">
      <motion.div
        onClick={() => setMorphed((m) => !m)}
        animate={{
          width: morphed ? 176 : 256,
          height: 176,
          borderRadius: morphed ? 88 : 16,
        }}
        transition={{ duration: 0.5, ease: [0.34, 1.56, 0.64, 1] }}
        className="flex cursor-pointer select-none flex-col items-center justify-center overflow-hidden bg-gradient-to-br from-violet-500 to-sky-400 p-5 text-center text-white shadow-xl"
      >
        <motion.span animate={{ scale: morphed ? 1.6 : 1 }} transition={{ duration: 0.4 }} className="text-3xl">✦</motion.span>
        {!morphed && (
          <>
            <p className="mt-2 font-semibold">卡片形态变形</p>
            <p className="mt-1 text-xs leading-5 text-white/80">点击我，矩形卡片会变形为圆形；再点变回来。</p>
          </>
        )}
        {morphed && <p className="mt-2 text-sm font-semibold">林晓月</p>}
      </motion.div>
      <p className="text-xs text-neutral-400">{morphed ? '当前：圆形头像卡' : '当前：矩形卡片'}</p>
    </div>
  );
}
