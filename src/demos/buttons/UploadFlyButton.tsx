import { useState } from 'react';
import { motion } from 'framer-motion';

type Phase = 'idle' | 'flying' | 'done';

/**
 * 上传飞入按钮
 * 点击箭头 0.5s 向上飞出 32px 淡出，✓ 弹出后 1.45s 复位
 */
export default function UploadFlyButton() {
  const [phase, setPhase] = useState<Phase>('idle');
  const upload = () => {
    if (phase !== 'idle') return;
    setPhase('flying');
    window.setTimeout(() => setPhase('done'), 550);
    window.setTimeout(() => setPhase('idle'), 2000);
  };
  return (
    <div className="flex h-full flex-col items-center justify-center gap-3">
      <motion.button
        type="button"
        onClick={upload}
        whileTap={{ scale: 0.95 }}
        className="relative flex h-12 w-44 items-center justify-center gap-2 overflow-hidden rounded-2xl bg-indigo-600 text-sm font-semibold text-white shadow-lg shadow-indigo-600/30 outline-none focus-visible:ring-2 focus-visible:ring-sky-500"
      >
        <motion.span
          animate={
            phase === 'flying'
              ? { y: -32, opacity: 0 }
              : phase === 'done'
                ? { y: 0, opacity: 0 }
                : { y: 0, opacity: 1 }
          }
          transition={{ duration: 0.5, ease: 'easeIn' }}
          className="inline-block text-lg"
        >
          ↑
        </motion.span>
        {phase === 'done' && (
          <motion.span
            initial={{ scale: 0 }}
            animate={{ scale: 1 }}
            transition={{ type: 'spring', stiffness: 400, damping: 15 }}
            className="text-lg"
          >
            ✓
          </motion.span>
        )}
        <span>{phase === 'done' ? '上传完成' : '上传文件'}</span>
      </motion.button>
      <p className="text-xs text-neutral-500">点击箭头 0.5s 向上飞出 32px 淡出，✓ 弹出后 1.45s 复位</p>
    </div>
  );
}
