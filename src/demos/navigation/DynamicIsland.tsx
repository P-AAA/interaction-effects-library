import { useState } from 'react';
import { motion } from 'framer-motion';

/**
 * 灵动岛形变
 * 点击胶囊后以 spring(stiffness:350, damping:28) 从 120×32 展开为 280×96，
 * 再点收回；展开时内容淡入上浮
 */
export default function DynamicIsland() {
  const [open, setOpen] = useState(false);
  return (
    <div className="flex h-full flex-col items-center justify-center gap-4 bg-neutral-950">
      <motion.button
        type="button"
        aria-label="灵动岛"
        onClick={() => setOpen((v) => !v)}
        animate={{ width: open ? 280 : 132, height: open ? 96 : 34 }}
        transition={{ type: 'spring', stiffness: 350, damping: 28 }}
        className="relative overflow-hidden rounded-full bg-black text-white shadow-xl shadow-black/40 ring-1 ring-white/15"
      >
        <div className="flex h-full w-full items-center justify-between px-4">
          <span className="flex items-center gap-2 text-xs font-medium">
            <span className="inline-block h-2.5 w-2.5 rounded-full bg-emerald-400" />
            {open ? '正在播放' : '音乐'}
          </span>
          <span className="text-sm">♪</span>
        </div>
        {open && (
          <motion.div
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.08, duration: 0.2 }}
            className="absolute inset-x-0 bottom-0 flex items-center justify-between px-4 pb-3 text-left"
          >
            <div>
              <p className="text-sm font-semibold">夜航 · 星河</p>
              <p className="text-[11px] text-white/60">播放中 · 02:14 / 03:48</p>
            </div>
            <span className="rounded-full bg-white/15 px-3 py-1 text-xs">⏸ 暂停</span>
          </motion.div>
        )}
      </motion.button>
      <p className="text-xs text-neutral-500">点击胶囊展开 / 收起</p>
    </div>
  );
}
