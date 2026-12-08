import { useState } from 'react';
import { motion } from 'framer-motion';

const CELLS = [0, 1, 2, 3, 4, 5, 6, 7, 8];

/**
 * 加载网格
 * 加载时 3×3 方格按对角线依次点亮，点击按钮切换为真实内容
 */
export default function LoadingGrid() {
  const [loading, setLoading] = useState(true);

  return (
    <div className="flex h-full flex-col items-center justify-center gap-5">
      {loading ? (
        <div className="grid grid-cols-3 gap-2">
          {CELLS.map((i) => (
            <motion.span
              key={i}
              className="h-12 w-12 rounded-lg bg-sky-500"
              animate={{ opacity: [0.25, 1, 0.25], scale: [0.92, 1, 0.92] }}
              transition={{ duration: 1.2, repeat: Infinity, delay: i * 0.12, ease: 'easeInOut' }}
            />
          ))}
        </div>
      ) : (
        <motion.div
          className="grid grid-cols-3 gap-2"
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.35, ease: 'easeOut' }}
        >
          {['相册', '音乐', '视频', '文档', '笔记', '日历', '邮件', '地图', '天气'].map((t) => (
            <div
              key={t}
              className="grid h-12 w-12 place-items-center rounded-lg bg-neutral-100 text-xs font-medium text-neutral-700"
            >
              {t}
            </div>
          ))}
        </motion.div>
      )}
      <p className="text-sm text-neutral-500">{loading ? '正在加载应用…' : '应用已加载完成'}</p>
      <button
        type="button"
        onClick={() => setLoading((v) => !v)}
        className="rounded-full bg-neutral-900 px-5 py-2 text-sm font-semibold text-white outline-none focus-visible:ring-2 focus-visible:ring-sky-500"
      >
        {loading ? '完成加载' : '重新加载'}
      </button>
    </div>
  );
}
