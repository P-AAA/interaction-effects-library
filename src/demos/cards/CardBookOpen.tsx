import { useState } from 'react';
import { motion } from 'framer-motion';

/**
 * 卡片书页翻开
 * 点击封面，封面绕左侧书脊在 0.7s 内翻开 -150°，露出内页文字，再点合上
 */
export default function CardBookOpen() {
  const [open, setOpen] = useState(false);

  return (
    <div className="flex h-full flex-col items-center justify-center gap-3" style={{ perspective: 1000 }}>
      <div className="relative h-44 w-64">
        <div className="absolute inset-0 flex flex-col justify-between rounded-r-2xl rounded-l-md border border-neutral-200 bg-amber-50 p-5 shadow-xl">
          <p className="text-sm font-semibold">第一章 · 启程</p>
          <p className="text-xs leading-5 text-neutral-500">清晨六点，列车穿过雾气弥漫的山谷，窗外的第一缕阳光正好落在书页上。</p>
          <p className="text-right text-xs text-neutral-400">— 第 1 页 —</p>
        </div>
        <motion.button
          type="button"
          onClick={() => setOpen((o) => !o)}
          animate={{ rotateY: open ? -150 : 0 }}
          transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
          style={{ transformOrigin: 'left center', transformStyle: 'preserve-3d' }}
          className="absolute inset-0 flex flex-col items-start justify-between rounded-r-2xl rounded-l-md bg-indigo-600 p-5 text-left text-white shadow-xl outline-none focus-visible:ring-2 focus-visible:ring-sky-500"
        >
          <span className="text-2xl">❦</span>
          <div>
            <p className="text-lg font-bold">雾中山谷</p>
            <p className="mt-1 text-xs opacity-75">{open ? '点击合上书页' : '点击翻开封面'}</p>
          </div>
        </motion.button>
      </div>
      <p className="text-xs text-neutral-500">{open ? '已翻开 · 封面绕书脊 -150°' : '点击封面，像翻书一样打开'}</p>
    </div>
  );
}
