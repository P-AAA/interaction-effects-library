import { useState } from 'react';
import { AnimatePresence, motion, useDragControls } from 'framer-motion';

/**
 * 可拖拽弹窗
 * 点击打开，弹窗从 scale(0.92) 淡入；按住标题栏可自由拖动，
 * 拖动时阴影加深、缩放 1.02；双击标题栏回正到中心
 */
export default function ModalDraggable() {
  const [open, setOpen] = useState(false);
  const [dragging, setDragging] = useState(false);
  const [resetKey, setResetKey] = useState(0);
  const controls = useDragControls();

  return (
    <div className="relative h-full w-full overflow-hidden">
      <div className="flex h-full flex-col items-center justify-center gap-3">
        <button
          type="button"
          onClick={() => setOpen(true)}
          className="rounded-xl bg-neutral-900 px-4 py-2 text-sm font-medium text-white outline-none focus-visible:ring-2 focus-visible:ring-sky-500"
        >
          打开可拖拽弹窗
        </button>
        <p className="text-xs text-neutral-500">按住标题栏拖动 · 双击标题栏回正</p>
      </div>

      <AnimatePresence>
        {open && (
          <>
            <motion.div
              className="absolute inset-0 bg-black/35"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.2 }}
              onClick={() => setOpen(false)}
            />
            <motion.div
              key={resetKey}
              className="absolute left-1/2 top-1/2 w-60 overflow-hidden rounded-2xl bg-white shadow-2xl"
              style={{ marginLeft: -120, marginTop: -80 }}
              initial={{ opacity: 0, scale: 0.92 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.94 }}
              transition={{ type: 'spring', stiffness: 340, damping: 26 }}
              drag
              dragListener={false}
              dragControls={controls}
              dragConstraints={{ left: -90, right: 90, top: -70, bottom: 70 }}
              dragElastic={0.15}
              whileDrag={{ scale: 1.02 }}
              onDragStart={() => setDragging(true)}
              onDragEnd={() => setDragging(false)}
            >
              <div
                className={
                  'flex cursor-grab touch-none select-none items-center justify-between px-4 py-3 ' +
                  (dragging ? 'bg-sky-50 active:cursor-grabbing' : 'bg-neutral-50')
                }
                onPointerDown={(e) => controls.start(e)}
                onDoubleClick={() => setResetKey((k) => k + 1)}
              >
                <p className="text-sm font-semibold">可拖拽弹窗</p>
                <button
                  type="button"
                  aria-label="关闭"
                  onPointerDown={(e) => e.stopPropagation()}
                  onClick={() => setOpen(false)}
                  className="rounded-md px-1.5 text-neutral-400 hover:bg-neutral-200/60 hover:text-neutral-700"
                >
                  ✕
                </button>
              </div>
              <div className="p-4">
                <p className="text-xs leading-relaxed text-neutral-500">
                  按住上方标题栏拖动我，松手后停在原地；拖动时阴影加深并放大到 1.02。
                </p>
                <div className="mt-3 space-y-2">
                  <div className="h-2 rounded bg-neutral-100" />
                  <div className="h-2 w-4/5 rounded bg-neutral-100" />
                </div>
              </div>
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </div>
  );
}
