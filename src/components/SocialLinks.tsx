type SocialLinksProps = {
  instagramUrl?: string
  youtubeUrl?: string
  facebookUrl?: string
  email?: string
  whatsappUrl?: string
  className?: string
  label?: string
}

function normalizeHttpUrl(value?: string): string | null {
  if (!value) return null
  const trimmed = value.trim()
  if (!trimmed) return null
  try {
    const parsed = new URL(trimmed)
    return parsed.protocol === 'https:' || parsed.protocol === 'http:' ? parsed.toString() : null
  } catch {
    return null
  }
}

function normalizeWhatsappHref(value?: string): string | null {
  if (!value) return null
  const trimmed = value.trim()
  if (!trimmed) return null
  const asUrl = normalizeHttpUrl(trimmed)
  if (asUrl) return asUrl
  const digits = trimmed.replace(/[^\d]/g, '')
  if (digits.length >= 10) {
    const normalized = digits.length === 10 ? `91${digits}` : digits
    return `https://wa.me/${normalized}`
  }
  return null
}

function normalizeEmailHref(value?: string): string | null {
  if (!value) return null
  const trimmed = value.trim()
  if (!trimmed || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(trimmed)) return null
  return `mailto:${trimmed}`
}

const iconPaths = {
  instagram: (
    <>
      <rect x="3" y="3" width="18" height="18" rx="5" />
      <circle cx="12" cy="12" r="4" />
      <circle cx="18" cy="6" r="0.8" fill="currentColor" stroke="none" />
    </>
  ),
  youtube: (
    <>
      <path d="M22 12c0 2.4-.2 4-.5 4.8-.3.8-.9 1.4-1.7 1.6-1 .3-3.2.5-7.8.5s-6.8-.2-7.8-.5c-.8-.2-1.4-.8-1.7-1.6C2.2 16 2 14.4 2 12s.2-4 .5-4.8c.3-.8.9-1.4 1.7-1.6 1-.3 3.2-.5 7.8-.5s6.8.2 7.8.5c.8.2 1.4.8 1.7 1.6.3.8.5 2.4.5 4.8Z" />
      <path d="m10 8.5 5.5 3.5-5.5 3.5v-7Z" fill="currentColor" stroke="none" />
    </>
  ),
  facebook: (
    <path
      d="M14.2 21v-8h2.7l.4-3h-3.1V8.1c0-.9.3-1.5 1.6-1.5h1.7V3.9c-.3 0-1.3-.1-2.5-.1-2.5 0-4.2 1.5-4.2 4.3V10H8v3h2.8v8h3.4Z"
      fill="currentColor"
      stroke="none"
    />
  ),
  email: (
    <>
      <rect x="3" y="5" width="18" height="14" rx="2.5" />
      <path d="m4 7 8 6 8-6" strokeLinecap="round" strokeLinejoin="round" />
    </>
  ),
  whatsapp: (
    <>
      <path
        d="M20.5 11.8a8.5 8.5 0 0 1-12.5 7.5L3.5 20.5l1.3-4.3a8.5 8.5 0 1 1 15.7-4.4Z"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <path
        d="M9.4 8.8c-.2-.5-.4-.5-.7-.5h-.5c-.2 0-.5.1-.8.4-.2.3-1 1-1 2.4s1 2.8 1.2 3c.1.2 2 3.2 5 4.3 2.5.9 3 .7 3.5.7.5-.1 1.7-.7 2-1.4.2-.7.2-1.3.1-1.4-.1-.1-.3-.2-.6-.4l-1.8-.9c-.2-.1-.4-.1-.6.2-.2.3-.7.9-.9 1.1-.2.2-.3.2-.6.1-.3-.1-1.3-.5-2.4-1.5-.9-.8-1.5-1.8-1.7-2.1-.2-.3 0-.5.1-.6l.5-.6c.2-.2.2-.4.3-.6.1-.2 0-.4 0-.6l-.8-1.9Z"
        fill="currentColor"
        stroke="none"
      />
    </>
  ),
}

export function SocialLinks({
  instagramUrl,
  youtubeUrl,
  facebookUrl,
  email,
  whatsappUrl,
  className,
  label,
}: SocialLinksProps) {
  const items = [
    {
      name: 'Instagram',
      href: normalizeHttpUrl(instagramUrl),
      icon: iconPaths.instagram,
      external: true,
    },
    {
      name: 'YouTube',
      href: normalizeHttpUrl(youtubeUrl),
      icon: iconPaths.youtube,
      external: true,
    },
    {
      name: 'Facebook',
      href: normalizeHttpUrl(facebookUrl),
      icon: iconPaths.facebook,
      external: true,
    },
    {
      name: 'Email',
      href: normalizeEmailHref(email),
      icon: iconPaths.email,
      external: false,
    },
    {
      name: 'WhatsApp',
      href: normalizeWhatsappHref(whatsappUrl),
      icon: iconPaths.whatsapp,
      external: true,
    },
  ].filter((item): item is typeof item & { href: string } => Boolean(item.href))

  if (!items.length) return null

  return (
    <div className={className}>
      {label && (
        <p className="mb-2.5 text-xs font-semibold uppercase tracking-[.16em] opacity-75">
          {label}
        </p>
      )}
      <nav aria-label="Social media and direct contact" className="flex flex-wrap items-center gap-2.5">
        {items.map(({ name, href, icon, external }) => (
          <a
            key={name}
            href={href}
            target={external ? '_blank' : undefined}
            rel={external ? 'noopener noreferrer' : undefined}
            aria-label={external ? `Visit Wellwith Tamil Nadu on ${name}` : `Contact via ${name}`}
            title={name}
            className="grid size-10 place-items-center rounded-full border border-current/20 transition hover:-translate-y-0.5 hover:bg-current/10 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#e87722]"
          >
            <svg aria-hidden="true" viewBox="0 0 24 24" className="size-5 fill-none stroke-current stroke-[1.7]">
              {icon}
            </svg>
          </a>
        ))}
      </nav>
    </div>
  )
}
