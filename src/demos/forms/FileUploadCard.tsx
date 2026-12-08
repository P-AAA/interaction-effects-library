import { useEffect, useRef, useState } from 'react';
import { motion } from 'framer-motion';

/**
 * 文件上传卡
 * 点击选文件或拖放进区域，显示文件名与模拟上传进度
 */
export default function FileUploadCard() {
  const [fileName, setFileName] = useState('');
  const [progress, setProgress] = useState(0);
  const [dragging, setDragging] = useState(false);
  const inputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    if (!fileName || progress >= 100) return;
    const t = window.setInterval(() => {
      setProgress((p) => Math.min(100, p + Math.random() * 9 + 3));
    }, 120);
    return () => window.clearInterval(t);
  }, [fileName, progress]);

  const start = (name: string) => {
    setFileName(name);
    setProgress(0);
  };

  return (
    <div className="flex h-full flex-col items-center justify-center gap-3 px-4">
      <motion.div
        role="button"
        tabIndex={0}
        onClick={() => inputRef.current?.click()}
        onKeyDown={(e) => e.key === 'Enter' && inputRef.current?.click()}
        onDragOver={(e) => {
          e.preventDefault();
          setDragging(true);
        }}
        onDragLeave={() => setDragging(false)}
        onDrop={(e) => {
          e.preventDefault();
          setDragging(false);
          const f = e.dataTransfer.files[0];
          if (f) start(f.name);
        }}
        animate={{ scale: dragging ? 1.03 : 1 }}
        className={
          'flex w-full max-w-xs cursor-pointer flex-col items-center gap-1 rounded-2xl border-2 border-dashed px-4 py-6 text-center outline-none transition-colors ' +
          (dragging
            ? 'border-sky-500 bg-sky-50'
            : 'border-neutral-300 bg-white hover:border-neutral-400')
        }
      >
        <span className="text-xl text-neutral-400">⇪</span>
        <p className="text-sm font-medium text-neutral-800">
          {dragging ? '松手开始上传' : '点击选择或拖放文件到这里'}
        </p>
        <p className="text-xs text-neutral-400">支持任意文件 · 单个演示文件</p>
      </motion.div>
      <input
        ref={inputRef}
        type="file"
        className="hidden"
        onChange={(e) => {
          const f = e.target.files?.[0];
          if (f) start(f.name);
          e.target.value = '';
        }}
      />
      {fileName && (
        <div className="w-full max-w-xs rounded-xl border border-neutral-200 bg-white px-3 py-2">
          <div className="flex items-center justify-between gap-2 text-xs">
            <span className="truncate font-medium text-neutral-700">{fileName}</span>
            <span className="shrink-0 text-neutral-500">
              {progress >= 100 ? '✓ 已完成' : Math.floor(progress) + '%'}
            </span>
          </div>
          <div className="mt-2 h-1.5 overflow-hidden rounded-full bg-neutral-100">
            <motion.div
              className={'h-full rounded-full ' + (progress >= 100 ? 'bg-emerald-500' : 'bg-sky-500')}
              animate={{ width: progress + '%' }}
              transition={{ ease: 'easeOut', duration: 0.15 }}
            />
          </div>
        </div>
      )}
    </div>
  );
}
