import { useState } from 'react';
import { motion } from 'framer-motion';
export default function DownloadButton() {
  const [prog, setProg] = useState(0);
  const [run, setRun] = useState(false);
  const start = () => { if (run) return; setRun(true); setProg(0); const id = window.setInterval(() => { setProg((v) => { if (v >= 100) { window.clearInterval(id); setRun(false); return 100; } return v + 3; }); }, 50); };
  return (
    <div className="flex h-full flex-col items-center justify-center gap-3">
      <motion.button type="button" onClick={start} whileTap={{ scale: 0.97 }} className="relative h-12 w-60 overflow-hidden rounded-2xl bg-sky-600 text-sm font-semibold text-white shadow-lg shadow-sky-600/25">
        <motion.span className="absolute inset-y-0 left-0 block bg-sky-800/60" animate={{ width: prog + '%' }} transition={{ duration: 0.1, ease: 'linear' }} />
        <span className="relative z-10">{prog >= 100 ? '✓ 下载完成' : run ? '↓ 下载中 ' + prog + '%' : '下载文件'}</span>
      </motion.button>
      <p className="text-xs text-neutral-500">点击下载，进度每 50ms 涨 3%，约 1.7s 完成</p>
    </div>
  );
}
