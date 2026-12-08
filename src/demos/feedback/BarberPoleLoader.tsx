import { useState } from 'react';

/**
 * 旋转条纹加载
 * 斜条纹在进度条内持续流动表示进行中，点击按钮开始或停止
 */
export default function BarberPoleLoader() {
  const [loading, setLoading] = useState(true);

  return (
    <div className="flex h-full flex-col items-center justify-center gap-5 px-6">
      <div className="w-full max-w-xs">
        <div className="flex justify-between text-xs text-neutral-500">
          <span>正在同步数据</span>
          <span>{loading ? '进行中' : '已暂停'}</span>
        </div>
        <div className="mt-2 h-3 overflow-hidden rounded-full bg-neutral-100">
          <div
            className="h-full w-full"
            style={{
              background:
                'repeating-linear-gradient(-45deg, #0ea5e9 0 12px, #7dd3fc 12px 24px)',
              backgroundSize: '34px 100%',
              animation: loading ? 'barber 0.8s linear infinite' : 'none',
            }}
          />
        </div>
      </div>
      <button
        type="button"
        onClick={() => setLoading((v) => !v)}
        className="rounded-full bg-neutral-900 px-5 py-2 text-sm font-semibold text-white outline-none focus-visible:ring-2 focus-visible:ring-sky-500"
      >
        {loading ? '停止流动' : '开始流动'}
      </button>
      <style>{'@keyframes barber { from { background-position-x: 0; } to { background-position-x: 34px; } }'}</style>
    </div>
  );
}
