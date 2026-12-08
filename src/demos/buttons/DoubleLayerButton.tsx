import { motion } from 'framer-motion';
export default function DoubleLayerButton() {

  return (
    <div className="flex h-full flex-col items-center justify-center gap-3">
      <motion.button type="button" whileTap={{ scale: 0.96 }} className="relative rounded-2xl px-8 py-3.5 text-sm font-semibold text-white">
        <motion.span className="absolute inset-0 block rounded-2xl bg-rose-400" whileHover={{ x: 7, y: 7 }} transition={{ duration: 0.25, ease: 'easeOut' }} />
        <span className="relative z-10 block rounded-2xl bg-rose-500 px-8 py-3.5">双层按钮</span>
      </motion.button>
      <p className="text-xs text-neutral-500">悬停底层色块 0.25s 向右下错位 7px 露出双层</p>
    </div>
  );
}
