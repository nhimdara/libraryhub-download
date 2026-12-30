import { Download, FolderOpen, Info, ShieldCheck } from 'lucide-react'
import { INSTALL_STEPS } from '../data/appConfig'
import { useReveal } from '../hooks/useReveal'

const ICON_MAP = {
  Download,
  FolderOpen,
  ShieldCheck,
}

export function InstallGuideSection() {
  const { ref, visible } = useReveal()

  return (
    <section
      id="install"
      ref={ref}
      className="relative border-y border-[#E6E8F4] bg-white/70 py-20 sm:py-24 dark:border-[#1E2130] dark:bg-[#11131D]/70"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className={`reveal mx-auto max-w-2xl text-center ${visible ? 'is-visible' : ''}`}>
          <span className="inline-flex items-center gap-1.5 rounded-full bg-[#3F51B5]/10 px-3.5 py-1 text-xs font-bold uppercase tracking-wider text-[#1E3A8A] dark:bg-[#8FA0FF]/15 dark:text-[#BAC3FF]">
            Installation Guide
          </span>
          <h2 className="mt-4 font-display text-3xl font-extrabold tracking-tight text-[#12141E] sm:text-4xl dark:text-white">
            Up and running in three simple steps
          </h2>
          <p className="mt-4 text-base text-[#454652] dark:text-[#AEB2C9]">
            Installing LibraryHub directly on Android takes under a minute.
          </p>
        </div>

        {/* 3 Steps */}
        <div className="relative mt-14 grid gap-6 md:grid-cols-3">
          {/* Connecting line on desktop */}
          <div className="pointer-events-none absolute left-[16%] right-[16%] top-12 hidden h-[2px] bg-gradient-to-r from-[#3F51B5]/25 via-[#0D9488]/35 to-[#3F51B5]/25 md:block" />

          {INSTALL_STEPS.map((item, idx) => {
            const Icon = ICON_MAP[item.icon] || Download
            return (
              <div
                key={item.step}
                style={{ transitionDelay: `${idx * 90}ms` }}
                className={`reveal relative flex flex-col rounded-3xl border border-[#E3E5F2] bg-white p-7 shadow-xs transition-all duration-300 hover:-translate-y-1 hover:shadow-lg hover:shadow-[#1E3A8A]/8 dark:border-[#242738] dark:bg-[#151824] ${
                  visible ? 'is-visible' : ''
                }`}
              >
                <div className="flex items-center justify-between">
                  <div className="relative flex h-14 w-14 items-center justify-center rounded-2xl bg-gradient-to-br from-[#1E3A8A] to-[#0D9488] text-white shadow-md shadow-[#1E3A8A]/20">
                    <Icon className="h-7 w-7" />
                  </div>
                  <span className="font-mono text-4xl font-bold text-[#E6E9F5] dark:text-[#23273A]">
                    0{item.step}
                  </span>
                </div>

                <h3 className="mt-6 font-display text-xl font-bold text-[#1A1B22] dark:text-white">
                  Step {item.step}: {item.title}
                </h3>
                <p className="mt-2.5 flex-1 text-sm leading-relaxed text-[#454652] dark:text-[#A9AEC4]">
                  {item.description}
                </p>

                <p className="mt-5 rounded-xl bg-[#F4F6FC] px-3.5 py-2.5 text-xs font-medium text-[#3F496B] dark:bg-[#1D2133] dark:text-[#B4BAD4]">
                  {item.tip}
                </p>
              </div>
            )
          })}
        </div>

        {/* Important Android Notice */}
        <div
          className={`reveal mt-10 flex items-start gap-3.5 rounded-2xl border border-[#3F51B5]/20 bg-[#EEF1FB] p-5 text-sm text-[#1E2A54] dark:border-[#8FA0FF]/25 dark:bg-[#181E34] dark:text-[#D1D8F7] ${
            visible ? 'is-visible' : ''
          }`}
        >
          <div className="mt-0.5 flex h-8 w-8 shrink-0 items-center justify-center rounded-xl bg-[#3F51B5]/12 text-[#1E3A8A] dark:bg-[#8FA0FF]/18 dark:text-[#BAC3FF]">
            <Info className="h-4.5 w-4.5" />
          </div>
          <div className="leading-relaxed">
            <p className="font-display font-bold">Important security note</p>
            <p className="mt-1 text-xs sm:text-sm opacity-90">
              A website cannot silently install an Android APK. For your protection, Android always
              requires you to open the downloaded file and explicitly confirm installation through
              the system installer.
            </p>
          </div>
        </div>
      </div>
    </section>
  )
}
