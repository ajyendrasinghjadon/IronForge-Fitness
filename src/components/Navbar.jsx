import { useState } from 'react'
import { Link, NavLink } from 'react-router-dom'

const navItems = [
  { to: '/', label: 'Home' },
  { to: '/about', label: 'About' },
  { to: '/services', label: 'Services' },
  { to: '/contact', label: 'Contact' },
]

function NavItem({ to, label, onClick }) {
  return (
    <NavLink
      to={to}
      onClick={onClick}
      className={({ isActive }) =>
        [
          'relative px-4 py-2 text-sm font-medium text-zinc-300 transition-all duration-200 ease-out',
          isActive
            ? 'text-red-500'
            : 'hover:text-red-500 hover:bg-zinc-800/80',
        ].join(' ')
      }
    >
      {({ isActive }) => (
        <>
          {label}
          {isActive && (
            <span className="absolute bottom-0 left-4 right-4 h-px bg-red-500" />
          )}
        </>
      )}
    </NavLink>
  )
}

export default function Navbar() {
  const [open, setOpen] = useState(false)

  return (
    <header className="sticky top-0 z-50 border-b border-zinc-800 bg-zinc-900/95 shadow-sm backdrop-blur supports-[backdrop-filter]:bg-zinc-900/90">
      <nav className="mx-auto flex max-w-6xl items-center justify-between gap-4 px-4 py-3 sm:px-6">
        <Link
          to="/"
          className="flex items-center gap-2.5 text-base font-semibold tracking-tight text-white transition-opacity duration-200 hover:opacity-90"
        >
          <span className="inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-red-600 text-sm font-bold text-white">
            IF
          </span>
          <span className="hidden sm:inline">IronForge Fitness</span>
        </Link>

        {/* Desktop: links on the right */}
        <div className="hidden items-center gap-0.5 md:flex">
          {navItems.map((item) => (
            <NavItem key={item.to} to={item.to} label={item.label} />
          ))}
        </div>

        {/* Mobile: hamburger */}
        <button
          type="button"
          className="inline-flex h-10 w-10 flex-col items-center justify-center gap-1.5 rounded-md text-zinc-300 transition-colors duration-200 hover:bg-zinc-800 hover:text-white md:hidden"
          aria-label={open ? 'Close menu' : 'Open menu'}
          aria-expanded={open}
          onClick={() => setOpen((prev) => !prev)}
        >
          <span
            className={`block h-0.5 w-5 rounded-full bg-current transition-all duration-200 ${
              open ? 'translate-y-2 rotate-45' : ''
            }`}
          />
          <span
            className={`block h-0.5 w-5 rounded-full bg-current transition-all duration-200 ${
              open ? 'opacity-0' : ''
            }`}
          />
          <span
            className={`block h-0.5 w-5 rounded-full bg-current transition-all duration-200 ${
              open ? '-translate-y-2 -rotate-45' : ''
            }`}
          />
        </button>
      </nav>

      {/* Mobile dropdown */}
      <div
        className={`grid transition-[grid-template-rows] duration-200 ease-out md:hidden ${
          open ? 'grid-rows-[1fr]' : 'grid-rows-[0fr]'
        }`}
      >
        <div className="overflow-hidden border-t border-zinc-800 bg-zinc-900">
          <div className="mx-auto flex max-w-6xl flex-col px-4 py-3">
            {navItems.map((item) => (
              <NavItem
                key={item.to}
                to={item.to}
                label={item.label}
                onClick={() => setOpen(false)}
              />
            ))}
          </div>
        </div>
      </div>
    </header>
  )
}
