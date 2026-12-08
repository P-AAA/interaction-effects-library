import { useState } from 'react';
import { motion } from 'framer-motion';
export default function PlayPauseMorphButton() {
  const [playing, setPlaying] = useState(false);
  return (
    <div className="flex h-full flex-col items-center justify-center gap-3">
      <div className="flex items-center gap-3">
        <motion.button type="button" onClick={() => setPlaying(!playing)} whileTap={{ scale: 0.9 }} aria-label={playing ? '暂停' : '播放'} className="flex h-14 w-14 items-center justify-center rounded-full bg-rose-500 text-white shadow-lg shadow-rose-500/30">
          {playing ? (
            <span className="flex gap-1.5"><motion.span animate={{ scaleY: [1, 1.4, 1] }} transition={{ duration: 0.7, repeat: Infinity }} className="block h-5 w-1.5 rounded bg-white" /><motion.span animate={{ scaleY: [1, 0.6, 1] }} transition={{ duration: 0.7, repeat: Infinity }} className="block h-5 w-1.5 rounded bg-white" /></span>
          ) : (
            <motion.span initial={{ scale: 0.8 }} animate={{ scale: 1 }} className="ml-1 block h-0 w-0 border-y-[9px] border-l-[14px] border-y-transparent border-l-white" />
          )}
        </motion.button>
        <span className="text-sm font-medium text-neutral-600">{playing ? '播放中…' : '已暂停，点击播放'}</span>
      </div>
      <p className="text-xs text-neutral-500">点击在播放三角与暂停双杠之间切换</p>
    </div>
  );
}
