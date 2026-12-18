'use client'

import { useEffect, useState, type CSSProperties } from 'react'

function holidaySeason() {
  const today = new Date()
  return today.getMonth() === 11 || (today.getMonth() === 0 && today.getDate() <= 5)
}

export function Snowfall() {
  const [active, setActive] = useState(false)

  useEffect(() => {
    const update = () => setActive(holidaySeason())
    update()
    const timer = window.setInterval(update, 3600000)
    return () => window.clearInterval(timer)
  }, [])

  if (!active) return null
  return (
    <div className="snowfall" aria-hidden="true">
      {Array.from({ length: 64 }, (_, i) => (
        <i key={i} style={{
          left: ((i * 61.8034) % 100) + '%',
          width: (1.5 + (i * 7 % 11) / 4) + 'px',
          opacity: 0.22 + (i * 17 % 47) / 100,
          animationDuration: (10 + i * 13 % 15) + 's',
          animationDelay: -(i * 3.73 % 24) + 's',
          '--drift': (i % 2 ? 1 : -1) * (12 + i * 7 % 34) + 'px'
        } as CSSProperties} />
      ))}
    </div>
  )
}
