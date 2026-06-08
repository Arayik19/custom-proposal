import { useMemo, useState, useEffect } from 'react'
import { useSearchParams } from 'react-router-dom'

function generateConfetti() {
  const colors = ['#ec4899', '#f43f5e', '#fb923c', '#facc15', '#a855f7', '#3b82f6', '#10b981']
  return Array.from({ length: 60 }, (_, i) => ({
    id: i,
    left: `${Math.random() * 100}vw`,
    color: colors[Math.floor(Math.random() * colors.length)],
    size: 6 + Math.random() * 8,
    duration: 2.5 + Math.random() * 3,
    delay: Math.random() * 2,
    shape: Math.random() > 0.5 ? 'circle' : 'square',
  }))
}

const initialConfetti = generateConfetti()

function Confetti() {
  const [pieces] = useState(initialConfetti)

  return (
    <div className="fixed inset-0 pointer-events-none z-0 overflow-hidden">
      {pieces.map(p => (
        <span
          key={p.id}
          className="fixed animate-confetti"
          style={{
            left: p.left,
            top: '-2vh',
            width: p.size,
            height: p.size,
            backgroundColor: p.color,
            borderRadius: p.shape === 'circle' ? '50%' : '2px',
            animationDuration: `${p.duration}s`,
            animationDelay: `${p.delay}s`,
          }}
        />
      ))}
    </div>
  )
}

function formatDate(dateStr) {
  if (!dateStr) return null
  const d = new Date(dateStr + 'T00:00:00')
  return d.toLocaleDateString('en-US', {
    weekday: 'long',
    year: 'numeric',
    month: 'long',
    day: 'numeric',
  })
}

function formatTime(timeStr) {
  if (!timeStr) return null
  const [h, m] = timeStr.split(':')
  const d = new Date()
  d.setHours(+h, +m)
  return d.toLocaleTimeString('en-US', {
    hour: 'numeric',
    minute: '2-digit',
    hour12: true,
  })
}

export default function ConfirmedPage() {
  const [searchParams] = useSearchParams()
  const [copied, setCopied] = useState(false)

  const data = useMemo(() => {
    try {
      const raw = searchParams.get('data')
      if (!raw) return null
      return JSON.parse(atob(raw))
    } catch {
      return null
    }
  }, [searchParams])

  useEffect(() => {
    if (copied) {
      const t = setTimeout(() => setCopied(false), 2000)
      return () => clearTimeout(t)
    }
  }, [copied])

  if (!data) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-indigo-950 via-slate-900 to-amber-900 flex items-center justify-center">
        <p className="text-white text-xl">Invalid link 😢</p>
      </div>
    )
  }

  const shareUrl = window.location.href

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(shareUrl)
      setCopied(true)
    } catch {
      const textarea = document.createElement('textarea')
      textarea.value = shareUrl
      document.body.appendChild(textarea)
      textarea.select()
      document.execCommand('copy')
      document.body.removeChild(textarea)
      setCopied(true)
    }
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-amber-600 via-amber-900 to-indigo-900 flex items-center justify-center relative overflow-hidden">
      <Confetti />

      <div className="relative z-10 bg-white/95 backdrop-blur-md rounded-3xl shadow-2xl p-8 sm:p-10 mx-4 max-w-lg w-full animate-fade-in-up text-center">
        <span className="text-6xl block mb-4">🎉</span>

        <h1 className="font-script text-4xl sm:text-5xl text-amber-600 mb-2">
          It's a Date!
        </h1>

        <p className="text-gray-500 mb-8">Here are the details</p>

        <div className="bg-amber-50 rounded-2xl p-6 mb-6">
          {data.customText ? (
            <div>
              <span className="text-sm font-medium text-amber-500 uppercase tracking-wide">The Plan</span>
              <p className="text-gray-800 text-lg mt-2">{data.customText}</p>
            </div>
          ) : (
            <div className="space-y-3">
              <div>
                <span className="text-sm font-medium text-amber-500 uppercase tracking-wide">Date</span>
                <p className="text-gray-800 text-lg">{formatDate(data.date)}</p>
              </div>
              <div>
                <span className="text-sm font-medium text-amber-500 uppercase tracking-wide">Time</span>
                <p className="text-gray-800 text-lg">{formatTime(data.time)}</p>
              </div>
            </div>
          )}
        </div>

        <p className="text-gray-500 text-sm mb-3">
          Copy this link and send it to him 💌
        </p>

        <div className="flex items-stretch gap-2">
          <input
            readOnly
            value={shareUrl}
            className="flex-1 px-3 py-2 rounded-xl border border-gray-200 bg-gray-50 text-gray-600 text-sm truncate outline-none"
            onClick={e => e.target.select()}
          />
          <button
            onClick={handleCopy}
            className="px-5 py-2 rounded-xl font-semibold text-sm cursor-pointer
                       bg-gradient-to-r from-amber-500 to-orange-500 text-white
                       hover:from-amber-600 hover:to-orange-600
                       active:scale-95 transition-all duration-200 whitespace-nowrap"
          >
            {copied ? 'Copied! ✓' : 'Copy Link'}
          </button>
        </div>
      </div>
    </div>
  )
}
