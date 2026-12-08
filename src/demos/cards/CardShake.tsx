import { useState } from 'react';
import { motion } from 'framer-motion';

/**
 * 卡片抖动
 * 点“删除”时卡片在 0.4s 内左右抖动（x: 0 → -10 → 10 → -8 → 8 → 0），
 * 边框闪红并出现“操作被拒绝”提示，内容不被删除
 */
export default function CardShake() {
  const [n, setN] = useState(0);
  const [warn, setWarn] = useState(false);

  return (
    <div className="flex h-full flex-col items-center justify-center gap-3">
      <motion.div
        key={n}
        animate={n > 0 ? { x: [0, -10, 10, -8, 8, -4, 0] } : undefined}
        transition={{ duration: 0.4 }}
        className={'w-64 rounded-2xl border bg-white p-5 shadow-[0_8px_20px_rgba(0,0,0,0.08)] ' + (warn ? 'border-rose-400' : 'border-neutral-200')}
      >
        <p className="font-semibold">重要文件.doc</p>
        <p className="mt-1 text-xs leading-5 text-neutral-500">大小 2.4 MB · 上次修改 2026-12-07</p>
        {warn && <p className="mt-2 text-xs font-medium text-rose-500">⚠ 操作被拒绝：该文件受保护，无法删除</p>}
      </motion.div>
      <button
        type="button"
        onClick={() => { setN((v) => v + 1); setWarn(true); }}
        className="rounded-full bg-rose-500 px-4 py-1.5 text-xs font-medium text-white hover:bg-rose-600"
      >
        删除文件
      </button>
    </div>
  );
}
