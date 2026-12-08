import { useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';

/**
 * 卡片缩放预览
 * 点击缩略卡后，预览层在 0.3s 内由 scale 0.9、透明度 0 放大到 scale 1、透明度 1，
 * 背景同时淡入 40% 黑色遮罩；点 ✕ 或遮罩收起
 */
export default function CardZoomPreview() {
  const [open, setOpen] = useState(false);

  return (
    <div className="relative flex h-full items-center justify-center">
      <button
        type="button"
        onClick={() => setOpen(true)}
        className="w-48 overflow-hidden rounded-2xl border border-neutral-200 bg-white text-left shadow-[0_8px_20px_rgba(0,0,0,0.08)] transition-transform duration-200 hover:-translate-y-1"
      >
        <div className="flex h-24 items-center justify-center bg-gradient-to-br from-teal-400 to-emerald-600 text-4xl text-white">❦</div>
        <div className="p-3">
          <p className="text-sm font-semibold">植物图鉴 · 龟背竹</p>
          <p className="mt-0.5 text-xs text-sky-600">点击放大预览 →</p>
        </div>
      </button>
      <AnimatePresence>
        {open && (
          <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} transition={{ duration: 0.25 }} onClick={() => setOpen(false)} className="absolute inset-0 z-10 flex items-center justify-center bg-black/40">
            <motion.div
              initial={{ scale: 0.9, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.9, opacity: 0 }}
              transition={{ duration: 0.3, ease: 'easeOut' }}
              onClick={(e) => e.stopPropagation()}
              className="w-64 overflow-hidden rounded-2xl bg-white shadow-2xl"
            >
              <div className="flex h-36 items-center justify-center bg-gradient-to-br from-teal-400 to-emerald-600 text-6xl text-white">❦</div>
              <div className="p-4">
                <div className="flex items-start justify-between">
                  <p className="font-semibold">龟背竹</p>
                  <button type="button" onClick={() => setOpen(false)} className="rounded-full bg-neutral-100 px-2 py-0.5 text-sm text-neutral-500 hover:bg-neutral-200">✕</button>
                </div>
                <p className="mt-1 text-xs leading-5 text-neutral-500">原产于墨西哥热带雨林，叶片开裂呈龟甲状，喜散射光，每周浇水一次。</p>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
