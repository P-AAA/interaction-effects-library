import { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';

/**
 * 视频灯箱
 * 点击缩略图后灯箱淡入，播放器从 scale(0.9) 放大；点播放后进度条
 * 每 100ms 前进 1%，播完自动暂停回到开头
 */
export default function VideoLightbox() {
  const [open, setOpen] = useState(false);
  const [playing, setPlaying] = useState(false);
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    if (!playing || !open) return;
    const t = window.setInterval(() => {
      setProgress((p) => {
        if (p >= 100) {
          setPlaying(false);
          return 0;
        }
        return p + 1;
      });
    }, 100);
    return () => window.clearInterval(t);
  }, [playing, open]);

  return (
    <div className="relative h-full w-full overflow-hidden">
      <div className="flex h-full flex-col items-center justify-center gap-3">
        <button
          type="button"
          onClick={() => setOpen(true)}
          className="relative h-24 w-40 overflow-hidden rounded-xl bg-gradient-to-br from-sky-500 via-indigo-500 to-violet-600 text-left shadow-lg"
        >
          <span className="absolute inset-0 grid place-items-center">
            <span className="grid h-9 w-9 place-items-center rounded-full bg-white/90 text-sm text-neutral-900">
              ▶
            </span>
          </span>
          <span className="absolute bottom-2 left-2 text-xs font-medium text-white">产品演示 · 01:24</span>
        </button>
        <p className="text-xs text-neutral-500">点击缩略图打开视频灯箱</p>
      </div>

      <AnimatePresence>
        {open && (
          <motion.div
            className="absolute inset-0 flex flex-col items-center justify-center gap-3 bg-black/80"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
          >
            <motion.div
              className="w-64 overflow-hidden rounded-xl bg-neutral-900 shadow-2xl"
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.92 }}
              transition={{ type: 'spring', stiffness: 320, damping: 24 }}
            >
              <button
                type="button"
                onClick={() => setPlaying((v) => !v)}
                className="relative block h-32 w-full bg-gradient-to-br from-sky-500 via-indigo-500 to-violet-600"
              >
                <span className="absolute inset-0 grid place-items-center text-2xl text-white">
                  {playing ? '❚❚' : '▶'}
                </span>
              </button>
              <div className="p-3">
                <div className="h-1 overflow-hidden rounded-full bg-white/20">
                  <div className="h-full rounded-full bg-white transition-[width] duration-100" style={{ width: progress + '%' }} />
                </div>
                <div className="mt-2 flex items-center justify-between text-[11px] text-white/70">
                  <span>{playing ? '播放中' : '已暂停'} · {Math.round(progress)}%</span>
                  <span>01:24</span>
                </div>
              </div>
            </motion.div>
            <button
              type="button"
              onClick={() => {
                setOpen(false);
                setPlaying(false);
              }}
              className="rounded-full bg-white px-4 py-1.5 text-xs font-medium text-neutral-900"
            >
              关闭 ✕
            </button>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
