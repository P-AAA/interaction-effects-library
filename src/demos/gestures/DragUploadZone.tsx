import { useRef, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

interface UpFile { id: number; name: string; progress: number }

/**
 * 拖拽上传区：拖入文件模拟上传进度条，点击也可选择文件
 */
export default function DragUploadZone() {
  const [over, setOver] = useState(false);
  const [files, setFiles] = useState<UpFile[]>([]);
  const inputRef = useRef<HTMLInputElement>(null);
  const idRef = useRef(0);

  const addFiles = (list: FileList | null) => {
    if (!list) return;
    Array.from(list).forEach((f) => {
      const id = ++idRef.current;
      setFiles((prev) => [...prev, { id, name: f.name, progress: 0 }]);
      const tick = setInterval(() => {
        setFiles((prev) =>
          prev.map((it) => {
            if (it.id !== id) return it;
            const next = Math.min(100, it.progress + 12 + Math.random() * 10);
            if (next >= 100) clearInterval(tick);
            return { ...it, progress: Math.round(next) };
          }),
        );
      }, 180);
    });
  };

  return (
    <div className="flex h-full flex-col items-center justify-center gap-3 px-6">
      <motion.div
        animate={{ scale: over ? 1.03 : 1 }}
        onClick={() => inputRef.current?.click()}
        onDragOver={(e) => { e.preventDefault(); setOver(true); }}
        onDragLeave={() => setOver(false)}
        onDrop={(e) => { e.preventDefault(); setOver(false); addFiles(e.dataTransfer.files); }}
        className={`flex h-28 w-full max-w-xs cursor-pointer flex-col items-center justify-center gap-1 rounded-2xl border-2 border-dashed transition-colors ${
          over ? 'border-sky-500 bg-sky-50' : 'border-neutral-300 bg-white'
        }`}
      >
        <span className="text-2xl text-sky-500">⇪</span>
        <b className="text-sm text-neutral-700">{over ? '松手开始上传' : '拖文件到这里，或点击选择'}</b>
        <span className="text-xs text-neutral-400">支持真实文件拖入 · 显示上传进度</span>
      </motion.div>
      <input ref={inputRef} type="file" multiple hidden onChange={(e) => addFiles(e.target.files)} />
      <div className="flex w-full max-w-xs flex-col gap-2">
        <AnimatePresence>
          {files.map((f) => (
            <motion.div
              key={f.id}
              initial={{ opacity: 0, y: 6 }}
              animate={{ opacity: 1, y: 0 }}
              className="rounded-xl bg-white px-3 py-2 shadow-sm ring-1 ring-neutral-200"
            >
              <div className="flex justify-between text-xs text-neutral-700">
                <span className="truncate">{f.name}</span>
                <span className={f.progress >= 100 ? 'text-emerald-600' : 'text-sky-600'}>
                  {f.progress >= 100 ? '✓ 完成' : `${f.progress}%`}
                </span>
              </div>
              <div className="mt-1.5 h-1.5 overflow-hidden rounded-full bg-neutral-100">
                <div className="h-full rounded-full bg-sky-500 transition-all duration-150" style={{ width: `${f.progress}%` }} />
              </div>
            </motion.div>
          ))}
        </AnimatePresence>
      </div>
      {files.length === 0 && <p className="text-xs text-neutral-500">尚未上传文件</p>}
    </div>
  );
}
