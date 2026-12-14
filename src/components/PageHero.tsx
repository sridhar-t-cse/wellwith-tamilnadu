import type { ReactNode } from 'react'
import Image from 'next/image'
import Link from 'next/link'

const defaultImageCredits: Record<string, { label: string; href: string }> = {
  '/images/bg-about-sea-buckthorn.jpg': {
    label: 'Photo by Meneerke bloem · CC BY-SA 3.0',
    href: 'https://commons.wikimedia.org/wiki/File:Hippophae_rhamnoides02.jpg',
  },
  '/images/bg-sea-buckthorn.jpg': {
    label: 'Photo by Flocci Nivis · CC BY 4.0',
    href: 'https://commons.wikimedia.org/wiki/File:20250412_Hippophae_rhamnoides_02.jpg',
  },
  '/images/bg-contact-sea-buckthorn.jpg': {
    label: 'Photo by MurielBendel · CC BY-SA 4.0',
    href: 'https://commons.wikimedia.org/wiki/File:Hippopha%C3%AB_rhamnoides_fruits1.jpg',
  },
  '/images/bg-b2b-business.jpg': {
    label: 'Photo via Unsplash',
    href: 'https://unsplash.com/license',
  },
  '/images/bg-student-collaboration.jpg': {
    label: 'Photo via Unsplash',
    href: 'https://unsplash.com/license',
  },
}

export function PageHero({
  eyebrow,
  title,
  description,
  cta,
  actions,
  imageSrc,
  imageAlt = 'Wellwith Tamil Nadu botanical backdrop',
  imageCredit,
}: {
  eyebrow: string
  title: string
  description: string
  cta?: { label: string; href: string }
  actions?: ReactNode
  imageSrc: string
  imageAlt?: string
  imageCredit?: { label: string; href: string }
}) {
  const credit = imageCredit ?? defaultImageCredits[imageSrc]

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
      {credit && (
        <a
          href={credit.href}
          target="_blank"
          rel="noopener noreferrer"
          className="absolute bottom-3 right-4 rounded-full bg-[#152216]/70 px-2.5 py-1 text-[10px] text-white/85 backdrop-blur-sm transition hover:bg-[#152216]/90"
        >
          {credit.label}
        </a>
      )}
    </section>
  )
}
