import { useRef, useState } from 'react';
import { motion } from 'framer-motion';

/**
 * 自动保存输入框
 * 停止输入 800ms 后自动保存，边框脉冲一次并写下保存时间
 */
export default function AutosaveInput() {
  const [value, setValue] = useState('');
  const [status, setStatus] = useState<'idle' | 'typing' | 'saving' | 'saved'>('idle');
  const [savedAt, setSavedAt] = useState('');
  const [pulseKey, setPulseKey] = useState(0);
  const timer = useRef<number | null>(null);

  function onChange(next: string) {
    setValue(next);
    setStatus('typing');
    if (timer.current) window.clearTimeout(timer.current);
    timer.current = window.setTimeout(() => {
      setStatus('saving');
      window.setTimeout(() => {
        setSavedAt(new Date().toLocaleTimeString('zh-CN', { hour12: false }));
        setStatus('saved');
        setPulseKey((k) => k + 1);
      }, 400);
    }, 800);
  }

  return (
    <div className="flex h-full flex-col items-center justify-center gap-3 px-4">
      <motion.div
        key={pulseKey}
        initial={pulseKey > 0 ? { boxShadow: '0 0 0 0 rgba(34,197,94,0.45)' } : false}
        animate={pulseKey > 0 ? { boxShadow: '0 0 0 6px rgba(34,197,94,0)' } : undefined}
        transition={{ duration: 0.6, ease: 'easeOut' }}
        className="w-full max-w-xs rounded-xl border border-neutral-300 bg-white focus-within:border-sky-500"
      >
        <input
          value={value}
          onChange={(e) => onChange(e.target.value)}
          placeholder="输入内容，停下 800ms 自动保存"
          className="w-full rounded-xl bg-transparent px-3 py-2.5 text-sm text-neutral-900 outline-none placeholder:text-neutral-400"
        />
      </motion.div>
      <p className="text-xs text-neutral-500">
        {status === 'typing' && '输入中…'}
        {status === 'saving' && '正在保存…'}
        {status === 'saved' && '✓ 已自动保存于 ' + savedAt}
        {status === 'idle' && '尚未输入'}
      </p>
    </div>
  );
}
