import { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
export default function MicRecordButton() {
  const [rec, setRec] = useState(false);
  const [sec, setSec] = useState(0);
  useEffect(() => { if (!rec) return; const id = window.setInterval(() => setSec((v) => v + 1), 1000); return () => window.clearInterval(id); }, [rec]);
  const go = () => { if (rec) { setRec(false); } else { setSec(0); setRec(true); } };
  return (
    <div className="flex h-full flex-col items-center justify-center gap-3">
      <div className="flex items-center gap-3">
        <motion.button type="button" onClick={go} whileTap={{ scale: 0.92 }} className="flex h-14 w-14 items-center justify-center rounded-full bg-white shadow-md">
          {rec ? <motion.span animate={{ scale: [1, 1.35, 1], opacity: [1, 0.6, 1] }} transition={{ duration: 1, repeat: Infinity }} className="block h-4 w-4 rounded-full bg-red-500" /> : <span className="text-xl text-neutral-700">♪</span>}
        </motion.button>
        <span className="text-sm font-medium text-neutral-600">{rec ? '● 录音中 ' + sec + 's，点击停止' : '点击开始录音'}</span>
      </div>
      <p className="text-xs text-neutral-500">点击红点每 1s 呼吸一次并开始计时，再点停止</p>
    </div>
  );
}
