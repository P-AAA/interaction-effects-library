import { useState } from 'react';
import { motion } from 'framer-motion';

const DECK = [
  { id: 1, title: '晨光咖啡', tag: '饮品', text: '手冲单品 · 浅烘', color: 'bg-amber-400' },
  { id: 2, title: '山间民宿', tag: '旅行', text: '云海日出 · 含早餐', color: 'bg-emerald-400' },
  { id: 3, title: '城市骑行', tag: '运动', text: '环湖 32km · 周末团', color: 'bg-sky-400' },
  { id: 4, title: '黑胶唱片', tag: '音乐', text: '爵士精选 · 限量版', color: 'bg-rose-400' },
];

/**
 * 卡片堆叠
 * 拖动顶卡超过 90px 后飞出并回到队尾，下方卡片依次上浮补位
 */
export default function CardStack() {
  const [deck, setDeck] = useState(DECK);
  const [fly, setFly] = useState(0);
  const [count, setCount] = useState(0);

  const dismiss = (dir: number) => {
    if (fly !== 0) return;
    setFly(dir);
    setCount((c) => c + 1);
    window.setTimeout(() => {
      setDeck((d) => [...d.slice(1), d[0]]);
      setFly(0);
    }, 220);
  };

  const top = deck[0];
  return (
    <div className="flex h-full flex-col items-center justify-center gap-2">
      <div className="relative flex h-48 w-60 items-center justify-center">
        {[...deck.slice(1)].reverse().map((c, i) => {
          const depth = deck.length - 2 - i; // 0 = 紧贴顶卡
          return (
            <div
              key={c.id}
              className="absolute flex h-44 w-60 flex-col justify-between rounded-2xl border border-neutral-200 bg-white p-4 shadow-md"
              style={{ transform: 'translateY(' + -depth * 10 + 'px) scale(' + (0.95 - depth * 0.03) + ')' }}
            >
              <span className={'w-fit rounded-full px-2 py-0.5 text-[11px] font-semibold text-white ' + c.color}>{c.tag}</span>
              <div>
                <p className="text-sm font-bold">{c.title}</p>
                <p className="text-xs text-neutral-500">{c.text}</p>
              </div>
            </div>
          );
        })}
        <motion.div
          key={top.id}
          drag="x"
          dragConstraints={{ left: 0, right: 0 }}
          dragElastic={0.9}
          onDragEnd={(_, info) => {
            if (Math.abs(info.offset.x) > 90) dismiss(info.offset.x > 0 ? 1 : -1);
          }}
          animate={{ x: fly * 420, rotate: fly * 18, opacity: fly !== 0 ? 0 : 1 }}
          transition={{ type: 'spring', stiffness: 300, damping: 25 }}
          className="absolute flex h-44 w-60 cursor-grab flex-col justify-between rounded-2xl bg-neutral-900 p-4 text-white shadow-xl active:cursor-grabbing"
        >
          <span className={'w-fit rounded-full px-2 py-0.5 text-[11px] font-semibold text-white ' + top.color}>{top.tag}</span>
          <div>
            <p className="text-base font-bold">{top.title}</p>
            <p className="text-xs opacity-70">{top.text}</p>
          </div>
          <p className="text-center text-[11px] opacity-50">← 左右拖走我 →</p>
        </motion.div>
      </div>
      <p className="text-xs text-neutral-500">已划走 {count} 张 · 拖动超过 90px 飞出</p>
    </div>
  );
}
