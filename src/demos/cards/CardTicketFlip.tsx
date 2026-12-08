import { useState } from 'react';
import { motion } from 'framer-motion';

/**
 * 卡片票据翻转
 * 点击票据卡片绕 Y 轴翻转 180°（0.6s），正面是活动票根，背面是二维码核验区
 */
export default function CardTicketFlip() {
  const [flipped, setFlipped] = useState(false);

  return (
    <div className="flex h-full flex-col items-center justify-center gap-3" style={{ perspective: 900 }}>
      <motion.button
        type="button"
        onClick={() => setFlipped((f) => !f)}
        animate={{ rotateY: flipped ? 180 : 0 }}
        transition={{ duration: 0.6, ease: [0.4, 0, 0.2, 1] }}
        style={{ transformStyle: 'preserve-3d' }}
        className="relative h-40 w-72 outline-none focus-visible:ring-2 focus-visible:ring-sky-500"
      >
        <div
          className="absolute inset-0 flex flex-col justify-between rounded-2xl bg-gradient-to-br from-violet-600 to-fuchsia-500 p-5 text-left text-white shadow-xl"
          style={{ backfaceVisibility: 'hidden' }}
        >
          <div className="flex items-start justify-between">
            <p className="text-xs tracking-[0.2em] opacity-80">UIVERSE CONF 2025</p>
            <span className="rounded-full bg-white/20 px-2 py-0.5 text-[11px]">A23</span>
          </div>
          <div>
            <p className="text-lg font-bold">未来网页大会</p>
            <p className="mt-1 text-xs opacity-80">11 月 5 日 · 10:00 入场 · 点击翻到背面核验</p>
          </div>
          <div className="flex items-center gap-2">
            <span className="h-2 w-2 rounded-full bg-white" />
            <span className="h-2 w-2 rounded-full bg-white/60" />
            <span className="h-2 w-2 rounded-full bg-white/60" />
            <span className="ml-2 border-t border-dashed border-white/50 flex-1" />
          </div>
        </div>
        <div
          className="absolute inset-0 flex flex-col items-center justify-center gap-2 rounded-2xl border border-neutral-200 bg-white p-5 shadow-xl"
          style={{ backfaceVisibility: 'hidden', transform: 'rotateY(180deg)' }}
        >
          <div className="grid h-16 w-16 grid-cols-4 gap-[3px] rounded-lg bg-neutral-900 p-2">
            {Array.from({ length: 16 }).map((_, i) => (
              <span key={i} className={i % 3 === 0 ? 'bg-white' : 'bg-neutral-900'} />
            ))}
          </div>
          <p className="text-xs font-semibold">扫码入场核验</p>
          <p className="text-[11px] text-neutral-400">票号 UV-2025-1123 · 再次点击翻回正面</p>
        </div>
      </motion.button>
      <p className="text-xs text-neutral-500">{flipped ? '背面 · 核验区' : '正面 · 票根，点击翻转 180°'}</p>
    </div>
  );
}
