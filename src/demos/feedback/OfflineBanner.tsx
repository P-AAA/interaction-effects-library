import { useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';

/**
 * 离线提示
 * 切换到离线，琥珀色横条从容器顶部滑下并提示“已离线”，恢复在线后滑走
 */
export default function OfflineBanner() {
  const [online, setOnline] = useState(true);

  return (
    <div className="relative h-full overflow-hidden">
      <div className="flex h-full flex-col items-center justify-center gap-4 px-6">
        <p className="text-sm text-neutral-500">当前状态：{online ? '在线' : '离线'}</p>
        <div className="flex w-full max-w-xs flex-col gap-2">
          {['收件箱（3）', '草稿箱（1）', '已发送'].map((t) => (
            <div key={t} className="rounded-xl border border-neutral-200 bg-white px-4 py-3 text-sm text-neutral-700 shadow-sm">
              {t}
            </div>
          ))}
        </div>
        <button
          type="button"
          onClick={() => setOnline((v) => !v)}
          className="rounded-full bg-neutral-900 px-5 py-2 text-sm font-semibold text-white outline-none focus-visible:ring-2 focus-visible:ring-amber-500"
        >
          {online ? '模拟断网' : '恢复网络'}
        </button>
      </div>
      <AnimatePresence>
        {!online && (
          <motion.div
            className="absolute left-0 right-0 top-0 flex items-center justify-center gap-2 bg-amber-400 px-4 py-2.5 text-sm font-medium text-amber-900"
            initial={{ y: -48, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            exit={{ y: -48, opacity: 0 }}
            transition={{ type: 'spring', stiffness: 380, damping: 32 }}
          >
            <span className="text-base">⚠</span>
            当前处于离线状态，内容将在联网后同步
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
