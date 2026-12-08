import { useEffect, useRef, useState } from 'react';
import { motion } from 'framer-motion';

/**
 * 异步状态提示
 * 点击保存：提示先显示加载旋转，1.2 秒后自动切换为成功勾选
 * 灵感：toast.promise / NotifyX Promise 提示
 */
type Phase = 'idle' | 'loading' | 'success';

export default function PromiseToast() {
  const [phase, setPhase] = useState<Phase>('idle');
  const timer = useRef<number | null>(null);

  useEffect(() => {
    return () => {
      if (timer.current) window.clearTimeout(timer.current);
    };
  }, []);

  const save = () => {
    if (timer.current) window.clearTimeout(timer.current);
    setPhase('loading');
    timer.current = window.setTimeout(() => setPhase('success'), 1200);
  };

  return (
    <div className="flex h-full flex-col items-center justify-center gap-6">
      <div className="relative flex h-44 w-80 items-center justify-center overflow-hidden rounded-2xl bg-white shadow-lg ring-1 ring-neutral-200">
        {phase !== 'idle' && (
          <motion.div
            className="flex items-center gap-3 rounded-xl bg-neutral-900 px-4 py-3 text-sm text-white shadow-xl"
            initial={{ y: 16, opacity: 0, scale: 0.95 }}
            animate={{ y: 0, opacity: 1, scale: 1 }}
            transition={{ duration: 0.25, ease: 'easeOut' }}
          >
            {phase === 'loading' ? (
              <>
                <span className="h-4 w-4 animate-spin rounded-full border-2 border-neutral-600 border-t-white" />
                正在保存…
              </>
            ) : (
              <>
                <span className="flex h-5 w-5 items-center justify-center rounded-full bg-emerald-500 text-xs">✓</span>
                保存成功
              </>
            )}
          </motion.div>
        )}
        {phase === 'idle' && <p className="text-xs text-neutral-400">点击保存，观察提示的状态变化</p>}
      </div>
      <button
        type="button"
        onClick={save}
        className="rounded-full bg-neutral-900 px-5 py-2 text-sm font-semibold text-white outline-none focus-visible:ring-2 focus-visible:ring-sky-500"
      >
        保存设置
      </button>
    </div>
  );
}
