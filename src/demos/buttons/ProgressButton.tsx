import { useState } from 'react';
import { motion } from 'framer-motion';
export default function ProgressButton() {
  const [prog, setProg] = useState(0);
  const [run, setRun] = useState(false);
  const start = () => { if (run) return; setRun(true); setProg(0); const id = window.setInterval(() => { setProg((v) => { if (v >= 100) { window.clearInterval(id); setRun(false); return 100; } return v + 2; }); }, 40); };
  return (
    <div className="flex h-full flex-col items-center justify-center gap-3">
      <div className="flex flex-col items-center gap-2">
        <motion.button type="button" onClick={start} whileTap={{ scale: 0.97 }} className="relative h-12 w-56 overflow-hidden rounded-2xl bg-neutral-200 text-sm font-semibold text-neutral-800">
          <motion.span className="absolute inset-y-0 left-0 block bg-emerald-500" animate={{ width: prog + '%' }} transition={{ duration: 0.1, ease: 'linear' }} />
          <span className="relative z-10">{prog >= 100 ? '✓ 已完成' : run ? '进行中 ' + prog + '%' : '开始上传'}</span>
        </motion.button>
        <span className="text-xs text-neutral-500">点击开始，进度每 40ms 涨 2%</span>
      </div>
      <p className="text-xs text-neutral-500">点击后进度条每 40ms 涨 2%，约 2s 跑满</p>
    </div>
  );
}
