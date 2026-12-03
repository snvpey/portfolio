import { Suspense, lazy, useEffect } from 'react'
import { Link, Navigate, Outlet, Route, Routes, useParams } from 'react-router'
import Nav from './components/Nav'
import Warp from './components/Warp'
import Home from './pages/Home'
import Projects from './pages/Projects'
import Skills from './pages/Skills'
import Contact from './pages/Contact'
import Engagements from './pages/Engagements'
import NotFound from './pages/NotFound'
import Perso from './pages/Perso'
import Article from './pages/Article'
import Legal from './pages/Legal'
import Cv from './pages/Cv'
import Admin from './pages/Admin'
import AdminBar from './components/Admin'
import { useMeta } from './meta'

const Languages = lazy(() => import('./pages/Languages'))
import { isLang, preferredLang, useT } from './i18n'

const YEAR = new Date().getFullYear()

function Layout() {
  const { lang } = useParams()
  const t = useT()
  useMeta()
  useEffect(() => {
    if (isLang(lang)) document.documentElement.lang = lang
  }, [lang])
  if (!isLang(lang)) return <Navigate to={`/${preferredLang()}`} replace />
  return (
    <>
      <a href="#main" className="sr-only">
        Skip
      </a>
      <Nav />
      <Warp />
      <div id="main">
        <Outlet />
      </div>
      <footer className="footer label">
        <span>
          © {YEAR} Alexis Hummel · {t.footer} · <Link to={`/${lang}/legal`}>{t.legal.link}</Link>
        </span>
        <nav aria-label="Réseaux">
          <a href="https://github.com/snvpey" target="_blank" rel="noreferrer">GitHub</a>
          <a href="https://www.linkedin.com/in/ahummel808" target="_blank" rel="noreferrer">LinkedIn</a>
          <a href="https://substack.com/@snvpey" target="_blank" rel="noreferrer">Substack</a>
        </nav>
      </footer>
      <AdminBar />
    </>
  )
}

export default function App() {
  return (
    <Routes>
      <Route path="/" element={<Navigate to={`/${preferredLang()}`} replace />} />
      <Route path="/:lang/cv" element={<Cv />} />
      <Route path="/:lang" element={<Layout />}>
        <Route index element={<Home />} />
        <Route path="projects" element={<Projects />} />
        <Route path="skills" element={<Skills />} />
        <Route path="contact" element={<Contact />} />
        <Route path="engagements" element={<Engagements />} />
        <Route
          path="languages"
          element={
            <Suspense fallback={<main className="page" />}>
              <Languages />
            </Suspense>
          }
        />
        <Route path="perso" element={<Perso />} />
        <Route path="perso/:id" element={<Article />} />
        <Route path="legal" element={<Legal />} />
        <Route path="admin" element={<Admin />} />
        <Route path="*" element={<NotFound />} />
      </Route>
    </Routes>
  )
}
