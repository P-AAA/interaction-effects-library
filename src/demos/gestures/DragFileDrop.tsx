import { useRef, useState } from 'react';

/**
 * 拖拽文件投放区：拖文件进入时边框变蓝、区域放大 1.02，松手后列出文件名
 */
export default function DragFileDrop() {
  const [dragging, setDragging] = useState(false);
  const [files, setFiles] = useState<string[]>([]);
  const inputRef = useRef<HTMLInputElement>(null);

  const addFiles = (list: FileList | null) => {
    if (!list) return;
    setFiles((prev) => [...prev, ...Array.from(list).map((f) => f.name)]);
  };

  return (
    <div className="flex h-full flex-col items-center justify-center gap-3 px-6">
      <div
        role="button"
        tabIndex={0}
        onClick={() => inputRef.current?.click()}
        onDragOver={(e) => {
          e.preventDefault();
          setDragging(true);
        }}
        onDragLeave={() => setDragging(false)}
        onDrop={(e) => {
          e.preventDefault();
          setDragging(false);
          addFiles(e.dataTransfer.files);
        }}
        className={
          'flex h-36 w-full max-w-xs cursor-pointer flex-col items-center justify-center gap-1 rounded-2xl border-2 border-dashed transition-all ' +
          (dragging ? 'scale-[1.02] border-sky-500 bg-sky-50' : 'border-neutral-300 bg-white')
        }
      >
        <span className="text-2xl text-neutral-400">⇪</span>
        <span className="text-sm font-medium text-neutral-700">
          {dragging ? '松手放入文件' : '拖文件到这里，或点击选择'}
        </span>
        <span className="text-xs text-neutral-400">支持真实文件拖入</span>
      </div>
      <input
        ref={inputRef}
        type="file"
        multiple
        className="hidden"
        onChange={(e) => addFiles(e.target.files)}
      />
      {files.length > 0 ? (
        <ul className="max-h-24 w-full max-w-xs space-y-1 overflow-auto">
          {files.map((f, i) => (
            <li
              key={i}
              className="flex items-center gap-2 rounded-lg bg-white px-3 py-1.5 text-xs text-neutral-700 shadow-sm ring-1 ring-neutral-200"
            >
              <span className="text-sky-500">✓</span>
              {f}
            </li>
          ))}
        </ul>
      ) : (
        <p className="text-xs text-neutral-500">尚未放入文件</p>
      )}
    </div>
  );
}
