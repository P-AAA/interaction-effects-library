import { useEffect, useRef, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';

/**
 * 保存提示
 * 点击保存，按钮先变加载态，成功后底部浮出“已保存”提示，2.5 秒后自动消失
 */
export default function SaveToast() {
  const [phase, setPhase] = useState<'idle' | 'saving' | 'saved'>('idle');
  const timer = useRef<number | null>(null);

  useEffect(() => {
    return () => {
      if (timer.current) window.clearTimeout(timer.current);
    };
  }, []);

  const save = () => {
    if (phase === 'saving') return;
    if (timer.current) window.clearTimeout(timer.current);
    setPhase('saving');
    timer.current = window.setTimeout(() => {
      setPhase('saved');
      timer.current = window.setTimeout(() => setPhase('idle'), 2500);
    }, 900);
  };

  return (
    <div className="relative h-full overflow-hidden">
      <div className="flex h-full flex-col items-center justify-center gap-3">
        <p className="text-sm text-neutral-500">点击保存，稍等片刻底部浮出提示</p>
        <button
          type="button"
          onClick={save}
          disabled={phase === 'saving'}
          className="flex items-center gap-2 rounded-full bg-neutral-900 px-5 py-2 text-sm font-semibold text-white outline-none disabled:opacity-70 focus-visible:ring-2 focus-visible:ring-sky-500"
        >
          {phase === 'saving' && (
            <span className="h-4 w-4 animate-spin rounded-full border-2 border-white/40 border-t-white" />
          )}
          {phase === 'saving' ? '保存中…' : '保存文档'}
        </button>
      </div>
      <AnimatePresence>
        {phase === 'saved' && (
          <motion.div
            className="absolute bottom-4 left-1/2 flex -translate-x-1/2 items-center gap-2 whitespace-nowrap rounded-full bg-neutral-900 px-4 py-2.5 text-sm text-white shadow-xl"
            initial={{ y: 48, opacity: 0, x: '-50%' }}
            animate={{ y: 0, opacity: 1, x: '-50%' }}
            exit={{ y: 48, opacity: 0, x: '-50%' }}
            transition={{ type: 'spring', stiffness: 400, damping: 28 }}
          >
            <span className="flex h-5 w-5 items-center justify-center rounded-full bg-emerald-500 text-xs">✓</span>
            已保存到云端
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
