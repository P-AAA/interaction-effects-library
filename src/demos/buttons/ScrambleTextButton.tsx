import { useRef, useState } from 'react';

const CHARS = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789#$%&@';
const TARGET = '立即开始';

/**
 * 乱码解码按钮
 * 悬停 0.6s 文字逐字从乱码解码回原文，每 50ms 刷新一帧
 */
export default function ScrambleTextButton() {
  const [text, setText] = useState(TARGET);
  const timer = useRef(0);
  const scramble = () => {
    window.clearInterval(timer.current);
    const start = performance.now();
    timer.current = window.setInterval(() => {
      const p = Math.min(1, (performance.now() - start) / 600);
      const reveal = Math.floor(p * TARGET.length);
      let out = '';
      for (let i = 0; i < TARGET.length; i++) {
        out += i < reveal ? TARGET[i] : CHARS[Math.floor(Math.random() * CHARS.length)];
      }
      setText(out);
      if (p >= 1) {
        window.clearInterval(timer.current);
        setText(TARGET);
      }
    }, 50);
  };
  return (
    <div className="flex h-full flex-col items-center justify-center gap-3">
      <button
        type="button"
        onMouseEnter={scramble}
        className="h-12 w-44 rounded-2xl bg-neutral-900 font-mono text-sm font-semibold tracking-widest text-emerald-400 outline-none focus-visible:ring-2 focus-visible:ring-sky-500"
      >
        {text}
      </button>
      <p className="text-xs text-neutral-500">悬停 0.6s 文字逐字从乱码解码回原文，每 50ms 刷新一帧</p>
    </div>
  );
}
