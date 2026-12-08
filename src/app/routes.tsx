import { Navigate, Outlet, Route, Routes, useParams } from 'react-router-dom'
import { initialLocale } from '../i18n/detectLocale'
import { startGeoDetection } from '../i18n/geoSwitch'
import { isLocale } from '../i18n/paths'
import { useGeoLocaleSwitch } from '../hooks/useGeoLocaleSwitch'
import { useLocaleSync } from '../hooks/useLocaleSync'
import { LocaleFade } from '../components/motion/LocaleFade'
import { CasePage } from '../pages/CasePage'
import { HomePage } from '../pages/HomePage'
import { LayoutLabPage } from '../pages/LayoutLabPage'
import { NotFoundPage } from '../pages/NotFoundPage'

/** `/` → idioma rápido (URL, escolha salva, navegador, pt-BR) e dispara a consulta de IP. */
function RootRedirect() {
  startGeoDetection()
  return <Navigate to={`/${initialLocale()}`} replace />
}

function LocaleLayout() {
  const { locale } = useParams()
  if (!isLocale(locale)) return <NotFoundPage />
  return <KnownLocale locale={locale} />
}

function KnownLocale({ locale }: { locale: Parameters<typeof useLocaleSync>[0] }) {
  useLocaleSync(locale)
  useGeoLocaleSwitch()
  return (
    <LocaleFade locale={locale}>
      <Outlet />
    </LocaleFade>
  )
}

export function AppRoutes() {
  return (
    <Routes>
      <Route index element={<RootRedirect />} />
      <Route path=":locale" element={<LocaleLayout />}>
        <Route index element={<HomePage />} />
        <Route path="cases/:slug" element={<CasePage />} />
        <Route path="lab" element={<LayoutLabPage />} />
        <Route path="*" element={<NotFoundPage />} />
      </Route>
      <Route path="*" element={<NotFoundPage />} />
    </Routes>
  )
}
