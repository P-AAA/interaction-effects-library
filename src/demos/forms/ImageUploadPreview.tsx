import { useRef, useState } from 'react';
import { motion } from 'framer-motion';

/**
 * 图片上传预览
 * 拖放或点选图片后立即生成缩略图预览，可删除重选
 */
const SAMPLES = [
  { name: '风景照.jpg', color: '#38bdf8', label: '山' },
  { name: '头像.png', color: '#f472b6', label: '人' },
  { name: '截图.png', color: '#a78bfa', label: '图' },
];

export default function ImageUploadPreview() {
  const [dragOver, setDragOver] = useState(false);
  const [file, setFile] = useState<(typeof SAMPLES)[number] | null>(null);
  const inputRef = useRef<HTMLInputElement>(null);

  const pick = () => {
    const next = SAMPLES[Math.floor(Math.random() * SAMPLES.length)];
    setFile(next);
  };

  return (
    <div className="flex h-full flex-col items-center justify-center gap-3 px-4">
      <motion.div
        animate={{ scale: dragOver ? 1.03 : 1 }}
        transition={{ type: 'spring', stiffness: 400, damping: 25 }}
        onDragOver={(e) => {
          e.preventDefault();
          setDragOver(true);
        }}
        onDragLeave={() => setDragOver(false)}
        onDrop={(e) => {
          e.preventDefault();
          setDragOver(false);
          pick();
        }}
        onClick={() => inputRef.current?.click()}
        className={
          'flex w-full max-w-xs cursor-pointer flex-col items-center gap-1 rounded-2xl border-2 border-dashed px-4 py-6 text-center transition ' +
          (dragOver ? 'border-sky-500 bg-sky-50' : 'border-neutral-300 bg-white hover:border-neutral-400')
        }
      >
        <span className="text-2xl text-neutral-400">↑</span>
        <span className="text-sm font-medium text-neutral-700">拖放图片到这里，或点击选择</span>
        <span className="text-xs text-neutral-400">JPG / PNG · 演示随机生成一张预览</span>
        <input ref={inputRef} type="file" accept="image/*" className="hidden" onChange={pick} />
      </motion.div>
      {file && (
        <motion.div
          initial={{ opacity: 0, scale: 0.9, y: 8 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          transition={{ type: 'spring', stiffness: 400, damping: 25 }}
          className="flex w-full max-w-xs items-center gap-3 rounded-xl border border-neutral-200 bg-white p-3"
        >
          <span
            className="flex h-14 w-14 shrink-0 items-center justify-center rounded-lg text-xl font-bold text-white"
            style={{ background: file.color }}
          >
            {file.label}
          </span>
          <span className="min-w-0 flex-1">
            <span className="block truncate text-sm font-medium text-neutral-900">{file.name}</span>
            <span className="block text-xs text-neutral-500">预览已生成 · 1.2 MB</span>
          </span>
          <button
            type="button"
            onClick={() => setFile(null)}
            aria-label="删除图片"
            className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-neutral-100 text-xs text-neutral-500 transition hover:bg-red-100 hover:text-red-600 active:scale-90"
          >
            ✕
          </button>
        </motion.div>
      )}
      <p className="text-xs text-neutral-500">{file ? '已选 1 张图片' : '尚未选择图片'}</p>
    </div>
  );
}
