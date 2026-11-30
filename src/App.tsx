import { Footer } from '@/components/Footer'
import { Header } from '@/components/Header'
import { MobileCallBar } from '@/components/MobileCallBar'
import { BookingProvider } from '@/context/BookingContext'
import Home from '@/pages/Home'

export default function App() {
  return (
    <BookingProvider>
      <a
        href="#main"
        className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[100] focus:bg-amber focus:px-4 focus:py-2 focus:font-semibold focus:text-ink"
      >
        К основному содержанию
      </a>
      <Header />
      <main id="main">
        <Home />
      </main>
      <Footer />
      <MobileCallBar />
    </BookingProvider>
  )
}
