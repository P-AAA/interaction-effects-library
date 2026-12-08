import { useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';

/**
 * 提示气泡组
 * 一组图标按钮，悬停时对应气泡 160ms 内从下方 6px 上浮出现，
 * 同一时刻只显示一个气泡，离开后 120ms 淡出
 */
export default function TooltipGroup() {
  const [active, setActive] = useState<string | null>(null);
  const tools = [
    { id: 'save', icon: '▣', tip: '保存到云端' },
    { id: 'share', icon: '↗', tip: '分享给同事' },
    { id: 'bell', icon: '♪', tip: '开启更新提醒' },
    { id: 'mail', icon: '✉', tip: '发送邮件通知' },
    { id: 'gear', icon: '⚙', tip: '打开设置' },
  ];

  return (
    <div className="relative h-full w-full overflow-hidden">
      <div className="flex h-full flex-col items-center justify-center gap-4">
        <div className="flex gap-2 rounded-2xl border border-neutral-200 bg-white p-2 shadow-sm">
          {tools.map((t) => (
            <div key={t.id} className="relative" onMouseEnter={() => setActive(t.id)} onMouseLeave={() => setActive(null)}>
              <button
                type="button"
                aria-label={t.tip}
                className="grid h-10 w-10 place-items-center rounded-xl text-lg text-neutral-600 hover:bg-neutral-100"
              >
                {t.icon}
              </button>
              <AnimatePresence>
                {active === t.id && (
                  <motion.span
                    className="absolute bottom-full left-1/2 z-10 mb-2 whitespace-nowrap rounded-lg bg-neutral-900 px-2.5 py-1.5 text-[11px] text-white shadow-lg"
                    initial={{ opacity: 0, y: 6, scale: 0.95, x: '-50%' }}
                    animate={{ opacity: 1, y: 0, scale: 1, x: '-50%' }}
                    exit={{ opacity: 0, y: 4, scale: 0.95, x: '-50%' }}
                    transition={{ duration: 0.16 }}
                  >
                    {t.tip}
                    <span className="absolute left-1/2 top-full -translate-x-1/2 border-[5px] border-transparent border-t-neutral-900" />
                  </motion.span>
                )}
              </AnimatePresence>
            </div>
          ))}
        </div>
        <p className="text-xs text-neutral-500">悬停任一图标，查看它的提示气泡</p>
      </div>
    </div>
  );
}
