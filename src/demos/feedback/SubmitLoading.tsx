import { useEffect, useRef, useState } from 'react';
import { motion } from 'framer-motion';

/**
 * 提交加载
 * 点击提交，按钮依次经历加载转圈、成功变绿两个状态，2 秒后恢复
 */
export default function SubmitLoading() {
  const [phase, setPhase] = useState<'idle' | 'loading' | 'success'>('idle');
  const timer = useRef<number | null>(null);

  useEffect(() => {
    return () => {
      if (timer.current) window.clearTimeout(timer.current);
    };
  }, []);

  const submit = () => {
    if (phase !== 'idle') return;
    setPhase('loading');
    timer.current = window.setTimeout(() => {
      setPhase('success');
      timer.current = window.setTimeout(() => setPhase('idle'), 2000);
    }, 1500);
  };

  return (
    <div className="flex h-full flex-col items-center justify-center gap-4">
      <motion.button
        type="button"
        onClick={submit}
        disabled={phase !== 'idle'}
        whileTap={phase === 'idle' ? { scale: 0.96 } : undefined}
        animate={
          phase === 'success'
            ? { backgroundColor: '#10b981', width: 168 }
            : { backgroundColor: '#171717', width: 148 }
        }
        transition={{ duration: 0.3, ease: 'easeInOut' }}
        className="flex items-center justify-center gap-2 rounded-full py-2.5 text-sm font-semibold text-white outline-none disabled:opacity-100 focus-visible:ring-2 focus-visible:ring-sky-500"
      >
        {phase === 'loading' && (
          <span className="h-4 w-4 animate-spin rounded-full border-2 border-white/40 border-t-white" />
        )}
        {phase === 'success' && <span className="text-base">✓</span>}
        {phase === 'idle' && '提交表单'}
        {phase === 'loading' && '提交中…'}
        {phase === 'success' && '提交成功'}
      </motion.button>
      <p className="text-xs text-neutral-500">
        {phase === 'idle' && '点击按钮开始提交'}
        {phase === 'loading' && '正在上传表单数据…'}
        {phase === 'success' && '服务器已收到你的表单'}
      </p>
    </div>
  );
}
