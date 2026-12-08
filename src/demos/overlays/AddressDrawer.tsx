import { useState } from 'react';

const ADDRS = [
  { id: 1, name: '林小北', tel: '138****1234', addr: '北京市朝阳区望京 SOHO T1 1208', tag: '公司' },
  { id: 2, name: '林小北', tel: '138****1234', addr: '北京市海淀区中关村大街 27 号', tag: '家里' },
  { id: 3, name: '林小北', tel: '138****1234', addr: '上海市浦东新区陆家嘴环路 1088 号', tag: '出差' },
];

/**
 * 地址选择抽屉
 * 底部抽屉 300ms 内从底部上滑；地址行点选时 150ms 内边框变黑、
 * 右侧出现对勾；点「确认地址」后触发按钮文案同步为所选地址
 */
export default function AddressDrawer() {
  const [open, setOpen] = useState(false);
  const [picked, setPicked] = useState(1);
  const [current, setCurrent] = useState(ADDRS[0]);

  return (
    <div className="relative flex h-full flex-col items-center justify-center overflow-hidden">
      <button
        type="button"
        onClick={() => setOpen(true)}
        className="max-w-[280px] truncate rounded-xl bg-neutral-900 px-4 py-2 text-sm font-medium text-white outline-none focus-visible:ring-2 focus-visible:ring-sky-500"
      >
        📍 {current.tag} · {current.addr}
      </button>

      <div
        className={`absolute inset-0 bg-black/40 transition-opacity duration-300 ${open ? 'opacity-100' : 'pointer-events-none opacity-0'}`}
        onClick={() => setOpen(false)}
      />
      <div
        className={`absolute inset-x-0 bottom-0 max-h-[85%] overflow-y-auto rounded-t-2xl bg-white shadow-2xl transition-transform duration-300 [transition-timing-function:cubic-bezier(0.22,1,0.36,1)] ${open ? 'translate-y-0' : 'translate-y-full'}`}
      >
        <div className="mx-auto mt-2 h-1.5 w-10 rounded-full bg-neutral-300" />
        <div className="flex items-center justify-between px-4 py-3">
          <p className="text-sm font-semibold">选择收货地址</p>
          <button type="button" onClick={() => setOpen(false)} className="text-sm text-neutral-400 hover:text-neutral-600">
            ✕
          </button>
        </div>
        <div className="space-y-2 px-4 pb-3">
          {ADDRS.map((a) => (
            <button
              key={a.id}
              type="button"
              onClick={() => setPicked(a.id)}
              className={`flex w-full items-start gap-3 rounded-xl border p-3 text-left transition-all duration-150 ${picked === a.id ? 'border-neutral-900 bg-neutral-50' : 'border-neutral-200 hover:border-neutral-300'}`}
            >
              <span className="mt-0.5 text-base">📍</span>
              <span className="min-w-0 flex-1">
                <span className="flex items-center gap-2 text-xs font-semibold">
                  {a.name} {a.tel}
                  <span className="rounded bg-neutral-100 px-1.5 py-0.5 text-[10px] font-normal text-neutral-500">{a.tag}</span>
                </span>
                <span className="mt-1 block truncate text-xs text-neutral-500">{a.addr}</span>
              </span>
              <span
                className={`mt-1 flex h-4 w-4 shrink-0 items-center justify-center rounded-full border text-[10px] text-white transition-all duration-150 ${picked === a.id ? 'scale-100 border-neutral-900 bg-neutral-900' : 'scale-90 border-neutral-300'}`}
              >
                {picked === a.id ? '✓' : ''}
              </span>
            </button>
          ))}
        </div>
        <div className="p-4 pt-1">
          <button
            type="button"
            onClick={() => {
              setCurrent(ADDRS.find((a) => a.id === picked) ?? ADDRS[0]);
              setOpen(false);
            }}
            className="w-full rounded-lg bg-neutral-900 py-2.5 text-xs font-semibold text-white"
          >
            确认地址
          </button>
        </div>
      </div>
    </div>
  );
}
