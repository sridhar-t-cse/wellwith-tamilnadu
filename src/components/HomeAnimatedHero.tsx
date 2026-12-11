'use client'

import Image from 'next/image'
import { useEffect, useRef, useState } from 'react'

export function HomeAnimatedHero({
  backgroundSrc,
  alt = 'Sea buckthorn branches with vibrant orange berries and silvery-green leaves',
}: {
  backgroundSrc: string
  alt?: string
}) {
  const containerRef = useRef<HTMLDivElement>(null)
  const [reducedMotion, setReducedMotion] = useState(false)

  useEffect(() => {
    const mediaQuery = window.matchMedia('(prefers-reduced-motion: reduce)')
    const sync = () => setReducedMotion(mediaQuery.matches)
    sync()
    mediaQuery.addEventListener('change', sync)
    return () => mediaQuery.removeEventListener('change', sync)
  }, [])

  useEffect(() => {
    const container = containerRef.current
    const layer = container?.querySelector<HTMLElement>('.home-branch-sway')
    if (!container || !layer || reducedMotion) return

    let frame = 0
    const onScroll = () => {
      window.cancelAnimationFrame(frame)
      frame = window.requestAnimationFrame(() => {
        const bounds = container.getBoundingClientRect()
        if (bounds.bottom < 0 || bounds.top > window.innerHeight) return
        const progress = (window.innerHeight - bounds.top) / (window.innerHeight + bounds.height)
        const offset = (progress - 0.5) * 28
        layer.style.setProperty('--home-parallax-y', `${offset.toFixed(1)}px`)
      })
    }

    window.addEventListener('scroll', onScroll, { passive: true })
    window.addEventListener('resize', onScroll)
    onScroll()

    return () => {
      window.cancelAnimationFrame(frame)
      window.removeEventListener('scroll', onScroll)
      window.removeEventListener('resize', onScroll)
    }
  }, [reducedMotion])

  return (
    <div ref={containerRef} className="pointer-events-none absolute inset-0 overflow-hidden">
      {/* Main sea buckthorn branch background with gentle sway + parallax */}
      <Image
        src={backgroundSrc}
        alt={alt}
        fill
        priority
        sizes="100vw"
        className={`object-cover object-[72%_center] md:object-center ${
          reducedMotion ? '' : 'home-branch-sway'
        }`}
      />

      {/* Lightweight animated botanical depth overlay (berries, leaves, golden particles) */}
      <svg
        aria-hidden="true"
        viewBox="0 0 1440 760"
        className="absolute inset-0 h-full w-full"
        preserveAspectRatio="xMidYMid slice"
      >
        <defs>
          <radialGradient id="sbBerryA" cx="35%" cy="30%" r="70%">
            <stop offset="0%" stopColor="#ffd791" />
            <stop offset="45%" stopColor="#f39a45" />
            <stop offset="100%" stopColor="#b84a14" />
          </radialGradient>
          <linearGradient id="sbLeafFloat" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stopColor="#9ab46a" stopOpacity="0.85" />
            <stop offset="100%" stopColor="#4f6c38" stopOpacity="0.85" />
          </linearGradient>
        </defs>

        {/* Subtle drifting leaves */}
        <g className={reducedMotion ? '' : 'home-leaf-drift'} opacity="0.62">
          <path d="M845 148C864 114 898 96 934 98C914 134 880 152 845 148Z" fill="url(#sbLeafFloat)" />
          <path d="M1260 548C1282 518 1318 504 1352 510C1330 542 1294 556 1260 548Z" fill="url(#sbLeafFloat)" />
          <path d="M720 622C702 590 706 554 732 532C748 564 744 598 720 622Z" fill="url(#sbLeafFloat)" />
        </g>

        {/* Floating sea buckthorn berries */}
        <g className={reducedMotion ? '' : 'home-berry-float-slow'} opacity="0.82">
          <circle cx="955" cy="182" r="10" fill="url(#sbBerryA)" />
          <circle cx="980" cy="196" r="7.5" fill="url(#sbBerryA)" />
          <circle cx="1310" cy="240" r="9" fill="url(#sbBerryA)" />
        </g>

        <g className={reducedMotion ? '' : 'home-berry-float-alt'} opacity="0.72">
          <circle cx="812" cy="542" r="8.5" fill="url(#sbBerryA)" />
          <circle cx="1180" cy="610" r="11" fill="url(#sbBerryA)" />
          <circle cx="1202" cy="592" r="7" fill="url(#sbBerryA)" />
        </g>

        {/* Gentle warm botanical light particles */}
        <g className={reducedMotion ? '' : 'home-particle'}>
          <circle cx="890" cy="260" r="2.6" fill="#ffe4b5" />
          <circle cx="1060" cy="165" r="2" fill="#ffd187" />
          <circle cx="1195" cy="310" r="2.8" fill="#ffe4b5" />
          <circle cx="940" cy="480" r="2.2" fill="#f7b35c" />
          <circle cx="1290" cy="430" r="2.4" fill="#ffe4b5" />
          <circle cx="765" cy="370" r="1.8" fill="#ffd187" />
        </g>
      </svg>
    </div>
  )
}
