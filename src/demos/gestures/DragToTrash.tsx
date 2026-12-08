import { useRef, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

const INITIAL = [
  { id: 1, label: '旧截图.png' },
  { id: 2, label: '草稿.docx' },
  { id: 3, label: '临时笔记.txt' },
];

/**
 * 拖拽到回收站：把文件拖进回收站区域松手删除，悬停时回收站放大变红
 */
export default function DragToTrash() {
  const [files, setFiles] = useState(INITIAL);
  const [hoverTrash, setHoverTrash] = useState(false);
  const trashRef = useRef<HTMLDivElement>(null);

  const overTrash = (x: number, y: number) => {
    const r = trashRef.current?.getBoundingClientRect();
    return !!r && x >= r.left && x <= r.right && y >= r.top && y <= r.bottom;
  };

  return (
    <div className="flex h-full flex-col items-center justify-center gap-3 px-6">
      <div className="flex w-full max-w-xs flex-col gap-2">
        <AnimatePresence>
          {files.map((f) => (
            <motion.div
              key={f.id}
              layout
              drag
              dragSnapToOrigin
              dragElastic={0.1}
              onDrag={(_e, info) => setHoverTrash(overTrash(info.point.x, info.point.y))}
              onDragEnd={(_e, info) => {
                setHoverTrash(false);
                if (overTrash(info.point.x, info.point.y)) {
                  setFiles((prev) => prev.filter((it) => it.id !== f.id));
                }
              }}
              exit={{ opacity: 0, scale: 0.8, transition: { duration: 0.18 } }}
              whileDrag={{ scale: 1.05, zIndex: 20, boxShadow: '0 12px 24px rgba(0,0,0,.18)' }}
              className="flex cursor-grab items-center rounded-xl bg-white px-4 py-3 text-sm font-medium text-neutral-800 shadow-sm ring-1 ring-neutral-200 active:cursor-grabbing"
            >
              <span className="mr-2 text-neutral-400">▣</span>
              {f.label}
            </motion.div>
          ))}
        </AnimatePresence>
        {files.length === 0 && (
          <p className="rounded-xl bg-white px-4 py-3 text-center text-xs text-neutral-400 ring-1 ring-neutral-200">
            文件已全部清理 · 刷新后恢复
          </p>
        )}
      </div>
      <motion.div
        ref={trashRef}
        animate={{ scale: hoverTrash ? 1.12 : 1 }}
        transition={{ type: 'spring', stiffness: 400, damping: 24 }}
        className={`grid h-16 w-full max-w-xs place-items-center rounded-2xl text-sm font-semibold transition-colors ${
          hoverTrash ? 'bg-rose-500 text-white' : 'bg-neutral-100 text-neutral-500 ring-1 ring-neutral-200'
        }`}
      >
        {hoverTrash ? '松手删除' : '⌫ 拖文件到这里删除'}
      </motion.div>
      <p className="text-xs text-neutral-500">拖动文件到回收站松手删除 · 未拖到则弹回</p>
    </div>
  );
}
