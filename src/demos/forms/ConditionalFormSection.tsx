import { useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';

/**
 * 条件展开表单
 * 选“需要发票”后，发票信息区以高度动画展开，未选时收起
 */
export default function ConditionalFormSection() {
  const [needInvoice, setNeedInvoice] = useState(false);
  const [title, setTitle] = useState('');
  const [taxId, setTaxId] = useState('');

  return (
    <div className="flex h-full flex-col items-center justify-center gap-3 px-4">
      <div className="w-full max-w-xs rounded-xl border border-neutral-200 bg-white p-4 shadow-sm">
        <p className="mb-2 text-sm font-medium text-neutral-900">是否需要开具发票？</p>
        <div className="flex gap-2">
          {[
            { label: '不需要', value: false },
            { label: '需要发票', value: true },
          ].map((opt) => (
            <button
              key={opt.label}
              type="button"
              onClick={() => setNeedInvoice(opt.value)}
              className={
                'rounded-full border px-4 py-1.5 text-xs font-medium transition-all duration-150 active:scale-95 ' +
                (needInvoice === opt.value
                  ? 'border-sky-500 bg-sky-50 text-sky-700'
                  : 'border-neutral-300 bg-white text-neutral-600 hover:border-neutral-400')
              }
            >
              {opt.label}
            </button>
          ))}
        </div>
        <AnimatePresence initial={false}>
          {needInvoice && (
            <motion.div
              key="invoice-fields"
              initial={{ height: 0, opacity: 0 }}
              animate={{ height: 'auto', opacity: 1 }}
              exit={{ height: 0, opacity: 0 }}
              transition={{ duration: 0.25, ease: 'easeOut' }}
              className="overflow-hidden"
            >
              <div className="mt-3 space-y-2 border-t border-neutral-100 pt-3">
                <input
                  value={title}
                  onChange={(e) => setTitle(e.target.value)}
                  placeholder="发票抬头"
                  className="w-full rounded-lg border border-neutral-300 px-3 py-2 text-sm outline-none focus:border-sky-500"
                />
                <input
                  value={taxId}
                  onChange={(e) => setTaxId(e.target.value)}
                  placeholder="纳税人识别号"
                  className="w-full rounded-lg border border-neutral-300 px-3 py-2 text-sm outline-none focus:border-sky-500"
                />
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
      <p className="text-xs text-neutral-500">
        {needInvoice ? '发票字段已展开 · 高度动画 250ms ease-out' : '选“需要发票”，下方字段区会展开'}
      </p>
    </div>
  );
}
