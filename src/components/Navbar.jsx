import { Download, Menu, Moon, Sun, X } from 'lucide-react'
import { useEffect, useState } from 'react'
import { APP_INFO } from '../data/appConfig'

const NAV_LINKS = [
  { href: '#features', label: 'Features' },
  { href: '#screenshots', label: 'Screenshots' },
  { href: '#download', label: 'Download' },
  { href: '#install', label: 'Install Guide' },
  { href: '#faq', label: 'FAQ' },
]

export function Navbar({ isDark, onToggleTheme, onDownload, isDownloading }) {
  const [scrolled, setScrolled] = useState(false)
  const [menuOpen, setMenuOpen] = useState(false)

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 8)
    handleScroll()
    window.addEventListener('scroll', handleScroll, { passive: true })
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  return (
    <header
      className={`sticky top-0 z-40 w-full transition-all duration-200 ${
        scrolled
          ? 'border-b border-[#E3E5F2] bg-[#F7F8FC]/95 shadow-xs backdrop-blur-xl dark:border-[#242736] dark:bg-[#0D0F16]/95'
          : 'border-b border-transparent bg-[#F7F8FC]/70 backdrop-blur-md dark:bg-[#0D0F16]/70'
      }`}
    >
      <div className="mx-auto flex h-[72px] max-w-6xl items-center justify-between px-4 sm:px-6 lg:px-8">
        {/* Brand */}
        <a
          href="#top"
          className="group flex items-center gap-2.5 rounded-xl focus:outline-none focus-visible:ring-2 focus-visible:ring-[#3F51B5]"
        >
          <img
            src={APP_INFO.logoSrc}
            alt="LibraryHub logo"
            width={36}
            height={36}
            className="h-9 w-9 rounded-[10px] shadow-sm transition-transform duration-300 group-hover:scale-105"
          />
          <div className="flex flex-col leading-tight">
            <span className="font-display text-[17px] font-extrabold tracking-tight text-[#1A1B22] dark:text-white">
              {APP_INFO.name}
            </span>
            <span className="font-mono text-[10px] font-medium text-[#6B6C7B] dark:text-[#989DB3]">
              v{APP_INFO.versionName} · Android
            </span>
          </div>
        </a>

        {/* Desktop Nav */}
        <nav aria-label="Primary navigation" className="hidden items-center gap-1 md:flex">
          {NAV_LINKS.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="rounded-lg px-3.5 py-2 text-sm font-medium text-[#454652] transition-colors hover:bg-[#3F51B5]/8 hover:text-[#1E3A8A] dark:text-[#C5C8DC] dark:hover:bg-white/6 dark:hover:text-white"
            >
              {link.label}
            </a>
          ))}
        </nav>

        {/* Actions */}
        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={onToggleTheme}
            aria-label={isDark ? 'Switch to light mode' : 'Switch to dark mode'}
            title={isDark ? 'Switch to light mode' : 'Switch to dark mode'}
            className="flex h-10 w-10 items-center justify-center rounded-xl border border-[#DCE0EE] bg-white/80 text-[#454652] transition-all hover:border-[#3F51B5]/40 hover:text-[#1E3A8A] dark:border-[#2B2E40] dark:bg-[#171924] dark:text-[#C5C8DC] dark:hover:border-[#8B9BFF]/50 dark:hover:text-white"
          >
            {isDark ? <Sun className="h-[18px] w-[18px]" /> : <Moon className="h-[18px] w-[18px]" />}
          </button>

          <button
            type="button"
            onClick={onDownload}
            disabled={isDownloading}
            className="hidden items-center gap-2 rounded-xl bg-gradient-to-r from-[#1E3A8A] to-[#3B82F6] px-4 py-2.5 text-sm font-semibold text-white shadow-sm shadow-[#1E3A8A]/25 transition-all hover:-translate-y-0.5 hover:shadow-md hover:shadow-[#1E3A8A]/30 active:translate-y-0 disabled:cursor-wait disabled:opacity-80 sm:inline-flex"
          >
            <Download className="h-4 w-4" />
            <span>{isDownloading ? 'Downloading…' : 'Get APK'}</span>
          </button>

          <button
            type="button"
            onClick={() => setMenuOpen((prev) => !prev)}
            aria-label="Toggle navigation menu"
            aria-expanded={menuOpen}
            className="flex h-10 w-10 items-center justify-center rounded-xl border border-[#DCE0EE] bg-white/80 text-[#1A1B22] md:hidden dark:border-[#2B2E40] dark:bg-[#171924] dark:text-white"
          >
            {menuOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      {/* Mobile Menu Drawer */}
      {menuOpen && (
        <div className="border-t border-[#E3E5F2] bg-[#F7F8FC]/98 px-4 pb-5 pt-3 shadow-lg backdrop-blur-xl md:hidden dark:border-[#242736] dark:bg-[#0D0F16]/98">
          <nav className="flex flex-col gap-1" aria-label="Mobile navigation">
            {NAV_LINKS.map((link) => (
              <a
                key={link.href}
                href={link.href}
                onClick={() => setMenuOpen(false)}
                className="rounded-xl px-4 py-3 text-[15px] font-medium text-[#2A2C38] transition-colors hover:bg-[#3F51B5]/10 dark:text-[#E2E4F0] dark:hover:bg-white/8"
              >
                {link.label}
              </a>
            ))}
            <button
              type="button"
              onClick={() => {
                setMenuOpen(false)
                onDownload()
              }}
              className="mt-2 inline-flex w-full items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-[#1E3A8A] to-[#3B82F6] px-4 py-3 text-sm font-semibold text-white shadow-md shadow-[#1E3A8A]/25"
            >
              <Download className="h-4 w-4" />
              <span>Download for Android ({APP_INFO.fileSizeLabel})</span>
            </button>
          </nav>
        </div>
      )}
    </header>
  )
}
