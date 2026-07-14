import { useState } from 'react'
import { AlertTriangle, Download, ExternalLink } from 'lucide-react'
import Button from './Button'

export default function PDFViewer({ file, title }) {
  const [failed, setFailed] = useState(false)

  return (
    <div className="flex flex-col gap-4">
      <div className="relative aspect-3/4 w-full overflow-hidden rounded-xl border border-ink-100 bg-ink-50 sm:aspect-4/3">
        {!failed ? (
          <iframe
            src={file}
            title={title}
            className="h-full w-full"
            onError={() => setFailed(true)}
          />
        ) : (
          <div className="flex h-full flex-col items-center justify-center gap-3 p-6 text-center text-ink-500">
            <AlertTriangle size={32} className="text-accent-500" />
            <p>This PDF couldn't be previewed inline. Use the buttons below to view it.</p>
          </div>
        )}
      </div>
      <div className="flex flex-wrap gap-3">
        <Button href={file} target="_blank" rel="noreferrer" variant="primary" className="text-xs">
          <ExternalLink size={16} /> Open in new tab
        </Button>
        <Button href={file} download variant="outline" className="text-xs">
          <Download size={16} /> Download PDF
        </Button>
      </div>
    </div>
  )
}
