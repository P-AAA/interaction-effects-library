import { useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';

/**
 * 嵌套右键菜单
 * 右键在光标处弹出菜单，悬停「更多」项时子菜单 150ms 内从右侧滑出；
 * 选中任意项后显示执行反馈并关闭全部菜单
 */
export default function NestedContextMenu() {
  const [pos, setPos] = useState<{ x: number; y: number } | null>(null);
  const [sub, setSub] = useState(false);
  const [last, setLast] = useState('');

  const pick = (label: string) => {
    setLast(label);
    setPos(null);
    setSub(false);
  };

  return (
    <div className="relative h-full w-full overflow-hidden">
      <div
        className="flex h-full flex-col items-center justify-center gap-3"
        onContextMenu={(e) => {
          e.preventDefault();
          setSub(false);
          setPos({ x: e.clientX, y: e.clientY });
        }}
        onClick={() => setPos(null)}
      >
        <div className="rounded-2xl border border-dashed border-neutral-300 bg-neutral-50 px-8 py-10 text-center">
          <p className="text-sm text-neutral-600">在此区域右键</p>
          <p className="mt-1 text-xs text-neutral-400">「更多」项悬停会展开子菜单</p>
        </div>
        <p className="text-xs text-neutral-500">{last ? '已执行：' + last : '右键试试'}</p>
      </div>

      <AnimatePresence>
        {pos && (
          <motion.div
            className="absolute z-10 w-40 rounded-xl border border-neutral-200 bg-white p-1 shadow-xl"
            style={{ left: Math.min(pos.x, 200), top: Math.min(pos.y, 160) }}
            initial={{ opacity: 0, scale: 0.92 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.95 }}
            transition={{ duration: 0.12, ease: [0.22, 1, 0.36, 1] }}
          >
            <button type="button" onClick={() => pick('打开')} className="block w-full rounded-lg px-3 py-2 text-left text-xs text-neutral-600 hover:bg-neutral-100">打开</button>
            <button type="button" onClick={() => pick('重命名')} className="block w-full rounded-lg px-3 py-2 text-left text-xs text-neutral-600 hover:bg-neutral-100">重命名</button>
            <div className="relative" onMouseEnter={() => setSub(true)} onMouseLeave={() => setSub(false)}>
              <button type="button" className="flex w-full items-center justify-between rounded-lg px-3 py-2 text-left text-xs text-neutral-600 hover:bg-neutral-100">
                更多 <span>›</span>
              </button>
              <AnimatePresence>
                {sub && (
                  <motion.div
                    className="absolute left-full top-0 ml-1 w-36 rounded-xl border border-neutral-200 bg-white p-1 shadow-xl"
                    initial={{ opacity: 0, x: -8 }}
                    animate={{ opacity: 1, x: 0 }}
                    exit={{ opacity: 0, x: -6 }}
                    transition={{ duration: 0.15 }}
                  >
                    <button type="button" onClick={() => pick('导出 PDF')} className="block w-full rounded-lg px-3 py-2 text-left text-xs text-neutral-600 hover:bg-neutral-100">导出 PDF</button>
                    <button type="button" onClick={() => pick('导出图片')} className="block w-full rounded-lg px-3 py-2 text-left text-xs text-neutral-600 hover:bg-neutral-100">导出图片</button>
                    <button type="button" onClick={() => pick('打印')} className="block w-full rounded-lg px-3 py-2 text-left text-xs text-neutral-600 hover:bg-neutral-100">打印</button>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
            <button type="button" onClick={() => pick('删除')} className="block w-full rounded-lg px-3 py-2 text-left text-xs text-red-500 hover:bg-red-50">删除</button>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
