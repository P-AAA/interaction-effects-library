/**
 * 图片缩放卡片
 * 悬停时图片区在 0.45s 内由 scale 1 放大到 1.12（easeOut），
 * 同时卡片上浮 4px，图片被 overflow-hidden 裁剪不溢出
 */
export default function ImageZoomCard() {
  return (
    <div className="flex h-full items-center justify-center">
      <div className="group w-64 cursor-pointer overflow-hidden rounded-2xl border border-neutral-200 bg-white shadow-[0_8px_20px_rgba(0,0,0,0.08)] transition-transform duration-300 ease-out hover:-translate-y-1">
        <div className="relative h-36 overflow-hidden bg-gradient-to-br from-amber-400 via-rose-400 to-violet-500">
          <div className="flex h-full w-full items-center justify-center text-5xl text-white/90 transition-transform duration-500 ease-out group-hover:scale-125">
            ☀
          </div>
          <span className="absolute left-3 top-3 rounded-full bg-black/30 px-2 py-0.5 text-[11px] text-white">风景</span>
        </div>
        <div className="p-4">
          <p className="font-semibold">落日海滩</p>
          <p className="mt-1 text-xs leading-5 text-neutral-500">悬停时图片在 0.45s 内放大到 1.12，卡片上浮 4px，超出部分被裁剪。</p>
        </div>
      </div>
    </div>
  );
}
