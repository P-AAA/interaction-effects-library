import { useRef, useState } from 'react';
import { motion } from 'framer-motion';

/**
 * 悬浮面板
 * 迷你播放器面板可自由拖动，拖动时放大到 1.03 且阴影加深，
 * 松手后停在原地；点 ▶/❚❚ 切换播放态
 */
export default function FloatingPanel() {
  const bounds = useRef<HTMLDivElement>(null);
  const [playing, setPlaying] = useState(false);
  const [dragging, setDragging] = useState(false);

  return (
    <div ref={bounds} className="relative h-full w-full overflow-hidden">
      <div className="flex h-full flex-col items-center justify-center gap-3">
        <div className="grid h-24 w-56 place-items-center rounded-xl bg-neutral-100 text-xs text-neutral-400">
          页面内容（面板可拖到任意位置）
        </div>
        <p className="text-xs text-neutral-500">拖动右下角的迷你播放器面板</p>
      </div>

      <motion.div
        className="absolute bottom-6 right-6 flex w-52 cursor-grab items-center gap-3 rounded-2xl bg-white p-3 shadow-xl active:cursor-grabbing"
        drag
        dragConstraints={bounds}
        dragElastic={0.1}
        onDragStart={() => setDragging(true)}
        onDragEnd={() => setDragging(false)}
        animate={{ scale: dragging ? 1.03 : 1 }}
        transition={{ duration: 0.15 }}
        style={{ boxShadow: dragging ? '0 24px 48px rgba(0,0,0,0.28)' : undefined }}
      >
        <div className="grid h-10 w-10 shrink-0 place-items-center rounded-lg bg-gradient-to-br from-sky-400 to-indigo-500 text-sm text-white">
          ♪
        </div>
        <div className="min-w-0 flex-1">
          <p className="truncate text-xs font-medium">夜航星 · 演示曲目</p>
          <p className="text-[11px] text-neutral-400">{playing ? '播放中 01:12 / 03:45' : '已暂停'}</p>
        </div>
        <button
          type="button"
          aria-label={playing ? '暂停' : '播放'}
          onClick={() => setPlaying((v) => !v)}
          onPointerDown={(e) => e.stopPropagation()}
          className="grid h-8 w-8 shrink-0 place-items-center rounded-full bg-neutral-900 text-xs text-white"
        >
          {playing ? '❚❚' : '▶'}
        </button>
      </motion.div>
    </div>
  );
}
