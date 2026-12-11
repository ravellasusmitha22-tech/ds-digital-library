import { useEffect, useState } from 'react'
import { Link, NavLink, useLocation } from 'react-router-dom'
import { NAV } from '../lib/nav'
import { useStore } from '../lib/store'
import MagicBackground from './MagicBackground'
import mbuLogo from '../assets/mbu-logo.webp'

function SunIcon() {
  return (
    <svg viewBox="0 0 24 24" width="15" height="15" fill="none" stroke="currentColor" strokeWidth="1.5">
      <circle cx="12" cy="12" r="4" />
      <path d="M12 2v2M12 20v2M2 12h2M20 12h2M4.9 4.9l1.4 1.4M17.7 17.7l1.4 1.4M19.1 4.9l-1.4 1.4M6.3 17.7l-1.4 1.4" />
    </svg>
  )
}

function MoonIcon() {
  return (
    <svg viewBox="0 0 24 24" width="15" height="15" fill="none" stroke="currentColor" strokeWidth="1.5">
      <path d="M20 13.4A8.2 8.2 0 1 1 10.6 4a6.6 6.6 0 0 0 9.4 9.4Z" />
    </svg>
  )
}

export default function Layout({ children }) {
  const { profile, theme, toggleTheme } = useStore()
  const [open, setOpen] = useState(false)
  const location = useLocation()

  useEffect(() => {
    setOpen(false)
  }, [location.pathname])

  useEffect(() => {
    document.body.style.overflow = open ? 'hidden' : ''
    return () => {
      document.body.style.overflow = ''
    }
  }, [open])

  return (
    <div className="relative isolate flex min-h-screen flex-col">
      <MagicBackground />
      <header className="no-print gilt sticky top-0 z-40 border-b border-line bg-paper/95 backdrop-blur">
        <div className="wrap">
          <div className="relative flex h-14 items-center justify-between gap-4">
            <div className="pointer-events-none absolute left-1/2 top-1/2 hidden -translate-x-1/2 -translate-y-1/2 md:block">
              <span className="flex items-center justify-center border border-gold/40 bg-[#faf5ea] px-2 py-0.5">
                <img src={mbuLogo} alt="Mohan Babu University" className="h-11 w-auto" />
              </span>
            </div>
            <Link to="/" className="flex items-center gap-2.5" aria-label="Data Science Digital Library, home">
              <span className="relative flex h-8 w-8 items-center justify-center overflow-hidden rounded-full border border-gold/70 font-heading text-[15px] font-bold tracking-[0.02em]">
                {profile.photo ? (
                  <img src={profile.photo} alt="" className="h-full w-full object-cover" />
                ) : (
                  'DS'
                )}
                <span className="pointer-events-none absolute inset-[3px] rounded-full border border-gold/30" aria-hidden="true" />
              </span>
              <span className="font-heading text-[16px] uppercase leading-tight tracking-[0.16em]">
                Digital Library
                <span className="hidden font-sans normal-case tracking-normal text-muted sm:inline"> · MBU</span>
              </span>
            </Link>

            <div className="flex items-center gap-1">
              <span className="mr-3 hidden font-mono text-[14.5px] uppercase tracking-[0.13em] text-muted xl:inline">
                {profile.name}
              </span>
              <button
                type="button"
                onClick={toggleTheme}
                className="flex h-9 w-9 cursor-pointer items-center justify-center border border-transparent text-muted transition-colors hover:border-line hover:text-ink"
                aria-label={theme === 'dark' ? 'Switch to light theme' : 'Switch to dark theme'}
                title={theme === 'dark' ? 'Light theme' : 'Dark theme'}
              >
                {theme === 'dark' ? <SunIcon /> : <MoonIcon />}
              </button>
              <button
                type="button"
                onClick={() => setOpen(true)}
                className="flex h-9 cursor-pointer items-center gap-2 border border-line px-3 font-mono text-[14.5px] uppercase tracking-[0.1em] xl:hidden"
                aria-expanded={open}
              >
                Menu
              </button>
            </div>
          </div>

          <nav className="hidden border-t border-line xl:block" aria-label="Primary">
            <ul className="flex h-10 items-stretch justify-between gap-3">
              {NAV.map((item) => (
                <li key={item.to} className="flex">
                  <NavLink
                    to={item.to}
                    end={item.to === '/'}
                    className={({ isActive }) =>
                      `relative flex items-center gap-1.5 whitespace-nowrap font-mono text-[13px] uppercase tracking-[0.04em] transition-colors ${
                        isActive ? 'text-ink' : 'text-muted hover:text-ink'
                      }`
                    }
                  >
                    {({ isActive }) => (
                      <>
                        <span className={isActive ? 'text-accent' : 'text-muted'}>{item.n}</span>
                        {item.label}
                        {isActive && <span className="absolute inset-x-0 bottom-0 h-[2px] bg-gold" />}
                      </>
                    )}
                  </NavLink>
                </li>
              ))}
            </ul>
          </nav>
        </div>
      </header>

      <main className="flex-1">{children}</main>

      <footer className="no-print mt-6 border-t border-line">
        <div className="wrap py-10">
          <div className="grid gap-10 md:grid-cols-12">
            <div className="md:col-span-5">
              <div className="display text-[1.6rem]">
                Data Science
                <br />
                <span className="text-muted">Digital Library</span>
              </div>
              <p className="mt-4 max-w-xs text-[16.5px] leading-relaxed text-muted">
                A local-first student workspace for modules, lab notebooks and the six months
                between the syllabus and the job.
              </p>
            </div>
            <div className="md:col-span-4">
              <div className="label mb-3">Index</div>
              <ul className="grid grid-cols-2 gap-y-1.5">
                {NAV.map((item) => (
                  <li key={item.to}>
                    <Link
                      to={item.to}
                      className="font-mono text-[15px] uppercase tracking-[0.08em] text-muted transition-colors hover:text-ink"
                    >
                      {item.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
            <div className="md:col-span-3">
              <div className="label mb-3">Record</div>
              <p className="text-[16.5px] leading-relaxed">{profile.name}</p>
              <p className="font-mono text-[16px] text-muted">{profile.roll}</p>
              <p className="mt-2 text-[16.5px] leading-relaxed text-muted">{profile.university}</p>
              <p className="mt-1 text-[16.5px] text-muted">Semester {profile.semester}</p>
            </div>
          </div>
          <div className="ornament mt-10">
            <span aria-hidden="true">✦</span>
          </div>
          <div className="mt-5 flex flex-col justify-between gap-2 border-t border-line pt-5 text-[16px] text-muted sm:flex-row">
            <span>© 2026 {profile.university}</span>
            <span className="font-mono text-[14.5px] uppercase tracking-[0.12em]">
              Local-first · React + Vite · No tracking
            </span>
          </div>
        </div>
      </footer>

      {open && (
        <div className="no-print fixed inset-0 z-50 lg:hidden">
          <div className="absolute inset-0 bg-ink/50" onClick={() => setOpen(false)} aria-hidden="true" />
          <div className="absolute inset-y-0 right-0 flex w-full max-w-[340px] flex-col border-l border-line bg-paper">
            <div className="flex items-center justify-between border-b border-line px-5 py-4">
              <span className="label">Index</span>
              <button
                type="button"
                onClick={() => setOpen(false)}
                className="cursor-pointer font-mono text-sm text-muted hover:text-ink"
                aria-label="Close menu"
              >
                ✕
              </button>
            </div>
            <nav className="flex-1 overflow-y-auto" aria-label="Mobile">
              <ul>
                {NAV.map((item) => (
                  <li key={item.to} className="border-b border-line">
                    <NavLink
                      to={item.to}
                      end={item.to === '/'}
                      className={({ isActive }) =>
                        `flex items-baseline justify-between px-5 py-4 ${
                          isActive ? 'text-ink' : 'text-muted'
                        }`
                      }
                    >
                      {({ isActive }) => (
                        <>
                          <span className="flex items-baseline gap-3">
                            <span className={`font-mono text-[14.5px] ${isActive ? 'text-accent' : 'text-muted'}`}>
                              {item.n}
                            </span>
                            <span className="font-heading text-base font-bold uppercase">{item.label}</span>
                          </span>
                          <span className="font-mono text-[14.5px] text-muted">↗</span>
                        </>
                      )}
                    </NavLink>
                  </li>
                ))}
              </ul>
            </nav>
            <div className="border-t border-line px-5 py-4">
              <p className="text-[16.5px]">{profile.name}</p>
              <p className="font-mono text-[14.5px] text-muted">{profile.roll}</p>
              <button
                type="button"
                onClick={toggleTheme}
                className="mt-3 flex cursor-pointer items-center gap-2 border border-line px-3 py-2 font-mono text-[14.5px] uppercase tracking-[0.1em]"
              >
                {theme === 'dark' ? <SunIcon /> : <MoonIcon />}
                {theme === 'dark' ? 'Light theme' : 'Dark theme'}
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  )
}
