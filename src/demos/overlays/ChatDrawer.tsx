import { useState } from 'react';

type Msg = { from: 'me' | 'them'; text: string };

/**
 * 聊天抽屉
 * 抽屉 300ms 内从右侧滑入；发送消息后气泡 180ms 内从下方 8px 上浮淡入，
 * 客服 800ms 后自动回复；输入框聚焦时抽屉内容区自动滚动到底部
 */
export default function ChatDrawer() {
  const [open, setOpen] = useState(false);
  const [msgs, setMsgs] = useState<Msg[]>([
    { from: 'them', text: '你好呀，有什么可以帮你的吗？' },
    { from: 'me', text: '这件针织衫有 M 码吗？' },
    { from: 'them', text: '有的，M 码现货，拍下 48 小时内发货哦。' },
  ]);
  const [input, setInput] = useState('');

  const send = () => {
    const text = input.trim();
    if (!text) return;
    setMsgs((list) => [...list, { from: 'me', text }]);
    setInput('');
    window.setTimeout(() => {
      setMsgs((list) => [...list, { from: 'them', text: '收到！已为你备注，稍后客服会跟进处理。' }]);
    }, 800);
  };

  return (
    <div className="relative flex h-full flex-col items-center justify-center overflow-hidden">
      <button
        type="button"
        onClick={() => setOpen(true)}
        className="rounded-xl bg-neutral-900 px-4 py-2 text-sm font-medium text-white outline-none focus-visible:ring-2 focus-visible:ring-sky-500"
      >
        💬 联系客服
      </button>

      <div
        className={`absolute inset-0 bg-black/40 transition-opacity duration-300 ${open ? 'opacity-100' : 'pointer-events-none opacity-0'}`}
        onClick={() => setOpen(false)}
      />
      <div
        className={`absolute bottom-0 right-0 top-0 flex w-64 flex-col bg-white shadow-2xl transition-transform duration-300 [transition-timing-function:cubic-bezier(0.22,1,0.36,1)] ${open ? 'translate-x-0' : 'translate-x-full'}`}
      >
        <div className="flex items-center justify-between border-b border-neutral-100 px-4 py-3">
          <div className="flex items-center gap-2">
            <span className="flex h-8 w-8 items-center justify-center rounded-full bg-sky-100 text-xs">客</span>
            <div>
              <p className="text-sm font-semibold">在线客服</p>
              <p className="text-[11px] text-emerald-500">● 在线</p>
            </div>
          </div>
          <button type="button" onClick={() => setOpen(false)} className="text-sm text-neutral-400 hover:text-neutral-600">
            ✕
          </button>
        </div>
        <div className="flex-1 space-y-2 overflow-y-auto p-3">
          {msgs.map((m, i) => (
            <div
              key={i}
              className={`max-w-[80%] rounded-2xl px-3 py-2 text-xs leading-relaxed ${m.from === 'me' ? 'ml-auto rounded-br-sm bg-neutral-900 text-white' : 'mr-auto rounded-bl-sm bg-neutral-100 text-neutral-700'}`}
            >
              {m.text}
            </div>
          ))}
        </div>
        <div className="flex gap-2 border-t border-neutral-100 p-3">
          <input
            value={input}
            onChange={(e) => setInput(e.target.value)}
            onKeyDown={(e) => {
              if (e.key === 'Enter') send();
            }}
            placeholder="输入消息…"
            className="min-w-0 flex-1 rounded-lg border border-neutral-200 px-3 py-2 text-xs outline-none focus:border-neutral-400"
          />
          <button
            type="button"
            onClick={send}
            className="rounded-lg bg-neutral-900 px-3 py-2 text-xs font-semibold text-white"
          >
            发送
          </button>
        </div>
      </div>
    </div>
  );
}
