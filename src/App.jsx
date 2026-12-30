import { useEffect, useState } from 'react'
import { ContactFooter } from './components/ContactFooter'
import { DownloadSection } from './components/DownloadSection'
import { DownloadToast } from './components/DownloadToast'
import { FaqSection } from './components/FaqSection'
import { FeaturesSection } from './components/FeaturesSection'
import { HeroSection } from './components/HeroSection'
import { InstallGuideSection } from './components/InstallGuideSection'
import { Navbar } from './components/Navbar'
import { ScreenshotsSection } from './components/ScreenshotsSection'
import { useApkDownload } from './hooks/useApkDownload'

function getInitialTheme() {
  try {
    const saved = window.localStorage.getItem('libraryhub-theme')
    if (saved === 'dark' || saved === 'light') return saved === 'dark'
    return window.matchMedia('(prefers-color-scheme: dark)').matches
  } catch {
    return false
  }
}

export default function App() {
  const [isDark, setIsDark] = useState(getInitialTheme)
  const download = useApkDownload()

  useEffect(() => {
    const root = document.documentElement
    if (isDark) {
      root.classList.add('dark')
    } else {
      root.classList.remove('dark')
    }
    try {
      window.localStorage.setItem('libraryhub-theme', isDark ? 'dark' : 'light')
    } catch {
      // Ignore storage errors
    }
  }, [isDark])

  const handleToggleTheme = () => setIsDark((prev) => !prev)

  return (
    <div className="min-h-screen bg-[#F7F8FC] text-[#1A1B22] transition-colors duration-300 dark:bg-[#0D0F16] dark:text-[#F7F8FC]">
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-50 focus:rounded-xl focus:bg-[#1E3A8A] focus:px-4 focus:py-2 focus:text-sm focus:font-semibold focus:text-white"
      >
        Skip to content
      </a>

      <Navbar
        isDark={isDark}
        onToggleTheme={handleToggleTheme}
        onDownload={download.startDownload}
        isDownloading={download.status === 'downloading'}
      />

      <main id="main-content">
        <HeroSection
          isDark={isDark}
          onDownload={download.startDownload}
          downloadStatus={download.status}
          downloadProgress={download.progress}
          loadedBytes={download.loadedBytes}
          totalBytes={download.totalBytes}
        />

        <FeaturesSection />

        <ScreenshotsSection isDark={isDark} />

        <DownloadSection
          downloadStatus={download.status}
          downloadProgress={download.progress}
          loadedBytes={download.loadedBytes}
          totalBytes={download.totalBytes}
          downloadCount={download.downloadCount}
          onDownload={download.startDownload}
          onDirectFallback={download.startDirectFallback}
          onCancel={download.cancelDownload}
        />

        <InstallGuideSection />

        <FaqSection />
      </main>

      <ContactFooter onDownload={download.startDownload} />

      <DownloadToast
        visible={download.toastVisible}
        status={download.status}
        progress={download.progress}
        loadedBytes={download.loadedBytes}
        totalBytes={download.totalBytes}
        errorMessage={download.errorMessage}
        onCancel={download.cancelDownload}
        onDismiss={download.dismissToast}
        onDirectFallback={download.startDirectFallback}
      />
    </div>
  )
}
