import { ChevronDown } from 'lucide-react'
import { useState } from 'react'
import { FAQS } from '../data/appConfig'
import { useReveal } from '../hooks/useReveal'

export function FaqSection() {
  const { ref, visible } = useReveal()
  const [openIndex, setOpenIndex] = useState(0)

  return (
    <section id="faq" ref={ref} className="relative py-20 sm:py-24">
      <div className="mx-auto max-w-3xl px-4 sm:px-6 lg:px-8">
        <div className={`reveal text-center ${visible ? 'is-visible' : ''}`}>
          <span className="inline-flex items-center gap-1.5 rounded-full bg-[#0D9488]/12 px-3.5 py-1 text-xs font-bold uppercase tracking-wider text-[#006B60] dark:bg-[#2DD4BF]/15 dark:text-[#5EEAD4]">
            FAQ
          </span>
          <h2 className="mt-4 font-display text-3xl font-extrabold tracking-tight text-[#12141E] sm:text-4xl dark:text-white">
            Frequently asked questions
          </h2>
          <p className="mt-3 text-base text-[#454652] dark:text-[#AEB2C9]">
            Quick answers about downloading, verifying, and installing LibraryHub.
          </p>
        </div>

        <div className="mt-12 space-y-3">
          {FAQS.map((item, idx) => {
            const isOpen = openIndex === idx
            return (
              <div
                key={item.question}
                className={`reveal overflow-hidden rounded-2xl border transition-colors duration-200 ${
                  isOpen
                    ? 'border-[#3F51B5]/35 bg-white shadow-sm dark:border-[#8FA0FF]/35 dark:bg-[#161926]'
                    : 'border-[#E3E5F2] bg-white/80 hover:border-[#C5CAE6] dark:border-[#242738] dark:bg-[#131622]/90 dark:hover:border-[#343952]'
                } ${visible ? 'is-visible' : ''}`}
              >
                <button
                  type="button"
                  onClick={() => setOpenIndex(isOpen ? -1 : idx)}
                  aria-expanded={isOpen}
                  className="flex w-full items-center justify-between gap-4 px-5 py-4 text-left sm:px-6 sm:py-5"
                >
                  <span className="font-display text-[15px] font-bold text-[#1A1B22] sm:text-base dark:text-white">
                    {item.question}
                  </span>
                  <ChevronDown
                    className={`h-5 w-5 shrink-0 text-[#5B5D6E] transition-transform duration-300 dark:text-[#989DB3] ${
                      isOpen ? 'rotate-180 text-[#1E3A8A] dark:text-[#BAC3FF]' : ''
                    }`}
                  />
                </button>
                <div
                  className={`grid transition-all duration-300 ease-out ${
                    isOpen ? 'grid-rows-[1fr] opacity-100' : 'grid-rows-[0fr] opacity-0'
                  }`}
                >
                  <div className="overflow-hidden">
                    <p className="px-5 pb-5 text-sm leading-relaxed text-[#454652] sm:px-6 dark:text-[#B0B5CC]">
                      {item.answer}
                    </p>
                  </div>
                </div>
              </div>
            )
          })}
        </div>
      </div>
    </section>
  )
}
