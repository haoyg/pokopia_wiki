'use client'

import { useEffect, useRef, useState } from 'react'
import imageVariants from '@/generated/imageVariants.json'

const HERO_IMAGES = [
  '/images/guides/pokopia-official-2.png',
  '/images/guides/pokopia-official-5.png',
  '/images/guides/pokopia-official-6.png',
  '/images/guides/pokopia-official-7.png',
]

const SLIDE_DURATION = 5000
// The fade between two slides takes 1.2s, so the outgoing slide has to stay in
// the document until the transition finishes.
const FADE_DURATION = 1200
// The next slide is fetched once the first paint is done, so the first load
// carries one hero image instead of four.
const PREWARM_DELAY = 3000

function heroSrcSet(src: string) {
  const variants = imageVariants[src as keyof typeof imageVariants]
  if (!variants) return undefined
  return variants.map((variant) => `${variant.src} ${variant.width}w`).join(', ')
}

export function HeroBackground() {
  const [active, setActive] = useState(0)
  const [outgoing, setOutgoing] = useState<number | null>(null)
  // The slides whose image has been handed to the browser. A slide that is
  // not in this list keeps its address in a data attribute, so the browser
  // never fetches it and the page never waits on four hero images at once.
  const [loaded, setLoaded] = useState<number[]>([0])
  const activeRef = useRef(0)
  const hasAdvanced = useRef(false)

  useEffect(() => {
    const interval = setInterval(() => {
      const current = activeRef.current
      const next = (current + 1) % HERO_IMAGES.length
      activeRef.current = next
      hasAdvanced.current = true
      setOutgoing(current)
      setActive(next)
    }, SLIDE_DURATION)
    return () => clearInterval(interval)
  }, [])

  useEffect(() => {
    if (outgoing === null) return
    const timer = setTimeout(() => setOutgoing(null), FADE_DURATION)
    return () => clearTimeout(timer)
  }, [outgoing])

  useEffect(() => {
    const timer = setTimeout(() => {
      setLoaded((current) => (current.includes(1) ? current : [...current, 1]))
    }, PREWARM_DELAY)
    return () => clearTimeout(timer)
  }, [])

  useEffect(() => {
    // After the slideshow has moved once, the slide after the visible one is
    // fetched straight away, so every change lands on an image that is
    // already in the cache.
    if (!hasAdvanced.current) return
    const next = (active + 1) % HERO_IMAGES.length
    setLoaded((current) => (current.includes(next) ? current : [...current, next]))
  }, [active])

  return (
    <div className="hero-bg-slides" aria-hidden="true">
      {HERO_IMAGES.map((src, i) => {
        const isLoaded = loaded.includes(i)
        const srcSet = heroSrcSet(src)
        return (
          <div key={src} className={`hero-bg-slide${i === active ? ' active' : ''}`}>
            <picture>
              {isLoaded && srcSet ? <source type="image/webp" srcSet={srcSet} sizes="100vw" /> : null}
              <img
                src={isLoaded ? src : undefined}
                data-src={isLoaded ? undefined : src}
                data-srcset={isLoaded ? undefined : srcSet}
                srcSet={isLoaded ? srcSet : undefined}
                alt=""
                loading={i === 0 ? 'eager' : 'lazy'}
                decoding="async"
                fetchPriority={i === 0 ? 'high' : 'auto'}
                sizes="100vw"
              />
            </picture>
          </div>
        )
      })}
    </div>
  )
}
