import { Outlet } from 'react-router-dom'
import { Footer } from '../components/Footer'
import { InteractiveCursor } from '../components/InteractiveCursor'
import { Navbar } from '../components/Navbar'

export function SiteLayout() {
  return (
    <div className="bg-slate-50 text-slate-900">
      <InteractiveCursor />
      <Navbar />
      <main className="mx-auto min-h-[calc(100vh-11rem)] max-w-7xl px-4 py-10 sm:px-6 lg:px-8">
        <Outlet />
      </main>
      <Footer />
    </div>
  )
}
