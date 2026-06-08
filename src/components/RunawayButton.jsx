import { useState, useRef, useCallback } from 'react'

export default function RunawayButton() {
  const [position, setPosition] = useState(null)
  const [dodgeCount, setDodgeCount] = useState(0)
  const btnRef = useRef(null)

  const dodge = useCallback(() => {
    const btn = btnRef.current
    if (!btn) return

    const btnRect = btn.getBoundingClientRect()
    const padding = 20
    const maxX = window.innerWidth - btnRect.width - padding
    const maxY = window.innerHeight - btnRect.height - padding

    let newX, newY
    let attempts = 0
    do {
      newX = padding + Math.random() * (maxX - padding)
      newY = padding + Math.random() * (maxY - padding)
      attempts++
    } while (
      attempts < 20 &&
      Math.abs(newX - btnRect.left) < 150 &&
      Math.abs(newY - btnRect.top) < 150
    )

    setPosition({ left: newX, top: newY })
    setDodgeCount(c => c + 1)
  }, [])

  const teases = [
    'No',
    'Are you sure?',
    'Really?',
    "Think again!",
    'Nope!',
    "Can't click me!",
    '😏',
    'Try again!',
    'Not happening!',
    "You can't!",
  ]

  const label = teases[Math.min(dodgeCount, teases.length - 1)]

  return (
    <button
      ref={btnRef}
      onMouseEnter={dodge}
      onTouchStart={(e) => {
        e.preventDefault()
        dodge()
      }}
      className="px-8 py-3 rounded-full text-lg font-semibold
                 bg-white/20 backdrop-blur-sm border-2 border-white/30
                 text-white hover:bg-white/30
                 transition-all duration-300 ease-out cursor-pointer select-none"
      style={
        position
          ? {
              position: 'fixed',
              left: position.left,
              top: position.top,
              zIndex: 50,
            }
          : {}
      }
    >
      {label}
    </button>
  )
}
