"use client";

import { useEffect, useState } from 'react'
import Banner from './Banner'
import AniversarioBanner from './AniversarioBanner'

const AUTOPLAY_MS = 8000

const slides = [AniversarioBanner, Banner]

const HomeCarousel = () => {
  const [index, setIndex] = useState(0)
  const [paused, setPaused] = useState(false)

  useEffect(() => {
    if (paused) return
    const id = setInterval(() => {
      setIndex((i) => (i + 1) % slides.length)
    }, AUTOPLAY_MS)
    return () => clearInterval(id)
  }, [paused])

  return (
    <div
      className="max-w-6xl mx-auto"
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
    >
      <div className="relative h-[420px] md:h-[440px] lg:h-[480px] overflow-hidden">
        {slides.map((Slide, i) => (
          <div
            key={i}
            className={`absolute inset-0 transition-opacity duration-300 ${
              i === index ? 'opacity-100 z-10' : 'pointer-events-none opacity-0 z-0'
            }`}
            aria-hidden={i !== index}
          >
            <Slide />
          </div>
        ))}
      </div>

      <div className="flex justify-center gap-2 pt-4 pb-6">
        {slides.map((_, i) => (
          <button
            key={i}
            type="button"
            onClick={() => setIndex(i)}
            aria-label={`Ir al slide ${i + 1}`}
            aria-current={i === index}
            className={`w-2.5 h-2.5 rounded-full transition cursor-pointer ${
              i === index ? 'bg-purpleMain' : 'bg-purpleMain/30'
            }`}
          />
        ))}
      </div>
    </div>
  )
}

export default HomeCarousel
