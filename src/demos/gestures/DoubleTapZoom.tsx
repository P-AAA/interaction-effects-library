import { useState } from 'react';
import { motion } from 'framer-motion';

/**
 * 双击缩放：双击图片在 1 倍与 2 倍间弹簧切换，单击显示提示
 */
export default function DoubleTapZoom() {
  const [zoomed, setZoomed] = useState(false);
  const [hint, setHint] = useState('双击图片放大');

  return (
    <div className="flex h-full flex-col items-center justify-center gap-3 px-6">
      <div
        onClick={() => setHint('单击无操作 · 请双击缩放')}
        onDoubleClick={() => {
          setZoomed((z) => !z);
          setHint(zoomed ? '已缩小到 1 倍' : '已放大到 2 倍');
        }}
        className="grid h-44 w-full max-w-xs cursor-pointer touch-none place-items-center overflow-hidden rounded-2xl bg-neutral-100 ring-1 ring-neutral-200"
      >
        <motion.div
          animate={{ scale: zoomed ? 2 : 1 }}
          transition={{ type: 'spring', stiffness: 300, damping: 24 }}
          className="grid h-28 w-40 place-items-center rounded-xl bg-gradient-to-br from-teal-400 to-emerald-600 text-lg font-bold tracking-widest text-white shadow-lg"
        >
          双击我
        </motion.div>
      </div>
      <p className="text-xs text-neutral-500">{hint} · 当前 {zoomed ? '2.0×' : '1.0×'}</p>
    </div>
  );
}
