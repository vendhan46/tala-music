import { useCallback, useState } from 'react'
import { MotionConfig } from 'framer-motion'
import Navbar from './components/Navbar.jsx'
import Hero from './components/Hero.jsx'
import Marquee from './components/Marquee.jsx'
import Instruments from './components/Instruments.jsx'
import Finder from './components/Finder.jsx'
import Timetable from './components/Timetable.jsx'
import Teachers from './components/Teachers.jsx'
import Fees from './components/Fees.jsx'
import Reviews from './components/Reviews.jsx'
import Faq from './components/Faq.jsx'
import Visit from './components/Visit.jsx'
import Footer from './components/Footer.jsx'
import BookingDrawer from './components/BookingDrawer.jsx'
import MobileBar from './components/MobileBar.jsx'
import Toast from './components/Toast.jsx'

export default function App() {
  /* Booking drawer: null when closed, otherwise prefill options (instrument, age, weekday, format). */
  const [booking, setBooking] = useState(null)
  const [toast, setToast] = useState(null)

  const openBooking = useCallback((prefill = {}) => setBooking(prefill), [])
  const closeBooking = useCallback(() => setBooking(null), [])
  const notify = useCallback((text) => setToast({ id: Date.now(), text }), [])
  const clearToast = useCallback(() => setToast(null), [])

  return (
    <MotionConfig reducedMotion="user">
      <a href="#instruments" className="skip-link">
        Skip to content
      </a>
      <Navbar onBook={openBooking} />
      <main id="top">
        <Hero onBook={openBooking} />
        <Marquee />
        <Instruments onBook={openBooking} />
        <Finder onBook={openBooking} />
        <Timetable onBook={openBooking} />
        <Teachers onBook={openBooking} />
        <Fees onBook={openBooking} />
        <Reviews />
        <Faq />
        <Visit onBook={openBooking} />
      </main>
      <Footer onBook={openBooking} />
      <MobileBar onBook={openBooking} />
      <Toast toast={toast} onDone={clearToast} />
      <BookingDrawer prefill={booking} onClose={closeBooking} onBooked={notify} />
    </MotionConfig>
  )
}
