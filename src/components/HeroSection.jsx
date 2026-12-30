import { ArrowDown, CheckCircle2, Download, ShieldCheck, Smartphone, Sparkles } from 'lucide-react'
import { APP_INFO } from '../data/appConfig'
import { formatBytes } from '../hooks/useApkDownload'
import { PhoneMockup } from './PhoneMockup'

export function HeroSection({
  isDark,
  onDownload,
  downloadStatus,
  downloadProgress,
  loadedBytes,
  totalBytes,
}) {
  const isDownloading = downloadStatus === 'downloading'

  return (
    <section
      id="top"
      className="hero-mesh relative overflow-hidden pb-16 pt-8 sm:pb-24 sm:pt-12 lg:pb-28 lg:pt-16"
    >
      {/* Subtle architectural dot backdrop */}
      <div className="dot-grid pointer-events-none absolute inset-0 opacity-45 [mask-image:radial-gradient(ellipse_75%_65%_at_50%_40%,black,transparent)]" />

      <div className="relative mx-auto grid max-w-6xl items-center gap-12 px-4 sm:px-6 lg:grid-cols-12 lg:gap-8 lg:px-8">
        {/* Left Copy */}
        <div className="text-center lg:col-span-7 lg:text-left">
          {/* App Badge */}
          <div className="inline-flex items-center gap-2 rounded-full border border-[#3F51B5]/20 bg-white/80 px-3.5 py-1.5 text-xs font-semibold text-[#1E3A8A] shadow-xs backdrop-blur-sm dark:border-[#8FA0FF]/25 dark:bg-[#171A27]/85 dark:text-[#C7D2FE]">
            <span className="flex h-2 w-2 rounded-full bg-[#0D9488]" />
            <span>Official Release · v{APP_INFO.versionName}</span>
            <span className="text-[#9EA3B8]">•</span>
            <span className="font-mono text-[11px]">{APP_INFO.compatibilityLabel}</span>
          </div>

          {/* App Identity Row */}
          <div className="mt-6 flex items-center justify-center gap-3.5 lg:justify-start">
            <img
              src={APP_INFO.logoSrc}
              alt="LibraryHub app icon"
              width={64}
              height={64}
              className="h-14 w-14 rounded-2xl shadow-lg shadow-[#1E3A8A]/20 sm:h-16 sm:w-16"
            />
            <div className="text-left">
              <p className="font-display text-2xl font-extrabold tracking-tight text-[#1A1B22] sm:text-3xl dark:text-white">
                {APP_INFO.name}
              </p>
              <p className="font-mono text-xs text-[#5B5D6E] dark:text-[#9FA5BE]">
                {APP_INFO.packageName}
              </p>
            </div>
          </div>

          {/* Headline */}
          <h1 className="mt-6 font-display text-4xl font-extrabold leading-[1.1] tracking-tight text-[#12141E] sm:text-5xl lg:text-[54px] dark:text-white">
            Your library,{' '}
            <span className="bg-gradient-to-r from-[#1E3A8A] via-[#3B82F6] to-[#0D9488] bg-clip-text text-transparent dark:from-[#93C5FD] dark:via-[#818CF8] dark:to-[#2DD4BF]">
              beautifully
            </span>{' '}
            in your pocket.
          </h1>

          {/* Subtitle */}
          <p className="mx-auto mt-5 max-w-xl text-base leading-relaxed text-[#454652] sm:text-lg lg:mx-0 dark:text-[#B8BCD1]">
            {APP_INFO.shortDescription}
          </p>

          {/* CTA Buttons */}
          <div className="mt-8 flex flex-col items-center justify-center gap-3.5 sm:flex-row lg:justify-start">
            <button
              type="button"
              onClick={onDownload}
              disabled={isDownloading}
              className="group relative inline-flex w-full items-center justify-center gap-2.5 overflow-hidden rounded-2xl bg-gradient-to-r from-[#1E3A8A] via-[#2A4FB8] to-[#3B82F6] px-7 py-4 text-[15px] font-bold text-white shadow-lg shadow-[#1E3A8A]/30 transition-all duration-200 hover:-translate-y-0.5 hover:shadow-xl hover:shadow-[#1E3A8A]/35 active:translate-y-0 disabled:cursor-wait sm:w-auto"
            >
              <Download className={`h-5 w-5 transition-transform group-hover:translate-y-0.5 ${isDownloading ? 'animate-bounce' : ''}`} />
              <span>
                {isDownloading
                  ? `Downloading… ${downloadProgress}% (${formatBytes(loadedBytes)} / ${formatBytes(totalBytes)})`
                  : 'Download for Android'}
              </span>
            </button>

            <a
              href="#features"
              className="inline-flex w-full items-center justify-center gap-2 rounded-2xl border border-[#D4D8E8] bg-white/85 px-7 py-4 text-[15px] font-semibold text-[#1A1B22] shadow-xs backdrop-blur-sm transition-all hover:border-[#3F51B5]/40 hover:bg-white sm:w-auto dark:border-[#2E3247] dark:bg-[#171A26]/85 dark:text-white dark:hover:border-[#8FA0FF]/45 dark:hover:bg-[#1D2030]"
            >
              <span>Learn More</span>
              <ArrowDown className="h-4 w-4 text-[#5B5D6E] dark:text-[#9FA5BE]" />
            </a>
          </div>

          {/* Live confirmation micro-message */}
          {downloadStatus === 'completed' || downloadStatus === 'fallback' ? (
            <p className="mt-3 inline-flex items-center gap-1.5 text-xs font-semibold text-emerald-700 dark:text-emerald-400">
              <CheckCircle2 className="h-4 w-4" />
              APK download triggered! Open {APP_INFO.apkFileName} on your Android device to install.
            </p>
          ) : null}

          {/* Quick Verified Specs */}
          <div className="mt-9 flex flex-wrap items-center justify-center gap-x-6 gap-y-3 text-sm text-[#454652] lg:justify-start dark:text-[#AEB2C9]">
            <div className="inline-flex items-center gap-2">
              <Smartphone className="h-4 w-4 text-[#3F51B5] dark:text-[#93A4FF]" />
              <span>{APP_INFO.fileSizeLabel} APK</span>
            </div>
            <div className="inline-flex items-center gap-2">
              <ShieldCheck className="h-4 w-4 text-[#0D9488] dark:text-[#2DD4BF]" />
              <span>SHA-256 Verified</span>
            </div>
            <div className="inline-flex items-center gap-2">
              <CheckCircle2 className="h-4 w-4 text-[#3F51B5] dark:text-[#93A4FF]" />
              <span>Universal ({APP_INFO.abis.length} ABIs)</span>
            </div>
          </div>
        </div>

        {/* Right Phone Mockup */}
        <div className="relative flex items-center justify-center lg:col-span-5">
          {/* Glow ring behind phone */}
          <div className="pointer-events-none absolute h-[380px] w-[380px] rounded-full bg-gradient-to-tr from-[#3B82F6]/22 via-[#3F51B5]/18 to-[#2DD4BF]/25 blur-3xl dark:from-[#3B82F6]/28 dark:to-[#2DD4BF]/20" />

          <div className="relative">
            <PhoneMockup screen="home" dark={isDark} size="hero" className="animate-float" />

            {/* Floating badge: AI */}
            <div className="animate-float-delayed absolute -left-8 top-20 hidden items-center gap-2 rounded-2xl border border-[#DCE0EE] bg-white/92 px-3.5 py-2.5 shadow-xl shadow-[#1E3A8A]/10 backdrop-blur-md sm:flex dark:border-[#2E3247] dark:bg-[#171A26]/92">
              <div className="flex h-8 w-8 items-center justify-center rounded-xl bg-[#8DF5E4]/60 text-[#006B60] dark:bg-[#0D9488]/25 dark:text-[#2DD4BF]">
                <Sparkles className="h-4 w-4" />
              </div>
              <div className="leading-tight">
                <p className="font-display text-xs font-bold text-[#1A1B22] dark:text-white">
                  AI Assistant
                </p>
                <p className="text-[10.5px] text-[#5B5D6E] dark:text-[#9FA5BE]">
                  Smart Book Picks
                </p>
              </div>
            </div>

            {/* Floating badge: Android */}
            <div className="animate-float absolute -right-6 bottom-24 hidden items-center gap-2 rounded-2xl border border-[#DCE0EE] bg-white/92 px-3.5 py-2.5 shadow-xl shadow-[#1E3A8A]/10 backdrop-blur-md sm:flex dark:border-[#2E3247] dark:bg-[#171A26]/92">
              <div className="flex h-8 w-8 items-center justify-center rounded-xl bg-[#DEE0FF] text-[#1E3A8A] dark:bg-[#273799] dark:text-[#C7D2FE]">
                <ShieldCheck className="h-4 w-4" />
              </div>
              <div className="leading-tight">
                <p className="font-display text-xs font-bold text-[#1A1B22] dark:text-white">
                  Release APK
                </p>
                <p className="font-mono text-[10px] text-[#5B5D6E] dark:text-[#9FA5BE]">
                  v{APP_INFO.versionName} · API 24–36
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
