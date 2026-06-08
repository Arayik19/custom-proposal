import { useNavigate } from 'react-router-dom'
import FloatingHearts from '../components/FloatingHearts'
import RunawayButton from '../components/RunawayButton'

export default function LandingPage() {
  const navigate = useNavigate()

  return (
    <div className="min-h-screen bg-gradient-to-br from-indigo-950 via-amber-900 to-amber-600 flex flex-col items-center justify-center relative overflow-hidden">
      <FloatingHearts />

      <div className="relative z-10 flex flex-col items-center gap-8 px-6 animate-fade-in-up">
        <span className="text-6xl sm:text-7xl mb-2">💐</span>

        <h1 className="font-script text-4xl sm:text-6xl md:text-7xl text-white text-center leading-tight drop-shadow-lg">
          Dinner together?
        </h1>

        <div className="flex items-center gap-6 mt-4">
          <button
            onClick={() => navigate('/pick')}
            className="px-10 py-4 rounded-full text-xl font-bold
                       bg-amber-400 text-indigo-950 shadow-lg
                       hover:scale-105 active:scale-95
                       transition-transform duration-200 cursor-pointer
                       animate-pulse-glow"
          >
            Yes! 😋
          </button>

          <RunawayButton />
        </div>
      </div>
    </div>
  )
}
