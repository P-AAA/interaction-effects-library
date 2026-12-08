import { useRef, useState } from 'react';
import { motion } from 'framer-motion';

/**
 * 下拉刷新
 * 在列表顶部向下拖，下拉超过 70px 松手触发刷新，1.2 秒后顶部插入一条新内容
 */
export default function PullRefresh() {
  const [items, setItems] = useState(['消息 3', '消息 2', '消息 1']);
  const [pull, setPull] = useState(0);
  const [refreshing, setRefreshing] = useState(false);
  const [count, setCount] = useState(4);
  const startY = useRef(0);
  const dragging = useRef(false);

  const onPointerDown = (e: React.PointerEvent) => {
    if (refreshing) return;
    dragging.current = true;
    startY.current = e.clientY;
  };

  const onPointerMove = (e: React.PointerEvent) => {
    if (!dragging.current || refreshing) return;
    const dy = e.clientY - startY.current;
    setPull(dy > 0 ? Math.min(120, dy * 0.6) : 0);
  };

  const endDrag = () => {
    if (!dragging.current) return;
    dragging.current = false;
    if (pull > 70) {
      setRefreshing(true);
      setPull(48);
      window.setTimeout(() => {
        setItems((list) => ['新消息 ' + count, ...list]);
        setCount((c) => c + 1);
        setRefreshing(false);
        setPull(0);
      }, 1200);
    } else {
      setPull(0);
    }
  };

  const hint = refreshing ? '刷新中…' : pull > 70 ? '松开立即刷新' : pull > 0 ? '继续下拉…' : '在列表顶部向下拉';

  return (
    <div className="flex h-full flex-col items-center justify-center gap-3 px-6">
      <div
        className="h-44 w-full max-w-xs touch-none select-none overflow-hidden rounded-2xl border border-neutral-200 bg-white"
        onPointerDown={onPointerDown}
        onPointerMove={onPointerMove}
        onPointerUp={endDrag}
        onPointerLeave={endDrag}
      >
        <motion.div animate={{ y: pull }} transition={{ type: 'spring', stiffness: 300, damping: 25 }}>
          <div className="flex h-12 items-center justify-center text-xs text-neutral-500">
            {refreshing ? <span className="inline-block h-4 w-4 animate-spin rounded-full border-2 border-neutral-300 border-t-sky-500" /> : null}
            <span className="ml-2">{hint}</span>
          </div>
          {items.map((item) => (
            <div key={item} className="border-t border-neutral-100 px-4 py-3 text-sm text-neutral-700">
              {item}
            </div>
          ))}
        </motion.div>
      </div>
      <p className="text-xs text-neutral-400">下拉超过 70px 松手触发刷新</p>
    </div>
  );
}
