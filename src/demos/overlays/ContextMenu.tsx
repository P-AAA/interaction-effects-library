import { useRef, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';

/**
 * 右键菜单
 * 在容器内右键，菜单在光标处出现：120ms 内从 scale(0.92) 放大淡入，
 * 位置贴近容器边缘时自动收进容器内；点击任意处关闭
 */
const ITEMS = ['打开', '重命名', '复制链接', '移到回收站'];

export default function ContextMenu() {
  const ref = useRef<HTMLDivElement>(null);
  const [pos, setPos] = useState<{ x: number; y: number } | null>(null);
  const [picked, setPicked] = useState('');

  return (
    <div
      ref={ref}
      className="relative flex h-full w-full items-center justify-center overflow-hidden"
      onContextMenu={(e) => {
        e.preventDefault();
        const rect = ref.current?.getBoundingClientRect();
        if (!rect) return;
        setPos({
          x: Math.min(e.clientX - rect.left, rect.width - 150),
          y: Math.min(e.clientY - rect.top, rect.height - 150),
        });
      }}
      onClick={() => setPos(null)}
    >
      <div className="rounded-2xl border border-dashed border-neutral-300 bg-neutral-50 px-6 py-8 text-center">
        <p className="text-sm font-medium text-neutral-700">在此区域右键试试</p>
        <p className="mt-1 text-xs text-neutral-400">
          {picked ? '你选择了：「' + picked + '」' : '菜单会在光标处弹出'}
        </p>
      </div>

      <AnimatePresence>
        {pos && (
          <motion.ul
            className="absolute z-10 w-36 overflow-hidden rounded-xl border border-neutral-200 bg-white py-1 shadow-xl"
            style={{ left: pos.x, top: pos.y }}
            initial={{ opacity: 0, scale: 0.92 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.95 }}
            transition={{ duration: 0.12, ease: [0.22, 1, 0.36, 1] }}
          >
            {ITEMS.map((item) => (
              <li key={item}>
                <button
                  type="button"
                  onClick={() => {
                    setPicked(item);
                    setPos(null);
                  }}
                  className="w-full px-3 py-2 text-left text-xs text-neutral-700 hover:bg-neutral-100"
                >
                  {item}
                </button>
              </li>
            ))}
          </motion.ul>
        )}
      </AnimatePresence>
    </div>
  );
}
