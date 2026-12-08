import { useState } from 'react';
import { motion } from 'framer-motion';

const RINGS = [0, 1, 2];

/**
 * 涟漪加载
 * 三个圆环从中心依次向外扩散淡出，点击按钮开始或停止
 */
export default function RippleLoader() {
  const [loading, setLoading] = useState(true);

  return (
    <div className="flex h-full flex-col items-center justify-center gap-6">
      <div className="relative grid h-28 w-28 place-items-center">
        {loading &&
          RINGS.map((i) => (
            <motion.span
              key={i}
              className="absolute h-16 w-16 rounded-full border-2 border-sky-500"
              initial={{ scale: 0.4, opacity: 0.9 }}
              animate={{ scale: 1.8, opacity: 0 }}
              transition={{ duration: 1.8, repeat: Infinity, delay: i * 0.6, ease: 'easeOut' }}
            />
          ))}
        <span className="relative grid h-12 w-12 place-items-center rounded-full bg-sky-500 text-lg text-white">
          ◉
        </span>
      </div>
      <p className="text-sm text-neutral-500">{loading ? '正在搜索附近设备…' : '已停止搜索'}</p>
      <button
        type="button"
        onClick={() => setLoading((v) => !v)}
        className="rounded-full bg-neutral-900 px-5 py-2 text-sm font-semibold text-white outline-none focus-visible:ring-2 focus-visible:ring-sky-500"
      >
        {loading ? '停止涟漪' : '开始涟漪'}
      </button>
    </div>
  );
}
