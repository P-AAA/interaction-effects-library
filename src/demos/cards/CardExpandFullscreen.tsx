import { useState } from 'react';
import { motion } from 'framer-motion';

/**
 * 卡片展开全屏
 * 点击卡片，它在 0.45s 内从小卡片扩展为铺满容器的全屏面板，内容淡入，再点收回
 */
export default function CardExpandFullscreen() {
  const [expanded, setExpanded] = useState(false);

  return (
    <div className="flex h-full flex-col items-center justify-center gap-3">
      <div className="relative h-52 w-72 overflow-hidden rounded-2xl border border-neutral-200 bg-neutral-50">
        <motion.button
          type="button"
          onClick={() => setExpanded((e) => !e)}
          animate={{
            width: expanded ? '100%' : 256,
            height: expanded ? '100%' : 176,
            borderRadius: expanded ? 0 : 16,
          }}
          transition={{ type: 'spring', stiffness: 300, damping: 28 }}
          className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 overflow-hidden bg-gradient-to-br from-emerald-500 to-teal-600 p-5 text-left text-white shadow-xl outline-none focus-visible:ring-2 focus-visible:ring-sky-500"
          style={{ x: '-50%', y: '-50%' }}
        >
          <p className="text-xs tracking-widest opacity-80">TRAVEL NOTE</p>
          <p className="mt-2 text-lg font-bold">大理三日慢游</p>
          <p className="mt-1 text-xs leading-5 text-white/85">点击卡片，它会在 0.45s 内扩展为全屏面板；再点一次收回。</p>
          {expanded && (
            <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ duration: 0.3, delay: 0.15 }}>
              <p className="mt-4 text-xs leading-6 text-white/90">
                Day 1 洱海骑行 · Day 2 喜洲古镇 · Day 3 苍山索道。
                全程约 26 公里，适合放慢脚步慢慢走。
              </p>
              <span className="mt-4 inline-block rounded-full bg-white/20 px-3 py-1 text-[11px]">点击任意处收起 ↑</span>
            </motion.div>
          )}
          {!expanded && <span className="absolute bottom-4 right-4 rounded-full bg-white/20 px-2 py-1 text-[11px]">⤢ 展开</span>}
        </motion.button>
      </div>
      <p className="text-xs text-neutral-500">{expanded ? '已展开全屏 · spring(300, 28)' : '点击卡片展开全屏'}</p>
    </div>
  );
}
