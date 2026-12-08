import { useEffect, useRef, useState } from 'react';
import { motion } from 'framer-motion';

/**
 * 网络错误重试
 * 模拟加载失败，点击重试后按钮进入加载态，1.2 秒后成功加载出内容
 */
export default function RetryError() {
  const [phase, setPhase] = useState<'error' | 'loading' | 'ok'>('error');
  const timer = useRef<number | null>(null);

  useEffect(() => {
    return () => {
      if (timer.current) window.clearTimeout(timer.current);
    };
  }, []);

  const retry = () => {
    setPhase('loading');
    timer.current = window.setTimeout(() => setPhase('ok'), 1200);
  };

  return (
    <div className="flex h-full flex-col items-center justify-center gap-4 px-6">
      {phase === 'ok' ? (
        <motion.div
          className="flex w-full max-w-xs flex-col gap-2"
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.35, ease: 'easeOut' }}
        >
          {['今日头条：新功能上线', '产品周报 #24', '团队分享：设计走查'].map((t) => (
            <div key={t} className="rounded-xl border border-neutral-200 bg-white px-4 py-3 text-sm text-neutral-700 shadow-sm">
              {t}
            </div>
          ))}
          <button
            type="button"
            onClick={() => setPhase('error')}
            className="mt-1 rounded-full border border-neutral-300 bg-white px-5 py-2 text-sm font-semibold text-neutral-700 outline-none focus-visible:ring-2 focus-visible:ring-sky-500"
          >
            模拟再次断网
          </button>
        </motion.div>
      ) : (
        <motion.div
          className="flex flex-col items-center gap-3 text-center"
          initial={{ opacity: 0, scale: 0.96 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.3, ease: 'easeOut' }}
        >
          <span className="flex h-14 w-14 items-center justify-center rounded-full bg-red-50 text-2xl text-red-500">
            ✕
          </span>
          <p className="text-sm font-semibold text-neutral-900">网络连接失败</p>
          <p className="text-xs text-neutral-500">请检查网络后重试，或稍后再试。</p>
          <motion.button
            type="button"
            onClick={retry}
            disabled={phase === 'loading'}
            whileTap={{ scale: 0.94 }}
            className="mt-1 flex items-center gap-2 rounded-full bg-red-500 px-5 py-2 text-sm font-semibold text-white outline-none disabled:opacity-80 focus-visible:ring-2 focus-visible:ring-red-700"
          >
            {phase === 'loading' && (
              <span className="h-4 w-4 animate-spin rounded-full border-2 border-white/40 border-t-white" />
            )}
            {phase === 'loading' ? '重试中…' : '重新加载'}
          </motion.button>
        </motion.div>
      )}
    </div>
  );
}
