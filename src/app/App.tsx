import { HashRouter } from 'react-router-dom'
import '../i18n'
import { AppRoutes } from './routes'

export function App() {
  return (
    <HashRouter>
      <AppRoutes />
    </HashRouter>
  )
}
