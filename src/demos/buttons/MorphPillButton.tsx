/**
 * 胶囊形态按钮
 * 悬停 0.3s 描边胶囊变实心紫，文字由紫变白
 */
export default function MorphPillButton() {
  return (
    <div className="flex h-full flex-col items-center justify-center gap-3">
      <button
        type="button"
        className="rounded-full border-2 border-violet-600 bg-transparent px-8 py-3 text-sm font-semibold text-violet-600 outline-none transition-all duration-300 ease-out hover:scale-[1.03] hover:bg-violet-600 hover:text-white hover:shadow-lg hover:shadow-violet-600/30 focus-visible:ring-2 focus-visible:ring-sky-500"
      >
        悬停变实心
      </button>
      <p className="text-xs text-neutral-500">悬停 0.3s 描边胶囊变实心紫，文字由紫变白</p>
    </div>
  );
}
