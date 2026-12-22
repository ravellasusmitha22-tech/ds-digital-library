import { useEffect, useState } from 'react'
import { Link, NavLink, useLocation } from 'react-router-dom'
import { ChevronDown, Menu, Moon, Sun, X } from 'lucide-react'
import { NAV, NAV_GROUPS } from '../lib/nav'
import { useStore } from '../lib/store'
import MagicBackground from './MagicBackground'
import mbuLogo from '../assets/mbu-logo.webp'

function NavTree({ onNavigate }) {
  const location = useLocation()
  const [openGroups, setOpenGroups] = useState({ subjects: true, hackathon: true })

  // Keep the group that holds the current page open.
  useEffect(() => {
    const group = NAV_GROUPS.find(
      (item) => item.type === 'group' && item.children.some((child) => child.to === location.pathname),
    )
    if (group) {
      setOpenGroups((current) => (current[group.id] ? current : { ...current, [group.id]: true }))
    }
  }, [location.pathname])

  return (
    <ul className="space-y-1.5">
      {NAV_GROUPS.map((item) => {
        const Icon = item.icon

        if (item.type === 'link') {
          return (
            <li key={item.to}>
              <NavLink
                to={item.to}
                end={item.to === '/'}
                onClick={onNavigate}
                className={({ isActive }) => `side-link ${isActive ? 'active' : ''}`}
              >
                <Icon className="side-ico h-[22px] w-[22px] shrink-0" strokeWidth={1.8} aria-hidden="true" />
                <span>{item.label}</span>
              </NavLink>
            </li>
          )
        }

        const open = Boolean(openGroups[item.id])
        const childActive = item.children.some((child) => child.to === location.pathname)

        return (
          <li key={item.id}>
            <button
              type="button"
              onClick={() => setOpenGroups((current) => ({ ...current, [item.id]: !current[item.id] }))}
              aria-expanded={open}
              className={`side-link w-full cursor-pointer text-left ${childActive && !open ? 'active' : ''}`}
            >
              <Icon className="side-ico h-[22px] w-[22px] shrink-0" strokeWidth={1.8} aria-hidden="true" />
              <span className="flex-1">{item.label}</span>
              <ChevronDown
                className={`h-5 w-5 shrink-0 transition-transform duration-200 ${open ? 'rotate-180' : ''}`}
                aria-hidden="true"
              />
            </button>

            {open && (
              <ul className="ml-[22px] mt-1 space-y-1 border-l border-line pl-4">
                {item.children.map((child) => {
                  const ChildIcon = child.icon
                  return (
                    <li key={child.to}>
                      <NavLink
                        to={child.to}
                        onClick={onNavigate}
                        className={({ isActive }) => `side-sub ${isActive ? 'active' : ''}`}
                      >
                        <ChildIcon
                          className="side-ico h-[19px] w-[19px] shrink-0"
                          strokeWidth={1.8}
                          aria-hidden="true"
                        />
                        <span>{child.label}</span>
                      </NavLink>
                    </li>
                  )
                })}
              </ul>
            )}
          </li>
        )
      })}
    </ul>
  )
}

function ProfileSeal({ photo, name, size = 'h-12 w-12', text = 'text-[18px]' }) {
  const initials = name
    .split(' ')
    .filter(Boolean)
    .map((word) => word[0])
    .slice(0, 2)
    .join('')
    .toUpperCase()

  return (
    <span
      className={`relative flex ${size} shrink-0 items-center justify-center overflow-hidden rounded-2xl border border-gold/50 bg-surface font-heading ${text} font-bold text-ink`}
    >
      {photo ? <img src={photo} alt="" className="h-full w-full object-cover" /> : initials || 'DS'}
    </span>
  )
}

