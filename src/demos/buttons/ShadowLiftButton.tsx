import { motion } from 'framer-motion';
export default function ShadowLiftButton() {

  return (
    <div className="flex h-full flex-col items-center justify-center gap-3">
      <motion.button type="button" whileHover={{ y: -6, boxShadow: '0 18px 30px rgba(0,0,0,0.22)' }} whileTap={{ scale: 0.97, y: -2 }} transition={{ duration: 0.25, ease: 'easeOut' }} className="rounded-2xl bg-white px-8 py-3.5 text-sm font-semibold text-neutral-800 shadow-[0_4px_12px_rgba(0,0,0,0.12)]">
        悬停抬升
      </motion.button>
      <p className="text-xs text-neutral-500">悬停 0.25s 上浮 6px，阴影扩到 18px/30px</p>
    </div>
  );
}
