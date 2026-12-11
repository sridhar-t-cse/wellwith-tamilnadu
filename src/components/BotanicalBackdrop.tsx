'use client'

import Image from 'next/image'
import { useEffect, useRef, useState } from 'react'

type BotanicalBackdropProps = {
  className: string
  src?: string
  secondarySrc?: string
  alt?: string
  priority?: boolean
  sizes?: string
  objectPosition?: string
  showFloatingAccent?: boolean
}

export function BotanicalBackdrop({
  className,
  src = '/images/sea-buckthorn-hero.jpg',
  secondarySrc,
  alt = 'Sea buckthorn branches with ripe orange berries and silvery-green leaves',
  priority = false,
  sizes = '100vw',
  objectPosition = 'object-right md:object-center',
  showFloatingAccent = false,
}: BotanicalBackdropProps) {
  const containerRef = useRef<HTMLDivElement>(null)
  const [showSecondary, setShowSecondary] = useState(false)
  const [reducedMotion, setReducedMotion] = useState(false)

  useEffect(() => {
    const mediaQuery = window.matchMedia('(prefers-reduced-motion: reduce)')
    const syncMotionPreference = () => setReducedMotion(mediaQuery.matches)
    syncMotionPreference()
    mediaQuery.addEventListener('change', syncMotionPreference)
    return () => mediaQuery.removeEventListener('change', syncMotionPreference)
  }, [])

  useEffect(() => {
    const container = containerRef.current
    const layers = container?.querySelectorAll<HTMLElement>('.botanical-parallax-layer')
    if (!container || !layers?.length || reducedMotion) {
      return
    }

    let frame = 0
    const updatePosition = () => {
      window.cancelAnimationFrame(frame)
      frame = window.requestAnimationFrame(() => {
        const bounds = container.getBoundingClientRect()
        if (bounds.bottom < 0 || bounds.top > window.innerHeight) return
        const progress = (window.innerHeight - bounds.top) / (window.innerHeight + bounds.height)
        const offset = (progress - 0.5) * 32
        layers.forEach((layer) => {
          layer.style.setProperty('--botanical-parallax-y', `${offset.toFixed(1)}px`)
        })
      })
    }

    window.addEventListener('scroll', updatePosition, { passive: true })
    window.addEventListener('resize', updatePosition)
    updatePosition()

    return () => {
      window.cancelAnimationFrame(frame)
      window.removeEventListener('scroll', updatePosition)
      window.removeEventListener('resize', updatePosition)
    }
  }, [reducedMotion])

  useEffect(() => {
    if (!secondarySrc || reducedMotion) {
      setShowSecondary(false)
      return
    }

    const interval = window.setInterval(() => {
      if (document.visibilityState === 'visible') {
        setShowSecondary((prev) => !prev)
      }
    }, 9000)

    return () => window.clearInterval(interval)
  }, [secondarySrc, reducedMotion])

  return (
    <div ref={containerRef} className={`overflow-hidden ${className}`}>
      <Image
        src={src}
        alt={alt}
        fill
        priority={priority}
        sizes={sizes}
        className={`botanical-parallax-layer ${reducedMotion ? '' : 'botanical-drift'} object-cover ${objectPosition} transition-opacity duration-[1800ms] ease-in-out ${
          showSecondary ? 'opacity-0' : 'opacity-100'
        }`}
      />
      {secondarySrc && !reducedMotion && (
        <Image
          src={secondarySrc}
          alt={alt}
          fill
          sizes={sizes}
          className={`botanical-parallax-layer botanical-drift object-cover ${objectPosition} transition-opacity duration-[1800ms] ease-in-out ${
            showSecondary ? 'opacity-100' : 'opacity-0'
          }`}
        />
      )}
      {showFloatingAccent && (
        <div
          aria-hidden="true"
          className={`pointer-events-none absolute -right-12 top-8 h-72 w-72 rounded-full bg-[radial-gradient(circle,rgba(243,154,69,0.22)_0%,rgba(232,119,34,0.06)_48%,transparent_72%)] blur-2xl ${
            reducedMotion ? 'opacity-20' : 'botanical-float-glow'
          }`}
        />
      )}
    </div>
  )
}