export default function Layout({ children }) {
  const { profile, theme, toggleTheme } = useStore()
  const [open, setOpen] = useState(false)
  const location = useLocation()

  const current = NAV.find((item) => item.to === location.pathname) || NAV[0]
  const CurrentIcon = current.icon

  useEffect(() => {
    setOpen(false)
  }, [location.pathname])

  useEffect(() => {
    document.body.style.overflow = open ? 'hidden' : ''
    return () => {
      document.body.style.overflow = ''
    }
  }, [open])

  useEffect(() => {
    if (!open) return
    const onKey = (event) => {
      if (event.key === 'Escape') setOpen(false)
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [open])

  return (
    <div className="relative isolate min-h-screen">
      <MagicBackground />

      {/* Desktop sidebar */}
      <aside className="sidebar no-print fixed inset-y-0 left-0 z-40 hidden w-[310px] flex-col border-r border-line lg:flex">
        <div className="border-b border-line px-6 py-6">
          <Link to="/" className="flex items-center gap-3.5" aria-label="Data Science Digital Library, home">
            <ProfileSeal photo={profile.photo} name={profile.name} />
            <span>
              <span className="block font-heading text-[23px] font-bold leading-tight tracking-[-0.02em]">
                Digital Library
              </span>
              <span className="label mt-1 block">Data Science · MBU</span>
            </span>
          </Link>
        </div>

        <nav className="flex-1 overflow-y-auto px-4 py-6" aria-label="Primary">
          <div className="label mb-3 px-4">Explore</div>
          <NavTree />
        </nav>

        <div className="border-t border-line p-4">
          <div className="rounded-2xl border border-line bg-surface/60 p-4">
            <p className="text-[18px] font-semibold leading-snug">{profile.name}</p>
            <p className="font-mono text-[15px] text-muted">{profile.roll}</p>
            <button
              type="button"
              onClick={toggleTheme}
              className="mt-3.5 flex w-full cursor-pointer items-center justify-center gap-2.5 rounded-xl border border-line bg-card px-4 py-2.5 text-[16.5px] font-medium text-muted transition-colors hover:border-line-strong hover:text-ink"
              aria-label={theme === 'dark' ? 'Switch to light theme' : 'Switch to dark theme'}
            >
              {theme === 'dark' ? (
                <Sun className="h-5 w-5" strokeWidth={1.8} aria-hidden="true" />
              ) : (
                <Moon className="h-5 w-5" strokeWidth={1.8} aria-hidden="true" />
              )}
              {theme === 'dark' ? 'Light theme' : 'Dark theme'}
            </button>
          </div>
        </div>
      </aside>

      <div className="flex min-h-screen flex-col lg:pl-[310px] print:pl-0">
        <header className="no-print sticky top-0 z-30 border-b border-line bg-paper/85 backdrop-blur-xl">
          <div className="wrap relative flex h-[74px] items-center justify-between gap-3">
            <div className="flex items-center gap-3">
              <button
                type="button"
                onClick={() => setOpen(true)}
                className="flex h-11 cursor-pointer items-center gap-2 rounded-xl border border-line bg-card px-3.5 text-[17px] font-medium text-ink transition-colors hover:border-line-strong lg:hidden"
                aria-label="Open navigation menu"
                aria-expanded={open}
              >
                <Menu className="h-5 w-5" aria-hidden="true" />
                <span className="hidden sm:inline">Menu</span>
              </button>
              <span className="hidden items-center gap-2.5 lg:flex">
                <CurrentIcon className="h-[22px] w-[22px] text-accent" strokeWidth={1.8} aria-hidden="true" />
                <span className="text-[19px] font-semibold tracking-[-0.01em]">{current.label}</span>
              </span>
            </div>

            <div className="pointer-events-none absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2">
              <span className="flex items-center justify-center rounded-xl border border-gold/40 bg-[#faf5ea] px-2.5 py-1 shadow-[0_2px_10px_-4px_rgba(4,10,25,.25)]">
                <img src={mbuLogo} alt="Mohan Babu University" className="h-10 w-auto md:h-11" />
              </span>
            </div>

            <div className="flex items-center gap-2">
              <span className="mr-2 hidden font-mono text-[15px] uppercase tracking-[0.12em] text-muted xl:inline">
                {profile.name}
              </span>
              <button
                type="button"
                onClick={toggleTheme}
                className="flex h-11 w-11 cursor-pointer items-center justify-center rounded-xl border border-line bg-card text-muted transition-colors hover:border-line-strong hover:text-ink"
                aria-label={theme === 'dark' ? 'Switch to light theme' : 'Switch to dark theme'}
                title={theme === 'dark' ? 'Light theme' : 'Dark theme'}
              >
                {theme === 'dark' ? (
                  <Sun className="h-5 w-5" strokeWidth={1.8} aria-hidden="true" />
                ) : (
                  <Moon className="h-5 w-5" strokeWidth={1.8} aria-hidden="true" />
                )}
              </button>
            </div>
          </div>
        </header>

        <main className="flex-1">{children}</main>

        <footer className="no-print mt-10 border-t border-line">
          <div className="wrap py-12">
            <div className="grid gap-10 md:grid-cols-12">
              <div className="md:col-span-5">
                <div className="display text-[28px] leading-[1.1]">
                  Data Science
                  <br />
                  <span className="text-muted">Digital Library</span>
                </div>
                <p className="mt-4 max-w-sm text-[18px] leading-relaxed text-muted">
                  A local-first student workspace for modules, lab notebooks and the six months
                  between the syllabus and the job.
                </p>
              </div>
              <div className="md:col-span-4">
                <div className="label mb-4">Index</div>
                <ul className="grid grid-cols-2 gap-y-2.5">
                  {NAV.map((item) => (
                    <li key={item.to}>
                      <Link
                        to={item.to}
                        className="text-[17px] font-medium text-muted transition-colors hover:text-accent"
                      >
                        {item.label}
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
              <div className="md:col-span-3">
                <div className="label mb-4">Record</div>
                <p className="text-[18px] leading-relaxed">{profile.name}</p>
                <p className="font-mono text-[16px] text-muted">{profile.roll}</p>
                <p className="mt-2 text-[18px] leading-relaxed text-muted">{profile.university}</p>
                <p className="mt-1 text-[18px] text-muted">Semester {profile.semester}</p>
              </div>
            </div>
            <div className="ornament mt-10">
              <span aria-hidden="true">✦</span>
            </div>
            <div className="mt-5 flex flex-col justify-between gap-2 border-t border-line pt-5 text-[16.5px] text-muted sm:flex-row">
              <span>© 2026 {profile.university}</span>
              <span className="font-mono text-[15px] uppercase tracking-[0.1em]">
                Local-first · React + Vite · No tracking
              </span>
            </div>
          </div>
        </footer>
      </div>

      {/* Mobile drawer */}
      {open && (
        <div className="no-print fixed inset-0 z-50 lg:hidden">
          <div className="absolute inset-0 bg-ink/50 backdrop-blur-sm" onClick={() => setOpen(false)} aria-hidden="true" />
          <div className="drawer-in absolute inset-y-0 left-0 flex w-full max-w-[330px] flex-col border-r border-line bg-card shadow-2xl">
            <div className="flex items-center justify-between border-b border-line px-5 py-5">
              <Link to="/" onClick={() => setOpen(false)} className="flex items-center gap-3">
                <ProfileSeal photo={profile.photo} name={profile.name} size="h-10 w-10" text="text-[16px]" />
                <span>
                  <span className="block font-heading text-[20px] font-bold leading-tight tracking-[-0.02em]">
                    Digital Library
                  </span>
                  <span className="label mt-0.5 block">Data Science · MBU</span>
                </span>
              </Link>
              <button
                type="button"
                onClick={() => setOpen(false)}
                className="flex h-10 w-10 shrink-0 cursor-pointer items-center justify-center rounded-xl border border-line text-muted transition-colors hover:border-line-strong hover:text-ink"
                aria-label="Close menu"
              >
                <X className="h-5 w-5" aria-hidden="true" />
              </button>
            </div>

            <nav className="flex-1 overflow-y-auto px-4 py-5" aria-label="Mobile">
              <NavTree onNavigate={() => setOpen(false)} />
            </nav>

            <div className="border-t border-line px-5 py-4">
              <p className="text-[18px] font-semibold leading-snug">{profile.name}</p>
              <p className="font-mono text-[15px] text-muted">{profile.roll}</p>
              <button
                type="button"
                onClick={toggleTheme}
                className="mt-3 flex w-full cursor-pointer items-center justify-center gap-2.5 rounded-xl border border-line px-4 py-2.5 text-[16.5px] font-medium text-muted transition-colors hover:border-line-strong hover:text-ink"
              >
                {theme === 'dark' ? (
                  <Sun className="h-5 w-5" strokeWidth={1.8} aria-hidden="true" />
                ) : (
                  <Moon className="h-5 w-5" strokeWidth={1.8} aria-hidden="true" />
                )}
                {theme === 'dark' ? 'Light theme' : 'Dark theme'}
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  )
}
