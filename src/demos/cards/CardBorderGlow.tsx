/**
 * 卡片边框辉光
 * 悬停时卡片外圈出现一层 8px 模糊的彩色辉光（0.3s 淡入），
 * 边框由灰色渐变为亮蓝色，移出后辉光淡出
 */
export default function CardBorderGlow() {
  return (
    <div className="flex h-full items-center justify-center">
      <div className="group relative w-64 cursor-pointer rounded-2xl">
        <div className="absolute -inset-0.5 rounded-2xl bg-gradient-to-r from-sky-400 to-violet-500 opacity-0 blur-md transition-opacity duration-300 group-hover:opacity-80" />
        <div className="relative rounded-2xl border border-neutral-200 bg-white p-5 transition-colors duration-300 group-hover:border-sky-300">
          <p className="text-2xl text-sky-500">✧</p>
          <p className="mt-2 font-semibold">卡片边框辉光</p>
          <p className="mt-1 text-xs leading-5 text-neutral-500">悬停时外圈泛起 8px 模糊的蓝紫辉光，边框变为亮蓝色；移出后 0.3s 淡出。</p>
          <p className="mt-3 inline-block rounded-full bg-sky-50 px-3 py-1 text-xs text-sky-600">辉光 blur 8px · 淡入 0.3s</p>
        </div>
      </div>
    </div>
  );
}
