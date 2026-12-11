import Image from 'next/image'
import Link from 'next/link'
import type { MediaAsset } from '@/lib/business-config'

export function BrandMark({ logo }: { logo?: MediaAsset }) {
  return (
    <Link
      href="/"
      className="group flex items-center gap-3 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#e87722]"
      aria-label="Wellwith Tamil Nadu home"
    >
      {logo ? (
        <span className="relative size-11 shrink-0 overflow-hidden rounded-2xl border border-[#26351f]/10 bg-[#fff7e8]">
          <Image src={logo.url} alt={logo.alt} fill sizes="44px" className="object-contain p-1" />
        </span>
      ) : (
        <span className="relative grid size-11 shrink-0 place-items-center rounded-2xl bg-[#26351f] shadow-[0_8px_22px_rgba(38,53,31,.22)] transition-transform duration-300 group-hover:scale-105">
          <svg
            aria-hidden="true"
            viewBox="0 0 64 64"
            className="size-8"
            fill="none"
          >
            {/* Woody sea buckthorn branch */}
            <path
              d="M11 49C24 40 37 29 52 15"
              stroke="#9a774b"
              strokeWidth="3"
              strokeLinecap="round"
            />
            <path
              d="M28 36C35 34 42 34 49 36"
              stroke="#9a774b"
              strokeWidth="2.2"
              strokeLinecap="round"
            />
            {/* Narrow silvery-olive sea buckthorn leaves */}
            <path
              d="M21 41C14 32 14 22 22 16C26 25 26 34 21 41Z"
              fill="#7d9954"
            />
            <path d="M21 39L22 19" stroke="#d5e2b8" strokeWidth="1" strokeLinecap="round" />
            <path
              d="M36 28C36 18 42 12 51 11C49 20 43 26 36 28Z"
              fill="#92ad67"
            />
            <path d="M37 26L49 13" stroke="#e2ecc8" strokeWidth="1" strokeLinecap="round" />
            <path
              d="M41 35C48 35 53 38 56 45C48 45 42 41 41 35Z"
              fill="#6a8745"
            />
            {/* Cluster of orange sea buckthorn berries */}
            <circle cx="27" cy="34" r="5" fill="#e87722" />
            <circle cx="25.5" cy="32.5" r="1.4" fill="#ffe1ab" opacity=".8" />
            <circle cx="33.5" cy="30" r="5.5" fill="#f39a45" />
            <circle cx="31.8" cy="28.3" r="1.6" fill="#fff0cc" opacity=".85" />
            <circle cx="34" cy="37.5" r="5" fill="#d5681c" />
            <circle cx="32.5" cy="36" r="1.3" fill="#ffd89a" opacity=".75" />
            <circle cx="40.5" cy="31" r="4.6" fill="#e87722" />
            <circle cx="39.2" cy="29.7" r="1.2" fill="#ffe4b5" opacity=".8" />
            <circle cx="26.5" cy="42" r="4.3" fill="#f39a45" />
            <circle cx="25.2" cy="40.7" r="1.1" fill="#fff0cc" opacity=".8" />
          </svg>
        </span>
      )}
      <span className="leading-none">
        <span className="block font-heading text-lg font-semibold tracking-[-.03em] text-[#26351f]">
          Wellwith
        </span>
        <span className="mt-1 block text-[10px] font-semibold uppercase tracking-[.24em] text-[#6d7c60]">
          Tamil Nadu
        </span>
      </span>
    </Link>
  )
}
