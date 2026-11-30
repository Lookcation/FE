import { AppRoutes } from './app/router/routes'
import './App.css'

function App() {
  return (
    <div className="app-shell">
      <AppRoutes pathname={window.location.pathname} />
    </div>
  )
}

export default App
