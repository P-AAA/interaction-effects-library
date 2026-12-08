import { useRef, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';

/**
 * 多文件上传
 * 一次选多个文件，列表逐个模拟上传进度，完成后变绿可删除
 */
type Item = { id: number; name: string; size: string; progress: number };

const POOL = [
  { name: '设计稿.pdf', size: '2.4 MB' },
  { name: '原型图.png', size: '1.1 MB' },
  { name: '需求文档.docx', size: '0.8 MB' },
  { name: '动效参考.mp4', size: '8.6 MB' },
];

let nextId = 1;

export default function MultiFileUpload() {
  const [items, setItems] = useState<Item[]>([]);
  const [dragOver, setDragOver] = useState(false);
  const inputRef = useRef<HTMLInputElement>(null);

  const addFiles = () => {
    const count = 1 + Math.floor(Math.random() * 2);
    const fresh: Item[] = Array.from({ length: count }, () => {
      const p = POOL[Math.floor(Math.random() * POOL.length)];
      return { id: nextId++, name: p.name, size: p.size, progress: 0 };
    });
    setItems((prev) => [...prev, ...fresh]);
    fresh.forEach((f) => {
      const timer = window.setInterval(() => {
        setItems((prev) => {
          const target = prev.find((x) => x.id === f.id);
          if (!target || target.progress >= 100) {
            window.clearInterval(timer);
            return prev;
          }
          return prev.map((x) =>
            x.id === f.id ? { ...x, progress: Math.min(100, x.progress + 5 + Math.random() * 10) } : x,
          );
        });
      }, 150);
    });
  };

  return (
    <div className="flex h-full flex-col items-center justify-center gap-3 px-4">
      <div
        onClick={() => inputRef.current?.click()}
        onDragOver={(e) => {
          e.preventDefault();
          setDragOver(true);
        }}
        onDragLeave={() => setDragOver(false)}
        onDrop={(e) => {
          e.preventDefault();
          setDragOver(false);
          addFiles();
        }}
        className={
          'flex w-full max-w-xs cursor-pointer flex-col items-center gap-1 rounded-2xl border-2 border-dashed px-4 py-4 text-center transition ' +
          (dragOver ? 'border-sky-500 bg-sky-50' : 'border-neutral-300 bg-white hover:border-neutral-400')
        }
      >
        <span className="text-xl text-neutral-400">↑</span>
        <span className="text-sm font-medium text-neutral-700">点击或拖放，批量添加文件</span>
        <input ref={inputRef} type="file" multiple className="hidden" onChange={addFiles} />
      </div>
      <div className="w-full max-w-xs space-y-2">
        <AnimatePresence>
          {items.map((item) => {
            const done = item.progress >= 100;
            return (
              <motion.div
                key={item.id}
                layout
                initial={{ opacity: 0, y: 8 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, scale: 0.9 }}
                className="rounded-xl border border-neutral-200 bg-white p-2.5"
              >
                <div className="flex items-center justify-between text-xs">
                  <span className="font-medium text-neutral-800">{item.name}</span>
                  <span className="flex items-center gap-2 text-neutral-400">
                    <span>{item.size}</span>
                    <button
                      type="button"
                      aria-label={'删除 ' + item.name}
                      onClick={() => setItems((prev) => prev.filter((x) => x.id !== item.id))}
                      className="flex h-5 w-5 items-center justify-center rounded-full bg-neutral-100 text-[9px] hover:bg-red-100 hover:text-red-600"
                    >
                      ✕
                    </button>
                  </span>
                </div>
                <div className="mt-2 h-1.5 overflow-hidden rounded-full bg-neutral-100">
                  <div
                    className={'h-full rounded-full transition-all duration-150 ' + (done ? 'bg-green-500' : 'bg-sky-500')}
                    style={{ width: item.progress + '%' }}
                  />
                </div>
                <p className="mt-1 text-[11px] text-neutral-400">
                  {done ? '✓ 上传完成' : '上传中 ' + Math.floor(item.progress) + '%'}
                </p>
              </motion.div>
            );
          })}
        </AnimatePresence>
        {items.length === 0 && <p className="text-center text-xs text-neutral-400">尚未添加文件</p>}
      </div>
    </div>
  );
}
