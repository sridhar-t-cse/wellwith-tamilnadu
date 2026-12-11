import type { ReactNode } from 'react'
import Image from 'next/image'
import Link from 'next/link'

export function PageHero({
  eyebrow,
  title,
  description,
  cta,
  actions,
  imageSrc,
  imageAlt = 'Wellwith Tamil Nadu botanical backdrop',
}: {
  eyebrow: string
  title: string
  description: string
  cta?: { label: string; href: string }
  actions?: ReactNode
  imageSrc: string
  imageAlt?: string
}) {
  return (
    <section className="relative isolate overflow-hidden bg-[#1b2919] px-5 py-20 text-white lg:px-10 lg:py-24">
      <Image
        src={imageSrc}
        alt={imageAlt}
        fill
        priority
        sizes="100vw"
        className="object-cover object-right opacity-70 md:object-center"
      />
      <div className="absolute inset-0 bg-gradient-to-r from-[#152216]/95 via-[#1b2919]/88 to-[#1b2919]/52" />
      <div className="relative mx-auto max-w-[1440px]">
        <p className="mb-4 text-xs font-semibold uppercase tracking-[.28em] text-[#efaa5c]">
          {eyebrow}
        </p>
        <h1 className="max-w-4xl text-balance font-heading text-4xl font-semibold leading-[1.06] tracking-[-.05em] sm:text-5xl md:text-6xl">
          {title}
        </h1>
        <p className="mt-5 max-w-2xl text-base leading-7 text-[#d5dfd0] sm:text-lg sm:leading-8">
          {description}
        </p>
        {cta && (
          <Link
            href={cta.href}
            className="mt-8 inline-flex rounded-full bg-[#e87722] px-6 py-3.5 text-sm font-semibold text-white transition hover:-translate-y-0.5 hover:bg-[#f18731] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
          >
            {cta.label} <span className="ml-2" aria-hidden="true">→</span>
          </Link>
        )}
        {actions && <div className="mt-8 flex flex-wrap items-center gap-3">{actions}</div>}
      </div>
    </section>
  )
}
