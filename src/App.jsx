import { Routes, Route } from 'react-router-dom'
import LandingPage from './pages/LandingPage'
import PickDatePage from './pages/PickDatePage'
import ConfirmedPage from './pages/ConfirmedPage'

export default function App() {
  return (
    <Routes>
      <Route path="/" element={<LandingPage />} />
      <Route path="/pick" element={<PickDatePage />} />
      <Route path="/confirmed" element={<ConfirmedPage />} />
    </Routes>
  )
}
