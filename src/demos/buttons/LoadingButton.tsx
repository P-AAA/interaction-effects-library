import { useRef, useState } from 'react';
import { motion } from 'framer-motion';

type Phase = 'idle' | 'loading' | 'success';

/**
 * 加载按钮
 * 点击 → 转圈加载 1.5s → 成功勾 1.2s → 回到初始态
 */
export default function LoadingButton() {
  const [phase, setPhase] = useState<Phase>('idle');
  const timer = useRef<number | null>(null);

  const start = () => {
    if (phase !== 'idle') return;
    setPhase('loading');
    timer.current = window.setTimeout(() => {
      setPhase('success');
      timer.current = window.setTimeout(() => setPhase('idle'), 1200);
    }, 1500);
  };

  return (
    <div className="flex h-full flex-col items-center justify-center gap-3">
      <motion.button
        type="button"
        onClick={start}
        disabled={phase !== 'idle'}
        whileTap={phase === 'idle' ? { scale: 0.96 } : undefined}
        className={`flex w-40 items-center justify-center gap-2 rounded-2xl px-6 py-3 text-sm font-semibold text-white shadow-lg outline-none transition-colors duration-300 focus-visible:ring-2 focus-visible:ring-sky-500 ${
          phase === 'success' ? 'bg-emerald-500 shadow-emerald-500/25' : 'bg-indigo-600 shadow-indigo-600/25'
        } disabled:cursor-wait`}
      >
        {phase === 'loading' && (
          <span className="h-4 w-4 animate-spin rounded-full border-2 border-white/40 border-t-white" />
        )}
        {phase === 'success' && <span className="text-base leading-none">✓</span>}
        {phase === 'idle' && '提交'}
        {phase === 'loading' && '提交中…'}
        {phase === 'success' && '提交成功'}
      </motion.button>
      <p className="text-xs text-neutral-500">加载 1.5s → 成功 1.2s → 自动复位</p>
    </div>
  );
}
