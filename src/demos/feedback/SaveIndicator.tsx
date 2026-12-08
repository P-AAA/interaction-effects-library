import { useEffect, useRef, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';

/**
 * 保存指示器
 * 输入时显示“正在保存…”脉冲点，停止输入 800ms 后变为“已保存 ✓”
 */
export default function SaveIndicator() {
  const [text, setText] = useState('给周报写个开头…');
  const [saving, setSaving] = useState(false);
  const timer = useRef<number | null>(null);

  useEffect(() => {
    return () => {
      if (timer.current) window.clearTimeout(timer.current);
    };
  }, []);

  const onChange = (value: string) => {
    setText(value);
    setSaving(true);
    if (timer.current) window.clearTimeout(timer.current);
    timer.current = window.setTimeout(() => setSaving(false), 800);
  };

  return (
    <div className="flex h-full flex-col items-center justify-center gap-4 px-6">
      <div className="w-full max-w-xs rounded-2xl border border-neutral-200 bg-white p-4 shadow-sm">
        <textarea
          value={text}
          onChange={(e) => onChange(e.target.value)}
          rows={3}
          className="w-full resize-none rounded-lg border border-neutral-200 p-3 text-sm text-neutral-800 outline-none focus:border-sky-400"
        />
        <div className="mt-2 flex h-5 items-center gap-2 text-xs">
          <AnimatePresence mode="wait">
            {saving ? (
              <motion.span
                key="saving"
                className="flex items-center gap-2 text-neutral-500"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
              >
                <span className="h-2 w-2 animate-pulse rounded-full bg-amber-500" />
                正在保存…
              </motion.span>
            ) : (
              <motion.span
                key="saved"
                className="flex items-center gap-2 font-medium text-emerald-600"
                initial={{ opacity: 0, y: 4 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0 }}
              >
                <span className="flex h-4 w-4 items-center justify-center rounded-full bg-emerald-500 text-[10px] text-white">✓</span>
                已保存
              </motion.span>
            )}
          </AnimatePresence>
        </div>
      </div>
      <p className="text-xs text-neutral-500">在输入框里打字，观察右下角保存状态的变化</p>
    </div>
  );
}
