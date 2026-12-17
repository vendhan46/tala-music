import { useEffect, useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { Menu, X } from 'lucide-react'
import Logo from './ui/Logo.jsx'
import useDialog from '../lib/useDialog.js'
import './Navbar.css'

export const navLinks = [
  { href: '#instruments', label: 'Instruments' },
  { href: '#finder', label: 'Find yours' },
  { href: '#timetable', label: 'Timetable' },
  { href: '#teachers', label: 'Teachers' },
  { href: '#fees', label: 'Fees' },
  { href: '#visit', label: 'Visit' },
]

export default function Navbar({ onBook }) {
  const [scrolled, setScrolled] = useState(false)
  const [open, setOpen] = useState(false)
  const [active, setActive] = useState('')
  const close = () => setOpen(false)
  const { panelRef, initialFocusRef } = useDialog(open, close)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  /* Highlight the link for whichever section is in the middle of the screen. */
  useEffect(() => {
    const ids = navLinks.map((l) => l.href.slice(1))
    const observer = new IntersectionObserver(
      (entries) => entries.forEach((e) => e.isIntersecting && setActive(`#${e.target.id}`)),
      { rootMargin: '-45% 0px -50% 0px' },
    )
    ids.forEach((id) => {
      const el = document.getElementById(id)
      if (el) observer.observe(el)
    })
    return () => observer.disconnect()
  }, [])

  return (
    <header className={`nav ${scrolled ? 'is-scrolled' : ''}`}>
      <div className="container nav__inner">
        <Logo />
        <nav aria-label="Main" className="nav__links">
          {navLinks.map((l) => (
            <a key={l.href} href={l.href} className={active === l.href ? 'is-active' : ''} aria-current={active === l.href ? 'true' : undefined}>
              {l.label}
            </a>
          ))}
        </nav>
        <div className="nav__actions">
          <button type="button" className="btn btn--sm nav__cta" onClick={() => onBook()}>
            Free trial lesson
          </button>
          <button type="button" className="icon-btn nav__burger" aria-label="Open menu" aria-expanded={open} onClick={() => setOpen(true)}>
            <Menu />
          </button>
        </div>
      </div>

      <AnimatePresence>
        {open && (
          <motion.div
            className="nav-sheet on-cobalt"
            ref={panelRef}
            role="dialog"
            aria-modal="true"
            aria-label="Menu"
            initial={{ clipPath: 'circle(0% at 92% 4%)' }}
            animate={{ clipPath: 'circle(150% at 92% 4%)' }}
            exit={{ clipPath: 'circle(0% at 92% 4%)' }}
            transition={{ duration: 0.5, ease: [0.65, 0, 0.35, 1] }}
          >
            <div className="nav-sheet__top container">
              <Logo tone="light" onClick={close} />
              <button type="button" className="icon-btn" aria-label="Close menu" onClick={close} ref={initialFocusRef}>
                <X />
              </button>
            </div>
            <nav aria-label="Mobile" className="nav-sheet__links container">
              {navLinks.map((l, i) => (
                <a key={l.href} href={l.href} onClick={close}>
                  <span className="label">{String(i + 1).padStart(2, '0')}</span>
                  {l.label}
                </a>
              ))}
            </nav>
            <div className="container nav-sheet__foot">
              <button type="button" className="btn btn--lemon btn--block" onClick={() => { close(); onBook() }}>
                Book a free trial lesson
              </button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  )
}
