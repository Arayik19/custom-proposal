import { useEffect, useState } from 'react'

const HEART_EMOJIS = ['🍲', '🥩', '🥗', '☕', '🍗', '🍝', '🍔', '🍽️','🍱','🌭','🥪','🍕']

function Heart({ emoji, style }) {
  return (
    <span
      className="fixed pointer-events-none select-none animate-float-heart"
      style={style}
    >
      {emoji}
    </span>
  )
}

export default function FloatingHearts() {
  const [hearts, setHearts] = useState([])

  useEffect(() => {
    const interval = setInterval(() => {
      const id = Date.now() + Math.random()
      setHearts(prev => [
        ...prev.slice(-15),
        {
          id,
          emoji: HEART_EMOJIS[Math.floor(Math.random() * HEART_EMOJIS.length)],
          style: {
            left: `${Math.random() * 100}vw`,
            bottom: '-5vh',
            fontSize: `${1.2 + Math.random() * 1.8}rem`,
            animationDuration: `${6 + Math.random() * 8}s`,
            animationDelay: `${Math.random() * 0.5}s`,
          },
        },
      ])
    }, 800)

    return () => clearInterval(interval)
  }, [])

  return (
    <div className="fixed inset-0 pointer-events-none overflow-hidden z-0">
      {hearts.map(h => (
        <Heart key={h.id} emoji={h.emoji} style={h.style} />
      ))}
    </div>
  )
}
