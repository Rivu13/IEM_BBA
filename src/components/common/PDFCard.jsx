import { motion } from 'framer-motion'
import { FileText, Eye } from 'lucide-react'

export default function PDFCard({ doc, onOpen }) {
  return (
    <motion.button
      onClick={() => onOpen(doc)}
      whileHover={{ y: -4 }}
      className="group flex flex-col items-start gap-3 rounded-2xl border border-ink-100 bg-white p-5 text-left shadow-sm transition-colors hover:border-brand-300 hover:shadow-lg hover:shadow-brand-900/5"
    >
      <span className="flex h-11 w-11 items-center justify-center rounded-xl bg-brand-50 text-brand-700 transition-colors group-hover:bg-brand-700 group-hover:text-white">
        <FileText size={20} />
      </span>
      <div className="flex-1">
        <p className="font-semibold text-ink-800">{doc.label}</p>
        {doc.meta && <p className="text-sm text-ink-400">{doc.meta}</p>}
      </div>
      <span className="flex items-center gap-1.5 text-sm font-medium text-accent-600">
        <Eye size={15} /> View PDF
      </span>
    </motion.button>
  )
}
