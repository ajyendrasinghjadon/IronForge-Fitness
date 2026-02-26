import { Link } from 'react-router-dom'

const quickLinks = [
  { to: '/', label: 'Home' },
  { to: '/about', label: 'About' },
  { to: '/services', label: 'Services' },
  { to: '/contact', label: 'Contact' },
]

const socialPlaceholders = [
  { label: 'Instagram', href: 'https://www.instagram.com/_ajyendra?utm_source=ig_web_button_share_sheet&igsh=ZDNlZDc0MzIxNw==', aria: 'Instagram' },
  { label: 'Twitter', href: '#', aria: 'Twitter' },
  { label: 'LinkedIn', href: 'www.linkedin.com/in/ajyendra-singh-jadon-10789138a', aria: 'LinkedIn' },
]

export default function Footer() {
  const year = new Date().getFullYear()

  return (
    <footer className="border-t border-zinc-800 bg-black text-zinc-400">
      <div className="mx-auto max-w-6xl px-4 py-10 sm:px-6 lg:py-12">
        <div className="flex flex-col gap-8 sm:flex-row sm:items-start sm:justify-between">
          {/* Business name + tagline */}
          <div className="space-y-2">
            <p className="text-base font-semibold tracking-tight text-white">
              IronForge Fitness
            </p>
            <p className="max-w-xs text-sm text-zinc-400">
              Transform Your Body. Build Your Strength.
            </p>
          </div>

          {/* Quick links */}
          <div>
            <p className="mb-3 text-xs font-semibold uppercase tracking-wider text-zinc-500">
              Quick links
            </p>
            <ul className="flex flex-col gap-2 sm:flex-row sm:gap-6">
              {quickLinks.map(({ to, label }) => (
                <li key={to}>
                  <Link
                    to={to}
                    className="text-sm transition-colors duration-200 ease-out hover:text-red-500"
                  >
                    {label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Social placeholders */}
          <div>
            <p className="mb-3 text-xs font-semibold uppercase tracking-wider text-zinc-500">
              Follow us
            </p>
            <ul className="flex gap-4">
              {socialPlaceholders.map(({ label, href, aria }) => (
                <li key={label}>
                  <a
                    href={href}
                    aria-label={aria}
                    className="text-sm transition-colors duration-200 ease-out hover:text-red-500"
                  >
                    {label}
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* Copyright */}
        <div className="mt-10 border-t border-zinc-800 pt-6 text-center text-xs text-zinc-500 sm:text-left">
          &copy; {year} IronForge Fitness. All rights reserved.
        </div>
      </div>
    </footer>
  )
}
