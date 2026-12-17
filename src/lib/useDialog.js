import { useEffect, useRef } from 'react'

/*
  Shared behaviour for modal surfaces (booking drawer, mobile menu):
  locks page scroll, moves focus inside, traps Tab, closes on Escape,
  and returns focus to whatever opened it.
*/
export default function useDialog(open, onClose) {
  const panelRef = useRef(null)
  const initialFocusRef = useRef(null)

  useEffect(() => {
    if (!open) return
    const previouslyFocused = document.activeElement
    document.body.classList.add('is-locked')
    const focusTimer = window.setTimeout(() => initialFocusRef.current?.focus(), 30)

    const onKey = (event) => {
      if (event.key === 'Escape') onClose()
      if (event.key !== 'Tab') return
      const focusable = panelRef.current?.querySelectorAll(
        'button:not([disabled]), a[href], input, select, textarea, [tabindex]:not([tabindex="-1"])',
      )
      if (!focusable?.length) return
      const first = focusable[0]
      const last = focusable[focusable.length - 1]
      if (event.shiftKey && document.activeElement === first) {
        event.preventDefault()
        last.focus()
      } else if (!event.shiftKey && document.activeElement === last) {
        event.preventDefault()
        first.focus()
      }
    }
    window.addEventListener('keydown', onKey)
    return () => {
      window.clearTimeout(focusTimer)
      window.removeEventListener('keydown', onKey)
      document.body.classList.remove('is-locked')
      previouslyFocused?.focus?.({ preventScroll: true })
    }
  }, [open, onClose])

  return { panelRef, initialFocusRef }
}
