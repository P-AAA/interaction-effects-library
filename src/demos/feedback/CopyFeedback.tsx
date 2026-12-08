import { useEffect, useRef, useState } from 'react';
import { motion } from 'framer-motion';

/**
 * 复制反馈
 * 点击复制，按钮在 200ms 内变为绿色打勾态并显示“已复制”，2 秒后恢复
 */
export default function CopyFeedback() {
  const [copied, setCopied] = useState(false);
  const timer = useRef<number | null>(null);

  useEffect(() => {
    return () => {
      if (timer.current) window.clearTimeout(timer.current);
    };
  }, []);

  const copy = () => {
    if (timer.current) window.clearTimeout(timer.current);
    setCopied(true);
    timer.current = window.setTimeout(() => setCopied(false), 2000);
  };

  return (
    <div className="flex h-full flex-col items-center justify-center gap-5 px-6">
      <div className="flex w-full max-w-xs items-center gap-2 rounded-xl border border-neutral-200 bg-white px-3 py-2 shadow-sm">
        <code className="flex-1 truncate text-sm text-neutral-700">https://example.com/share/8f3k2</code>
        <motion.button
          type="button"
          onClick={copy}
          whileTap={{ scale: 0.92 }}
          animate={copied ? { backgroundColor: '#10b981' } : { backgroundColor: '#171717' }}
          transition={{ duration: 0.2 }}
          className="flex shrink-0 items-center gap-1 rounded-full px-3 py-1.5 text-xs font-semibold text-white outline-none focus-visible:ring-2 focus-visible:ring-emerald-500"
        >
          {copied ? '✓ 已复制' : '⧉ 复制链接'}
        </motion.button>
      </div>
      <p className="text-xs text-neutral-500">{copied ? '链接已复制到剪贴板' : '点击按钮复制分享链接'}</p>
    </div>
  );
}
