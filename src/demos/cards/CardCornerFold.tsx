/**
 * 卡片角折
 * 悬停时卡片右上角在 0.25s 内折起一个 40px 的三角形折角，
 * 露出下方浅灰色内页，模拟纸张翻角；移出后折角收回
 */
export default function CardCornerFold() {
  return (
    <div className="flex h-full items-center justify-center">
      <div className="group relative w-64 cursor-pointer overflow-hidden rounded-2xl border border-neutral-200 bg-white p-5 shadow-[0_8px_20px_rgba(0,0,0,0.08)]">
        <div className="absolute right-0 top-0 h-0 w-0 bg-neutral-100 transition-all duration-300 ease-out [clip-path:polygon(100%_0,0_0,100%_100%)] group-hover:h-10 group-hover:w-10" />
        <div className="absolute right-0 top-0 h-0 w-0 border-b-[40px] border-l-[40px] border-b-neutral-300 border-l-transparent opacity-0 transition-opacity duration-300 group-hover:opacity-100" />
        <p className="text-2xl text-neutral-700">✎</p>
        <p className="mt-2 font-semibold">卡片角折</p>
        <p className="mt-1 text-xs leading-5 text-neutral-500">悬停时右上角折起一个 40px 的三角形折角，露出浅灰内页；移出后 0.25s 收回。</p>
      </div>
    </div>
  );
}
