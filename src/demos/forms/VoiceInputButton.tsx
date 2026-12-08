import { useEffect, useRef, useState } from 'react';
import { motion } from 'framer-motion';

/**
 * 语音输入按钮
 * 按住录音，波形条随时间跳动，松开后模拟识别出文字填入输入框
 */
const PHRASES = ['今天天气真不错', '帮我记一下开会时间', '搜索附近的咖啡店'];

export default function VoiceInputButton() {
  const [recording, setRecording] = useState(false);
  const [seconds, setSeconds] = useState(0);
  const [text, setText] = useState('');
  const timer = useRef<number | null>(null);

  useEffect(() => {
    if (!recording) return;
    timer.current = window.setInterval(() => setSeconds((s) => s + 1), 1000);
    return () => {
      if (timer.current) window.clearInterval(timer.current);
    };
  }, [recording]);

  const start = () => {
    setRecording(true);
    setSeconds(0);
  };
  const stop = () => {
    setRecording(false);
    if (timer.current) window.clearInterval(timer.current);
    setText(PHRASES[Math.floor(Math.random() * PHRASES.length)]);
  };

  return (
    <div className="flex h-full flex-col items-center justify-center gap-3 px-4">
      <div className="w-full max-w-xs">
        <div className="flex items-center gap-2 rounded-xl border border-neutral-300 bg-white px-3 py-2.5 transition focus-within:border-sky-500 focus-within:ring-2 focus-within:ring-sky-200">
          <span className="text-sm text-neutral-400">⌕</span>
          <input
            value={text}
            onChange={(e) => setText(e.target.value)}
            placeholder="按住下方按钮语音输入"
            className="min-w-0 flex-1 text-sm outline-none"
          />
        </div>
        <div className="mt-4 flex flex-col items-center gap-2">
          <motion.button
            type="button"
            animate={recording ? { scale: [1, 1.08, 1] } : { scale: 1 }}
            transition={recording ? { repeat: Infinity, duration: 0.8 } : { duration: 0.2 }}
            onPointerDown={start}
            onPointerUp={stop}
            onPointerLeave={() => recording && stop()}
            aria-label="按住说话"
            className={
              'flex h-16 w-16 touch-none items-center justify-center rounded-full text-2xl text-white shadow-lg transition ' +
              (recording ? 'bg-red-500 shadow-red-200' : 'bg-sky-500 shadow-sky-200')
            }
          >
            ♪
          </motion.button>
          {recording && (
            <div className="flex h-8 items-end gap-1">
              {[0, 1, 2, 3, 4, 5, 6].map((i) => (
                <motion.span
                  key={i}
                  animate={{ height: [6, 14 + ((i * 7) % 16), 6] }}
                  transition={{ repeat: Infinity, duration: 0.7 + i * 0.05, ease: 'easeInOut' }}
                  className="w-1 rounded-full bg-red-400"
                />
              ))}
            </div>
          )}
          <p className="text-xs text-neutral-500">
            {recording ? '正在录音 ' + seconds + 's · 松开发送' : '按住说话，松开识别'}
          </p>
        </div>
      </div>
    </div>
  );
}
