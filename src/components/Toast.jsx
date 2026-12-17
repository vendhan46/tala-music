import { useEffect } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { Check } from 'lucide-react'
import './Toast.css'

export default function Toast({ toast, onDone }) {
  useEffect(() => {
    if (!toast) return
    const t = window.setTimeout(onDone, 3200)
    return () => window.clearTimeout(t)
  }, [toast, onDone])

  return (
    <div className="toast-region" role="status" aria-live="polite">
      <AnimatePresence>
        {toast && (
          <motion.div key={toast.id} className="toast" initial={{ y: 30, opacity: 0 }} animate={{ y: 0, opacity: 1 }} exit={{ y: 30, opacity: 0 }}>
            <Check aria-hidden="true" /> {toast.text}
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  )
}
