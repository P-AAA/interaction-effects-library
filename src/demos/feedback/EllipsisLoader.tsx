import { useEffect, useRef, useState } from 'react';

/**
 * 省略号加载
 * “加载中”后面的圆点按 1→2→3 循环出现，点击按钮开始或停止
 */
export default function EllipsisLoader() {
  const [loading, setLoading] = useState(true);
  const [dots, setDots] = useState(1);
  const timer = useRef<number | null>(null);

  useEffect(() => {
    if (!loading) return;
    timer.current = window.setInterval(() => setDots((d) => (d % 3) + 1), 450);
    return () => {
      if (timer.current) window.clearInterval(timer.current);
    };
  }, [loading]);

  return (
    <div className="flex h-full flex-col items-center justify-center gap-6">
      <p className="text-lg font-medium text-neutral-800">
        {loading ? '加载中' + '.'.repeat(dots) : '加载已停止'}
      </p>
      <p className="text-xs text-neutral-500">圆点每 450ms 增加一个，1→2→3 循环</p>
      <button
        type="button"
        onClick={() => setLoading((v) => !v)}
        className="rounded-full bg-neutral-900 px-5 py-2 text-sm font-semibold text-white outline-none focus-visible:ring-2 focus-visible:ring-sky-500"
      >
        {loading ? '停止' : '开始'}
      </button>
    </div>
  );
}
