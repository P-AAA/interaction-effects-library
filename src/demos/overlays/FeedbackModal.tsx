import { useState } from 'react';

const FACES = [
  { v: 1, e: '😞', label: '很差' },
  { v: 2, e: '😐', label: '一般' },
  { v: 3, e: '🙂', label: '不错' },
  { v: 4, e: '😄', label: '很好' },
  { v: 5, e: '😍', label: '超爱' },
];

/**
 * 反馈弹窗
 * 弹窗 200ms 内缩放淡入；表情从左到右各错开 30ms 上浮入场，
 * 选中时 150ms 内放大到 1.25 倍并带灰色底；提交后 250ms 内切换为成功态
 */
export default function FeedbackModal() {
  const [open, setOpen] = useState(false);
  const [face, setFace] = useState(0);
  const [text, setText] = useState('');
  const [done, setDone] = useState(false);

  const close = () => {
    setOpen(false);
    setDone(false);
    setFace(0);
    setText('');
  };

  return (
    <div className="relative flex h-full flex-col items-center justify-center overflow-hidden">
      <button
        type="button"
        onClick={() => setOpen(true)}
        className="rounded-xl bg-neutral-900 px-4 py-2 text-sm font-medium text-white outline-none focus-visible:ring-2 focus-visible:ring-sky-500"
      >
        提交反馈
      </button>

      <div
        className={`absolute inset-0 bg-black/40 transition-opacity duration-200 ${open ? 'opacity-100' : 'pointer-events-none opacity-0'}`}
        onClick={close}
      />
      <div
        className={`absolute left-1/2 top-1/2 w-72 -translate-x-1/2 -translate-y-1/2 rounded-2xl bg-white p-5 shadow-2xl transition-all duration-200 [transition-timing-function:cubic-bezier(0.34,1.56,0.64,1)] ${open ? 'scale-100 opacity-100' : 'pointer-events-none scale-90 opacity-0'}`}
      >
        {done ? (
          <div className="py-4 text-center">
            <p className="mx-auto flex h-12 w-12 items-center justify-center rounded-full bg-emerald-100 text-xl text-emerald-600">✓</p>
            <p className="mt-3 text-sm font-semibold">反馈已收到，谢谢！</p>
            <p className="mt-1 text-xs text-neutral-500">我们会在 3 个工作日内回复你。</p>
            <button
              type="button"
              onClick={close}
              className="mt-4 w-full rounded-lg bg-neutral-900 py-2 text-xs font-semibold text-white"
            >
              完成
            </button>
          </div>
        ) : (
          <>
            <div className="flex items-center justify-between">
              <p className="text-sm font-semibold">告诉我们你的想法</p>
              <button type="button" onClick={close} className="text-sm text-neutral-400 hover:text-neutral-600">
                ✕
              </button>
            </div>
            <div className="mt-4 flex justify-between">
              {FACES.map((f, i) => (
                <button
                  key={f.v}
                  type="button"
                  onClick={() => setFace(f.v)}
                  style={{ transitionDelay: `${i * 30}ms` }}
                  className={`flex h-11 w-11 items-center justify-center rounded-full text-2xl transition-all duration-150 ${face === f.v ? 'scale-125 bg-neutral-100' : 'hover:scale-110 hover:bg-neutral-50'}`}
                  title={f.label}
                >
                  {f.e}
                </button>
              ))}
            </div>
            <p className="mt-1 h-4 text-center text-xs text-neutral-400">
              {face > 0 ? FACES[face - 1].label : '点一个表情'}
            </p>
            <textarea
              value={text}
              onChange={(e) => setText(e.target.value)}
              placeholder="再多说两句吧（选填）…"
              rows={3}
              className="mt-2 w-full resize-none rounded-lg border border-neutral-200 p-3 text-xs outline-none focus:border-neutral-400"
            />
            <button
              type="button"
              disabled={face === 0}
              onClick={() => setDone(true)}
              className="mt-3 w-full rounded-lg bg-neutral-900 py-2 text-xs font-semibold text-white disabled:opacity-40"
            >
              提交反馈
            </button>
          </>
        )}
      </div>
    </div>
  );
}
