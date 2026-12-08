import { useRef, useState } from 'react';
import { motion } from 'framer-motion';

const MENU = ['复制', '分享', '收藏', '删除'];

/**
 * 长按菜单：按住卡片 500ms 后在按压点弹出菜单，底部进度条同步填充
 */
export default function LongPressMenu() {
  const [menu, setMenu] = useState<{ x: number; y: number } | null>(null);
  const [pressing, setPressing] = useState(false);
  const [note, setNote] = useState('长按卡片 500ms 弹出菜单');
  const timer = useRef<number | null>(null);
  const pos = useRef({ x: 0, y: 0 });

  const cancel = () => {
    if (timer.current !== null) window.clearTimeout(timer.current);
    timer.current = null;
    setPressing(false);
  };

  return (
    <div className="flex h-full flex-col items-center justify-center gap-3 px-6">
      <div
        onPointerDown={(e) => {
          const rect = e.currentTarget.getBoundingClientRect();
          pos.current = { x: e.clientX - rect.left, y: e.clientY - rect.top };
          setPressing(true);
          timer.current = window.setTimeout(() => {
            setMenu(pos.current);
            setPressing(false);
            if (navigator.vibrate) navigator.vibrate(12);
          }, 500);
        }}
        onPointerUp={cancel}
        onPointerLeave={cancel}
        onContextMenu={(e) => e.preventDefault()}
        className="relative flex h-40 w-full max-w-xs select-none flex-col items-center justify-center gap-2 overflow-hidden rounded-2xl bg-white shadow-sm ring-1 ring-neutral-200"
      >
        <span className="text-3xl text-neutral-300">▦</span>
        <span className="text-sm font-medium text-neutral-700">长按我</span>
        <span className="text-xs text-neutral-400">按住 500ms 后弹出菜单</span>
        <div className="absolute inset-x-0 bottom-0 h-1 bg-neutral-100">
          <div
            className="h-full bg-sky-500 transition-all duration-500 ease-linear"
            style={{ width: pressing ? '100%' : '0%' }}
          />
        </div>
        {menu && (
          <motion.div
            initial={{ scale: 0.7, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            transition={{ type: 'spring', stiffness: 500, damping: 26 }}
            className="absolute z-10 w-32 overflow-hidden rounded-xl bg-neutral-900 py-1 text-white shadow-xl"
            style={{ left: Math.min(menu.x, 200), top: Math.min(menu.y, 110) }}
            onPointerDown={(e) => e.stopPropagation()}
          >
            {MENU.map((item) => (
              <button
                key={item}
                type="button"
                onClick={() => {
                  setNote('已选择：' + item);
                  setMenu(null);
                }}
                className="block w-full px-3 py-2 text-left text-sm hover:bg-white/10"
              >
                {item}
              </button>
            ))}
          </motion.div>
        )}
      </div>
      <p className="text-xs text-neutral-500">{note}</p>
    </div>
  );
}
