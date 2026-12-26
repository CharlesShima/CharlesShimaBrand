import { lazy, Suspense, useEffect } from 'react'
import { Navigate, Route, Routes, useLocation } from 'react-router-dom'
import Header from './components/Header'
import Footer from './components/Footer'
import WhatsAppButton from './components/WhatsAppButton'
import { About, BlogIndex, Coaching, NotFound, Perspectives, Privacy, Speaking, Ventures } from './pages/Pages'
import Home2026 from './pages/Home2026'
import Post from './pages/Post'
import WorkWithMe from './pages/WorkWithMe'
const AdminApp = lazy(() => import('./admin/AdminApp'))
function ScrollToTop() {
  const { pathname, hash } = useLocation()
  useEffect(() => {
    if (hash) { const el = document.querySelector(hash); if (el) { el.scrollIntoView(); return } }
    window.scrollTo(0, 0)
  }, [pathname, hash])
  return null
}
export default function App() {
  const { pathname } = useLocation()
  const isAdmin = pathname.startsWith('/admin')
  return (<>
    <ScrollToTop />
    {!isAdmin && <a href="#main" className="skip-link">Skip to content</a>}
    {!isAdmin && <Header />}
    <main id="main" className={isAdmin ? '' : 'site-main'}>
      <Suspense fallback={<div className="a-center">Loading…</div>}>
        <Routes>
          <Route path="/" element={<Home2026 />} />
          <Route path="/about" element={<About />} />
          <Route path="/contribute" element={<Navigate to="/coaching" replace />} /><Route path="/coaching" element={<Coaching />} /><Route path="/privacy" element={<Privacy />} /><Route path="/blog" element={<BlogIndex />} />
          <Route path="/writing" element={<BlogIndex />} />
          <Route path="/speaking" element={<Speaking />} />
          <Route path="/ventures" element={<Ventures />} />
          <Route path="/perspectives" element={<Perspectives />} />
          <Route path="/blog/:slug" element={<Post />} />
          <Route path="/work-with-me" element={<WorkWithMe />} />
          <Route path="/admin/*" element={<AdminApp />} />
          <Route path="*" element={<NotFound />} />
        </Routes>
      </Suspense>
    </main>
    {!isAdmin && <Footer />}
    <WhatsAppButton />
  </>)
}
