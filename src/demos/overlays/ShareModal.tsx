import { useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';

/**
 * 分享弹窗
 * 弹窗从下方 20px 上浮淡入，分享渠道图标各错开 30ms 弹入；
 * 点「复制链接」后按钮 1.2 秒内变为已复制态
 */
export default function ShareModal() {
  const [open, setOpen] = useState(false);
  const [copied, setCopied] = useState(false);
  const channels = [
    { icon: '✉', name: '邮件' },
    { icon: '↗', name: '链接' },
    { icon: '◐', name: '微信' },
    { icon: '♪', name: '音乐' },
    { icon: '▣', name: '收藏' },
    { icon: '⎙', name: '打印' },
  ];

  const copy = () => {
    setCopied(true);
    window.setTimeout(() => setCopied(false), 1200);
  };

  return (
    <div className="relative h-full w-full overflow-hidden">
      <div className="flex h-full flex-col items-center justify-center gap-3">
        <button
          type="button"
          onClick={() => setOpen(true)}
          className="rounded-xl bg-neutral-900 px-4 py-2 text-sm font-medium text-white outline-none focus-visible:ring-2 focus-visible:ring-sky-500"
        >
          分享这篇文章
        </button>
        <p className="text-xs text-neutral-500">分享弹窗 · 渠道图标依次弹入</p>
      </div>

      <AnimatePresence>
        {open && (
          <>
            <motion.div
              className="absolute inset-0 bg-black/45"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.18 }}
              onClick={() => setOpen(false)}
            />
            <motion.div
              className="absolute left-1/2 top-1/2 w-64 rounded-2xl bg-white p-4 shadow-2xl"
              initial={{ opacity: 0, scale: 0.94, x: '-50%', y: 'calc(-50% + 20px)' }}
              animate={{ opacity: 1, scale: 1, x: '-50%', y: '-50%' }}
              exit={{ opacity: 0, scale: 0.94, x: '-50%', y: 'calc(-50% + 12px)' }}
              transition={{ duration: 0.22, ease: [0.22, 1, 0.36, 1] }}
            >
              <div className="flex items-start justify-between">
                <p className="text-sm font-semibold">分享到</p>
                <button
                  type="button"
                  aria-label="关闭"
                  onClick={() => setOpen(false)}
                  className="rounded-md px-1.5 text-neutral-400 hover:bg-neutral-100"
                >
                  ✕
                </button>
              </div>
              <div className="mt-3 grid grid-cols-3 gap-2">
                {channels.map((c, i) => (
                  <motion.button
                    key={c.name}
                    type="button"
                    initial={{ opacity: 0, scale: 0.7 }}
                    animate={{ opacity: 1, scale: 1 }}
                    transition={{ delay: 0.06 + i * 0.03, type: 'spring', stiffness: 400, damping: 20 }}
                    className="flex flex-col items-center gap-1.5 rounded-xl py-3 hover:bg-neutral-100"
                  >
                    <span className="grid h-9 w-9 place-items-center rounded-full bg-neutral-100 text-base">{c.icon}</span>
                    <span className="text-[11px] text-neutral-600">{c.name}</span>
                  </motion.button>
                ))}
              </div>
              <button
                type="button"
                onClick={copy}
                className="mt-3 w-full rounded-lg bg-neutral-900 py-2 text-xs font-medium text-white"
              >
                {copied ? '✓ 链接已复制' : '复制链接'}
              </button>
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </div>
  );
}
