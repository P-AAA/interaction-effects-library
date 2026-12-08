import { useState } from 'react';
import { motion } from 'framer-motion';
export default function CopyFeedbackButton() {
  const [copied, setCopied] = useState(false);
  const go = () => { setCopied(true); window.setTimeout(() => setCopied(false), 1600); };
  return (
    <div className="flex h-full flex-col items-center justify-center gap-3">
      <motion.button type="button" onClick={go} whileTap={{ scale: 0.96 }} animate={{ backgroundColor: copied ? '#16a34a' : '#ffffff', borderColor: copied ? '#16a34a' : '#d4d4d4' }} className="flex items-center gap-2 rounded-2xl border px-6 py-3 text-sm font-semibold text-neutral-700 shadow-sm">
        <motion.span key={copied ? 'ok' : 'cp'} initial={{ scale: 0.6, opacity: 0 }} animate={{ scale: 1, opacity: 1 }} transition={{ duration: 0.2 }}>{copied ? '✓' : '⧉'}</motion.span>
        <span>{copied ? '已复制到剪贴板' : '复制链接'}</span>
      </motion.button>
      <p className="text-xs text-neutral-500">点击 0.2s 弹出 ✓ 并变绿，1.6s 后复位</p>
    </div>
  );
}
