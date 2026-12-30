import {
  BookMarked,
  BookOpen,
  Clock,
  ScanBarcode,
  ShieldCheck,
  Sparkles,
  Users,
} from 'lucide-react'
import { FEATURES, ROLES } from '../data/appConfig'
import { useReveal } from '../hooks/useReveal'

const ICON_MAP = {
  BookOpen,
  BookMarked,
  Sparkles,
  Clock,
  ScanBarcode,
  ShieldCheck,
}

const ACCENT_STYLES = {
  indigo: 'bg-[#DEE0FF]/70 text-[#1E3A8A] dark:bg-[#273799]/50 dark:text-[#BAC3FF]',
  blue: 'bg-blue-100/80 text-blue-700 dark:bg-blue-500/20 dark:text-blue-300',
  teal: 'bg-[#8DF5E4]/55 text-[#006B60] dark:bg-[#0D9488]/25 dark:text-[#5EEAD4]',
}

export function FeaturesSection() {
  const { ref, visible } = useReveal()

  return (
    <section id="features" ref={ref} className="relative py-20 sm:py-24">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className={`mx-auto max-w-2xl text-center reveal ${visible ? 'is-visible' : ''}`}>
          <span className="inline-flex items-center gap-1.5 rounded-full bg-[#3F51B5]/10 px-3.5 py-1 text-xs font-bold uppercase tracking-wider text-[#1E3A8A] dark:bg-[#8FA0FF]/15 dark:text-[#BAC3FF]">
            Features
          </span>
          <h2 className="mt-4 font-display text-3xl font-extrabold tracking-tight text-[#12141E] sm:text-4xl dark:text-white">
            Everything a modern library needs on mobile
          </h2>
          <p className="mt-4 text-base leading-relaxed text-[#454652] dark:text-[#AEB2C9]">
            Built with Flutter for smooth performance on Android, LibraryHub brings discovery,
            reading, loan reminders, and barcode circulation together in one clean app.
          </p>
        </div>

        {/* 6 Feature Cards */}
        <div className="mt-14 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {FEATURES.map((feature, index) => {
            const Icon = ICON_MAP[feature.icon] || BookOpen
            const accent = ACCENT_STYLES[feature.accent] || ACCENT_STYLES.indigo

            return (
              <article
                key={feature.id}
                style={{ transitionDelay: `${index * 60}ms` }}
                className={`reveal group rounded-2xl border border-[#E3E5F2] bg-white p-6 shadow-xs transition-all duration-300 hover:-translate-y-1 hover:border-[#3F51B5]/35 hover:shadow-lg hover:shadow-[#1E3A8A]/8 dark:border-[#242738] dark:bg-[#141722] dark:hover:border-[#8FA0FF]/35 ${
                  visible ? 'is-visible' : ''
                }`}
              >
                <div
                  className={`flex h-12 w-12 items-center justify-center rounded-xl transition-transform duration-300 group-hover:scale-105 ${accent}`}
                >
                  <Icon className="h-6 w-6" />
                </div>
                <h3 className="mt-5 font-display text-lg font-bold text-[#1A1B22] dark:text-white">
                  {feature.title}
                </h3>
                <p className="mt-2.5 text-sm leading-relaxed text-[#454652] dark:text-[#A9AEC4]">
                  {feature.description}
                </p>
              </article>
            )
          })}
        </div>

        {/* Built for every role strip */}
        <div
          className={`reveal mt-10 rounded-3xl border border-[#E3E5F2] bg-gradient-to-br from-white via-[#F4F6FD] to-[#ECFDF9]/60 p-6 sm:p-8 dark:border-[#242738] dark:from-[#141722] dark:via-[#151A2A] dark:to-[#0F2426]/60 ${
            visible ? 'is-visible' : ''
          }`}
        >
          <div className="mb-5 flex items-center gap-2 text-[#1E3A8A] dark:text-[#BAC3FF]">
            <Users className="h-5 w-5" />
            <h3 className="font-display text-base font-bold">Role-Based Experience</h3>
          </div>
          <div className="grid gap-6 md:grid-cols-3">
            {ROLES.map((role) => (
              <div key={role.name} className="space-y-1.5">
                <p className="font-display text-[15px] font-bold text-[#1A1B22] dark:text-white">
                  {role.name}
                </p>
                <p className="text-sm leading-relaxed text-[#454652] dark:text-[#A9AEC4]">
                  {role.detail}
                </p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
