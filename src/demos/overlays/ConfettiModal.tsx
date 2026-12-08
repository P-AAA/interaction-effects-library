import { useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';

/**
 * 庆祝弹窗
 * 点击领取后弹窗弹入，同时 16 片彩带从顶部以不同速度、角度
 * 下落旋转 1.2 秒，营造庆祝粒子效果
 */
export default function ConfettiModal() {
  const [open, setOpen] = useState(false);
  const pieces = Array.from({ length: 16 }, (_, i) => ({
    left: (i * 61) % 100,
    delay: (i % 5) * 0.06,
    rotate: (i * 47) % 360,
    color: ['#f59e0b', '#ef4444', '#10b981', '#0ea5e9', '#8b5cf6'][i % 5],
  }));

  return (
    <div className="relative h-full w-full overflow-hidden">
      <div className="flex h-full flex-col items-center justify-center gap-3">
        <button
          type="button"
          onClick={() => setOpen(true)}
          className="rounded-xl bg-neutral-900 px-4 py-2 text-sm font-medium text-white outline-none focus-visible:ring-2 focus-visible:ring-sky-500"
        >
          领取奖励
        </button>
        <p className="text-xs text-neutral-500">弹窗弹入时彩带粒子下落庆祝</p>
      </div>

      <AnimatePresence>
        {open && (
          <>
            <motion.div
              className="absolute inset-0 bg-black/45"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.18 }}
              onClick={() => setOpen(false)}
            />
            <div className="pointer-events-none absolute inset-0 overflow-hidden">
              {pieces.map((p, i) => (
                <motion.span
                  key={i}
                  className="absolute h-2.5 w-1.5 rounded-sm"
                  style={{ left: p.left + '%', top: -12, background: p.color }}
                  initial={{ y: 0, rotate: 0, opacity: 1 }}
                  animate={{ y: 320, rotate: p.rotate + 360, opacity: 0 }}
                  transition={{ duration: 1.2, delay: p.delay, ease: 'easeIn' }}
                />
              ))}
            </div>
            <motion.div
              className="absolute left-1/2 top-1/2 w-60 rounded-2xl bg-white p-5 text-center shadow-2xl"
              initial={{ opacity: 0, scale: 0.7, x: '-50%', y: '-50%' }}
              animate={{ opacity: 1, scale: 1, x: '-50%', y: '-50%' }}
              exit={{ opacity: 0, scale: 0.8, x: '-50%', y: '-50%' }}
              transition={{ type: 'spring', stiffness: 340, damping: 20 }}
            >
              <p className="text-3xl">★</p>
              <p className="mt-2 text-sm font-semibold">恭喜获得 7 天会员</p>
              <p className="mt-1 text-xs text-neutral-500">奖励已发放到你的账户</p>
              <button
                type="button"
                onClick={() => setOpen(false)}
                className="mt-4 w-full rounded-lg bg-neutral-900 py-2 text-xs font-medium text-white"
              >
                开心收下
              </button>
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </div>
  );
}
