import { Routes, Route } from 'react-router-dom'
import { Header } from './components/Header'
import { Footer } from './components/Footer'
import Home from './pages/Home'
import About from './pages/About'
import Books from './pages/Books'
import Blog from './pages/Blog'
import BlogPost from './pages/BlogPost'
import Speaking from './pages/Speaking'
import Companies from './pages/Companies'
import Contact from './pages/Contact'
import Newsletter from './pages/Newsletter'
import NotFound from './pages/NotFound'
import ScrollToTop from './ScrollToTop'
import { HelmetProvider } from 'react-helmet-async'
import AnalyticsConsent from './components/AnalyticsConsent'

export default function App() {
  return (
    <HelmetProvider>
      <div className="app">
        <Header />
        <AnalyticsConsent />
        <ScrollToTop />
        <main className="container">
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/about" element={<About />} />
            <Route path="/books" element={<Books />} />
            <Route path="/blog" element={<Blog />} />
            <Route path="/blog/:slug" element={<BlogPost />} />
            <Route path="/speaking" element={<Speaking />} />
            <Route path="/companies" element={<Companies />} />
            <Route path="/contact" element={<Contact />} />
            <Route path="/newsletter" element={<Newsletter />} />
            <Route path="*" element={<NotFound />} />
          </Routes>
        </main>
        <Footer />
      </div>
    </HelmetProvider>
  )
}
