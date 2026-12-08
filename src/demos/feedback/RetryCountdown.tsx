import { useEffect, useRef, useState } from 'react';

type Phase = 'error' | 'countdown' | 'loading' | 'ok';

/**
 * 重试倒计时
 * 加载失败后 5 秒倒计时自动重试，可点“立即重试”或“取消”
 */
export default function RetryCountdown() {
  const [phase, setPhase] = useState<Phase>('error');
  const [left, setLeft] = useState(5);
  const timer = useRef<number | null>(null);

  useEffect(() => {
    return () => { if (timer.current) { window.clearInterval(timer.current); window.clearTimeout(timer.current); } };
  }, []);

  const stop = () => { if (timer.current) { window.clearInterval(timer.current); window.clearTimeout(timer.current); } };
  const goLoading = () => {
    setPhase('loading');
    timer.current = window.setTimeout(() => setPhase('ok'), 1000);
  };
  const startCountdown = () => {
    setLeft(5);
    setPhase('countdown');
    timer.current = window.setInterval(() => {
      setLeft((v) => {
        if (v <= 1) { stop(); goLoading(); return 0; }
        return v - 1;
      });
    }, 1000);
  };

  const darkBtn = 'rounded-full bg-neutral-900 px-5 py-2 text-sm font-semibold text-white outline-none focus-visible:ring-2 focus-visible:ring-sky-500';
  const ghostBtn = 'rounded-full border border-neutral-300 bg-white px-5 py-2 text-sm font-semibold text-neutral-700 outline-none focus-visible:ring-2 focus-visible:ring-sky-500';

  return (
    <div className="flex h-full flex-col items-center justify-center gap-4 px-6 text-center">
      {phase === 'ok' ? (
        <div className="flex flex-col items-center gap-3">
          <span className="flex h-14 w-14 items-center justify-center rounded-full bg-emerald-100 text-2xl text-emerald-600">✓</span>
          <p className="text-sm font-semibold text-neutral-900">内容加载成功</p>
          <button type="button" onClick={() => setPhase('error')} className={ghostBtn}>模拟再次失败</button>
        </div>
      ) : (
        <div className="flex flex-col items-center gap-3">
          <span className="flex h-14 w-14 items-center justify-center rounded-full bg-red-50 text-2xl text-red-500">✕</span>
          <p className="text-sm font-semibold text-neutral-900">加载失败</p>
          <p className="text-xs text-neutral-500">
            {phase === 'countdown' && left + ' 秒后自动重试'}
            {phase === 'loading' && '正在重新加载…'}
            {phase === 'error' && '请检查网络连接'}
          </p>
          {phase === 'countdown' && (
            <div className="h-2 w-48 overflow-hidden rounded-full bg-neutral-100">
              <div className="h-full rounded-full bg-sky-500 transition-all duration-1000 ease-linear" style={{ width: (left / 5) * 100 + '%' }} />
            </div>
          )}
          <div className="flex gap-2">
            {phase === 'error' && <button type="button" onClick={startCountdown} className={darkBtn}>开启自动重试</button>}
            {phase === 'countdown' && (
              <>
                <button type="button" onClick={() => { stop(); goLoading(); }} className={darkBtn}>立即重试</button>
                <button type="button" onClick={() => { stop(); setPhase('error'); }} className={ghostBtn}>取消</button>
              </>
            )}
            {phase === 'loading' && <span className="h-8 w-8 animate-spin rounded-full border-[3px] border-neutral-300 border-t-sky-500" />}
          </div>
        </div>
      )}
    </div>
  );
}
