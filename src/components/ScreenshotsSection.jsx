import { ChevronLeft, ChevronRight, Maximize2, X } from 'lucide-react'
import { useCallback, useEffect, useState } from 'react'
import { SCREENSHOTS } from '../data/appConfig'
import { useReveal } from '../hooks/useReveal'
import { PhoneMockup } from './PhoneMockup'

export function ScreenshotsSection({ isDark }) {
  const { ref, visible } = useReveal()
  const [selectedIndex, setSelectedIndex] = useState(null)
  const [themeOverride, setThemeOverride] = useState(null)
  const previewTheme = themeOverride ?? (isDark ? 'dark' : 'light')
  const setPreviewTheme = (mode) => setThemeOverride(mode)

  const closeModal = useCallback(() => setSelectedIndex(null), [])
  const showPrev = useCallback(() => {
    setSelectedIndex((prev) => (prev === null ? null : (prev - 1 + SCREENSHOTS.length) % SCREENSHOTS.length))
  }, [])
  const showNext = useCallback(() => {
    setSelectedIndex((prev) => (prev === null ? null : (prev + 1) % SCREENSHOTS.length))
  }, [])

  useEffect(() => {
    if (selectedIndex === null) return
    const handleKey = (e) => {
      if (e.key === 'Escape') closeModal()
      if (e.key === 'ArrowLeft') showPrev()
      if (e.key === 'ArrowRight') showNext()
    }
    document.body.style.overflow = 'hidden'
    window.addEventListener('keydown', handleKey)
    return () => {
      document.body.style.overflow = ''
      window.removeEventListener('keydown', handleKey)
    }
  }, [selectedIndex, closeModal, showPrev, showNext])

  const activeShot = selectedIndex !== null ? SCREENSHOTS[selectedIndex] : null

  return (
    <section
      id="screenshots"
      ref={ref}
      className="relative overflow-hidden border-y border-[#E6E8F4] bg-white/70 py-20 sm:py-24 dark:border-[#1E2130] dark:bg-[#11131D]/70"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div
          className={`reveal flex flex-col items-start justify-between gap-5 sm:flex-row sm:items-end ${
            visible ? 'is-visible' : ''
          }`}
        >
          <div className="max-w-xl">
            <span className="inline-flex items-center gap-1.5 rounded-full bg-[#0D9488]/12 px-3.5 py-1 text-xs font-bold uppercase tracking-wider text-[#006B60] dark:bg-[#2DD4BF]/15 dark:text-[#5EEAD4]">
              App Preview
            </span>
            <h2 className="mt-4 font-display text-3xl font-extrabold tracking-tight text-[#12141E] sm:text-4xl dark:text-white">
              Designed for clarity in light &amp; dark
            </h2>
            <p className="mt-3 text-base text-[#454652] dark:text-[#AEB2C9]">
              Tap any screen below to inspect the full interactive preview up close.
            </p>
          </div>

          {/* Toggle Preview Appearance */}
          <div className="inline-flex rounded-xl border border-[#DCE0EE] bg-[#F2F4FB] p-1 dark:border-[#2A2D40] dark:bg-[#171A26]">
            {['light', 'dark'].map((mode) => (
              <button
                key={mode}
                type="button"
                onClick={() => setPreviewTheme(mode)}
                className={`rounded-lg px-3.5 py-1.5 text-xs font-semibold capitalize transition-all ${
                  previewTheme === mode
                    ? 'bg-white text-[#1E3A8A] shadow-xs dark:bg-[#273799] dark:text-white'
                    : 'text-[#5B5D6E] hover:text-[#1A1B22] dark:text-[#989DB3] dark:hover:text-white'
                }`}
              >
                {mode} UI
              </button>
            ))}
          </div>
        </div>

        {/* Horizontal scrollable gallery on mobile, clean grid on wide */}
        <div className="no-scrollbar -mx-4 mt-12 flex snap-x snap-mandatory gap-6 overflow-x-auto px-4 pb-4 lg:mx-0 lg:grid lg:grid-cols-5 lg:gap-5 lg:overflow-visible lg:px-0">
          {SCREENSHOTS.map((shot, idx) => (
            <button
              key={shot.id}
              type="button"
              onClick={() => setSelectedIndex(idx)}
              style={{ transitionDelay: `${idx * 65}ms` }}
              className={`reveal group flex w-[236px] shrink-0 snap-center flex-col items-center text-left focus:outline-none lg:w-auto ${
                visible ? 'is-visible' : ''
              }`}
            >
              <div className="relative flex w-full justify-center rounded-3xl border border-[#E3E5F2] bg-gradient-to-b from-[#F4F6FD] to-[#ECEFF9] px-3 pb-4 pt-4 transition-all duration-300 group-hover:-translate-y-1.5 group-hover:border-[#3F51B5]/40 group-hover:shadow-xl group-hover:shadow-[#1E3A8A]/12 dark:border-[#242738] dark:from-[#161926] dark:to-[#111420] dark:group-hover:border-[#8FA0FF]/45">
                <div className="origin-top scale-[0.82] -mb-[82px] transition-transform duration-300 group-hover:scale-[0.84] lg:scale-[0.74] lg:-mb-[120px] lg:group-hover:scale-[0.76]">
                  <PhoneMockup
                    screen={shot.id}
                    dark={previewTheme === 'dark'}
                    size="card"
                  />
                </div>

                <span className="absolute right-3 top-3 flex h-8 w-8 items-center justify-center rounded-full bg-white/90 text-[#1E3A8A] opacity-0 shadow-sm transition-all duration-200 group-hover:opacity-100 dark:bg-[#1E2235]/95 dark:text-[#C7D2FE]">
                  <Maximize2 className="h-3.5 w-3.5" />
                </span>
              </div>

              <div className="mt-3.5 w-full px-1">
                <p className="font-display text-sm font-bold text-[#1A1B22] group-hover:text-[#1E3A8A] dark:text-white dark:group-hover:text-[#98A6FF]">
                  {shot.title}
                </p>
                <p className="mt-0.5 text-xs text-[#5B5D6E] dark:text-[#9CA1B8]">
                  {shot.subtitle}
                </p>
              </div>
            </button>
          ))}
        </div>
      </div>

      {/* Lightbox Preview Modal */}
      {activeShot && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={`${activeShot.title} screenshot preview`}
          onClick={closeModal}
          className="fixed inset-0 z-50 flex items-center justify-center bg-[#090B12]/80 p-4 backdrop-blur-md"
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="relative flex max-h-[94vh] w-full max-w-3xl flex-col items-center gap-6 overflow-y-auto rounded-3xl border border-white/12 bg-[#121521] p-6 text-white shadow-2xl sm:flex-row sm:p-8"
          >
            <button
              type="button"
              onClick={closeModal}
              aria-label="Close preview"
              className="absolute right-4 top-4 flex h-9 w-9 items-center justify-center rounded-full bg-white/10 text-white transition-colors hover:bg-white/20"
            >
              <X className="h-5 w-5" />
            </button>

            {/* Phone */}
            <div className="relative flex shrink-0 items-center justify-center">
              <button
                type="button"
                onClick={showPrev}
                aria-label="Previous screenshot"
                className="absolute -left-3 z-10 flex h-9 w-9 items-center justify-center rounded-full bg-black/55 text-white ring-1 ring-white/20 transition hover:bg-black/80 sm:-left-5"
              >
                <ChevronLeft className="h-5 w-5" />
              </button>

              <div className="scale-[0.86] sm:scale-[0.9]">
                <PhoneMockup
                  screen={activeShot.id}
                  dark={previewTheme === 'dark'}
                  size="modal"
                />
              </div>

              <button
                type="button"
                onClick={showNext}
                aria-label="Next screenshot"
                className="absolute -right-3 z-10 flex h-9 w-9 items-center justify-center rounded-full bg-black/55 text-white ring-1 ring-white/20 transition hover:bg-black/80 sm:-right-5"
              >
                <ChevronRight className="h-5 w-5" />
              </button>
            </div>

            {/* Info Panel */}
            <div className="flex flex-1 flex-col text-center sm:text-left">
              <span className="font-mono text-xs text-[#5EEAD4]">
                Screen {selectedIndex + 1} of {SCREENSHOTS.length}
              </span>
              <h3 className="mt-2 font-display text-2xl font-extrabold">{activeShot.title}</h3>
              <p className="mt-1 text-sm font-medium text-[#BAC3FF]">{activeShot.subtitle}</p>
              <p className="mt-4 text-sm leading-relaxed text-white/75">
                {activeShot.description}
              </p>

              <div className="mt-6 flex items-center justify-center gap-2 sm:justify-start">
                <button
                  type="button"
                  onClick={() => setPreviewTheme(previewTheme === 'dark' ? 'light' : 'dark')}
                  className="rounded-xl border border-white/15 bg-white/8 px-3.5 py-2 text-xs font-semibold text-white transition hover:bg-white/15"
                >
                  Switch to {previewTheme === 'dark' ? 'Light' : 'Dark'} UI
                </button>
              </div>

              {/* Dots */}
              <div className="mt-6 flex items-center justify-center gap-2 sm:justify-start">
                {SCREENSHOTS.map((s, idx) => (
                  <button
                    key={s.id}
                    type="button"
                    onClick={() => setSelectedIndex(idx)}
                    aria-label={`View ${s.title}`}
                    className={`h-2 rounded-full transition-all ${
                      idx === selectedIndex ? 'w-7 bg-[#2DD4BF]' : 'w-2 bg-white/25 hover:bg-white/45'
                    }`}
                  />
                ))}
              </div>
            </div>
          </div>
        </div>
      )}
    </section>
  )
}
