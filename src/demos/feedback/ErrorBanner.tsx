import { useEffect, useRef, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';

type Phase = 'idle' | 'error' | 'retrying' | 'ok';

/**
 * 错误提示条
 * 点击触发，红色提示条从容器顶部滑下，带“重试”按钮，点击重试后变为成功态
 */
export default function ErrorBanner() {
  const [state, setState] = useState<Phase>('idle');
  const timer = useRef<number | null>(null);

  useEffect(() => {
    return () => { if (timer.current) window.clearTimeout(timer.current); };
  }, []);

  const retry = () => {
    setState('retrying');
    timer.current = window.setTimeout(() => setState('ok'), 1200);
  };
  const ok = state === 'ok';
  const visible = state !== 'idle';

  return (
    <div className="relative h-full overflow-hidden">
      <div className="flex h-full flex-col items-center justify-center gap-3">
        <p className="text-sm text-neutral-500">点击按钮，顶部滑下一条错误提示</p>
        <button type="button" onClick={() => setState('error')} className="rounded-full bg-neutral-900 px-5 py-2 text-sm font-semibold text-white outline-none focus-visible:ring-2 focus-visible:ring-red-500">触发错误提示</button>
      </div>
      <AnimatePresence>
        {visible && (
          <motion.div
            className={'absolute left-4 right-4 top-4 flex items-center gap-3 rounded-xl border px-4 py-3 text-sm shadow-lg ' + (ok ? 'border-emerald-200 bg-emerald-50 text-emerald-800' : 'border-red-200 bg-red-50 text-red-800')}
            initial={{ y: -64, opacity: 0 }} animate={{ y: 0, opacity: 1 }} exit={{ y: -64, opacity: 0 }}
            transition={{ type: 'spring', stiffness: 380, damping: 30 }}
          >
            <span className={'flex h-6 w-6 shrink-0 items-center justify-center rounded-full text-xs text-white ' + (ok ? 'bg-emerald-500' : 'bg-red-500')}>{ok ? '✓' : '!'}</span>
            <span className="flex-1">
              {state === 'error' && '保存失败，服务器返回了错误。'}
              {state === 'retrying' && '正在重新提交…'}
              {ok && '重试成功，内容已保存。'}
            </span>
            {state === 'error' && (
              <button type="button" onClick={retry} className="rounded-full bg-red-500 px-3 py-1 text-xs font-semibold text-white outline-none focus-visible:ring-2 focus-visible:ring-red-700">重试</button>
            )}
            <button type="button" onClick={() => setState('idle')} className="outline-none hover:opacity-70 focus-visible:ring-2 focus-visible:ring-red-500" aria-label="关闭提示">✕</button>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
