import { useState } from 'react';
import { motion } from 'framer-motion';

/**
 * 脉冲圆点
 * 绿色圆点带向外扩散的脉冲环表示在线，点击切换为灰色离线态
 */
export default function PulseDot() {
  const [online, setOnline] = useState(true);

  return (
    <div className="flex h-full flex-col items-center justify-center gap-6">
      <div className="flex items-center gap-3 rounded-full border border-neutral-200 bg-white px-5 py-3 shadow-sm">
        <span className="relative flex h-3 w-3">
          {online && (
            <motion.span
              className="absolute inline-flex h-full w-full rounded-full bg-emerald-400"
              animate={{ scale: [1, 2.4], opacity: [0.7, 0] }}
              transition={{ duration: 1.6, repeat: Infinity, ease: 'easeOut' }}
            />
          )}
          <span
            className={'relative inline-flex h-3 w-3 rounded-full ' + (online ? 'bg-emerald-500' : 'bg-neutral-400')}
          />
        </span>
        <span className="text-sm font-medium text-neutral-800">{online ? '在线 · 实时同步中' : '离线 · 已断开连接'}</span>
      </div>
      <p className="text-xs text-neutral-500">
        {online ? '脉冲环每 1.6 秒扩散一次，表示服务正常' : '离线时脉冲停止，圆点变灰'}
      </p>
      <button
        type="button"
        onClick={() => setOnline((v) => !v)}
        className="rounded-full bg-neutral-900 px-5 py-2 text-sm font-semibold text-white outline-none focus-visible:ring-2 focus-visible:ring-emerald-500"
      >
        {online ? '模拟断线' : '恢复在线'}
      </button>
    </div>
  );
}
