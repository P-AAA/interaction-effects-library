import { useState } from 'react';
import { motion } from 'framer-motion';

/**
 * 不确定进度
 * 进度未知时，一段亮色块在轨道内来回滑动，点击按钮开始或停止
 */
export default function IndeterminateProgress() {
  const [loading, setLoading] = useState(true);

  return (
    <div className="flex h-full flex-col items-center justify-center gap-5 px-6">
      <div className="w-full max-w-xs">
        <div className="flex justify-between text-xs text-neutral-500">
          <span>正在连接服务器</span>
          <span>{loading ? '等待响应…' : '已停止'}</span>
        </div>
        <div className="relative mt-2 h-2 overflow-hidden rounded-full bg-neutral-100">
          {loading && (
            <motion.div
              className="absolute top-0 h-full w-1/3 rounded-full bg-sky-500"
              animate={{ left: ['-33%', '100%'] }}
              transition={{ duration: 1.4, repeat: Infinity, ease: 'easeInOut', repeatType: 'mirror' }}
            />
          )}
        </div>
      </div>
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
