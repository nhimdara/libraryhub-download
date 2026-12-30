import { Download, Mail, MessageSquare, ShieldCheck } from 'lucide-react'
import { APP_INFO } from '../data/appConfig'

export function ContactFooter({ onDownload }) {
  return (
    <footer className="border-t border-[#E3E5F2] bg-white pt-16 pb-10 dark:border-[#1E2130] dark:bg-[#0B0D14]">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        {/* Contact Strip */}
        <div
          id="contact"
          className="mb-14 flex flex-col items-start justify-between gap-6 rounded-3xl border border-[#E3E5F2] bg-[#F7F8FC] p-7 sm:flex-row sm:items-center sm:p-9 dark:border-[#222536] dark:bg-[#131622]"
        >
          <div className="max-w-lg">
            <h2 className="font-display text-2xl font-extrabold text-[#12141E] dark:text-white">
              Need help installing {APP_INFO.name}?
            </h2>
            <p className="mt-2 text-sm leading-relaxed text-[#454652] dark:text-[#AEB2C9]">
              Reach out if you run into download issues, server configuration questions, or want to
              report feedback on version {APP_INFO.versionName}.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-3">
            <a
              href={`mailto:${APP_INFO.contactEmail}`}
              className="inline-flex items-center gap-2 rounded-xl border border-[#D4D8E8] bg-white px-5 py-3 text-sm font-semibold text-[#1A1B22] transition hover:border-[#3F51B5]/40 hover:text-[#1E3A8A] dark:border-[#2C3046] dark:bg-[#1A1E2E] dark:text-white dark:hover:border-[#8FA0FF]/45"
            >
              <Mail className="h-4 w-4 text-[#3F51B5] dark:text-[#98A6FF]" />
              <span>{APP_INFO.contactEmail}</span>
            </a>

            <button
              type="button"
              onClick={onDownload}
              className="inline-flex items-center gap-2 rounded-xl bg-gradient-to-r from-[#1E3A8A] to-[#0D9488] px-5 py-3 text-sm font-semibold text-white shadow-sm transition hover:-translate-y-0.5 hover:shadow-md"
            >
              <Download className="h-4 w-4" />
              <span>Download APK</span>
            </button>
          </div>
        </div>

        {/* Footer columns */}
        <div className="flex flex-col justify-between gap-8 border-b border-[#E8EAF4] pb-10 md:flex-row dark:border-[#1E2130]">
          <div className="max-w-sm">
            <div className="flex items-center gap-2.5">
              <img
                src={APP_INFO.logoSrc}
                alt="LibraryHub logo"
                width={34}
                height={34}
                className="h-8.5 w-8.5 rounded-xl"
              />
              <span className="font-display text-lg font-extrabold text-[#1A1B22] dark:text-white">
                {APP_INFO.name}
              </span>
            </div>
            <p className="mt-3 text-sm leading-relaxed text-[#5B5D6E] dark:text-[#989DB3]">
              Official Android distribution page for {APP_INFO.name} v{APP_INFO.versionName}. Built
              for fast, safe discovery and borrowing across desktop and mobile.
            </p>
            <div className="mt-4 inline-flex items-center gap-1.5 rounded-full bg-[#3F51B5]/8 px-3 py-1 font-mono text-[11px] font-medium text-[#1E3A8A] dark:bg-[#8FA0FF]/12 dark:text-[#BAC3FF]">
              <ShieldCheck className="h-3.5 w-3.5 text-[#0D9488] dark:text-[#2DD4BF]" />
              <span>Release build only · {APP_INFO.fileSizeLabel}</span>
            </div>
          </div>

          <div className="grid grid-cols-2 gap-10 sm:gap-16">
            <div>
              <h3 className="font-display text-xs font-bold uppercase tracking-wider text-[#6B6C7B] dark:text-[#8E93AB]">
                Explore
              </h3>
              <ul className="mt-3.5 space-y-2.5 text-sm text-[#454652] dark:text-[#B5B9CF]">
                <li><a href="#features" className="hover:text-[#1E3A8A] dark:hover:text-white">Features</a></li>
                <li><a href="#screenshots" className="hover:text-[#1E3A8A] dark:hover:text-white">Screenshots</a></li>
                <li><a href="#download" className="hover:text-[#1E3A8A] dark:hover:text-white">Download APK</a></li>
                <li><a href="#install" className="hover:text-[#1E3A8A] dark:hover:text-white">Install Guide</a></li>
              </ul>
            </div>

            <div>
              <h3 className="font-display text-xs font-bold uppercase tracking-wider text-[#6B6C7B] dark:text-[#8E93AB]">
                Support
              </h3>
              <ul className="mt-3.5 space-y-2.5 text-sm text-[#454652] dark:text-[#B5B9CF]">
                <li><a href="#faq" className="hover:text-[#1E3A8A] dark:hover:text-white">FAQ</a></li>
                <li>
                  <a href={`mailto:${APP_INFO.contactEmail}`} className="inline-flex items-center gap-1.5 hover:text-[#1E3A8A] dark:hover:text-white">
                    <MessageSquare className="h-3.5 w-3.5" />
                    Contact
                  </a>
                </li>
                <li>
                  <a
                    href={APP_INFO.apkPath}
                    download={APP_INFO.apkFileName}
                    className="hover:text-[#1E3A8A] dark:hover:text-white"
                  >
                    Direct APK Link
                  </a>
                </li>
              </ul>
            </div>
          </div>
        </div>

        {/* Bottom Copyright */}
        <div className="mt-7 flex flex-col items-center justify-between gap-3 text-xs text-[#6B6C7B] sm:flex-row dark:text-[#8E93AB]">
          <p>© {APP_INFO.copyrightYear} {APP_INFO.name}. All rights reserved.</p>
          <p className="font-mono text-[11px]">
            {APP_INFO.packageName} · v{APP_INFO.versionName}
          </p>
        </div>
      </div>
    </footer>
  )
}
