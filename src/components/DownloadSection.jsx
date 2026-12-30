import {
  Calendar,
  Check,
  CheckCircle2,
  Copy,
  Cpu,
  Download,
  ExternalLink,
  HardDrive,
  Link2,
  Package,
  QrCode,
  ShieldCheck,
  Smartphone,
} from 'lucide-react'
import { QRCodeSVG } from 'qrcode.react'
import { useEffect, useState } from 'react'
import { APP_INFO } from '../data/appConfig'
import { formatBytes } from '../hooks/useApkDownload'
import { useReveal } from '../hooks/useReveal'

export function DownloadSection({
  downloadStatus,
  downloadProgress,
  loadedBytes,
  totalBytes,
  downloadCount,
  onDownload,
  onDirectFallback,
  onCancel,
}) {
  const { ref, visible } = useReveal()
  const isExternalApk = /^https?:\/\//i.test(APP_INFO.apkPath)
  const [isLocalhost] = useState(() =>
    typeof window !== 'undefined' && !isExternalApk
      ? /^(localhost|127\.0\.0\.1|\[?::1\]?)$/.test(window.location.hostname)
      : false
  )
  const [lanAddresses, setLanAddresses] = useState([])
  const [selectedHost, setSelectedHost] = useState('')
  const [customUrl, setCustomUrl] = useState('')
  const [editingQr, setEditingQr] = useState(false)
  const [copiedSha, setCopiedSha] = useState(false)
  const [copiedUrl, setCopiedUrl] = useState(false)

  useEffect(() => {
    if (!isLocalhost) return
    let active = true
    fetch('/__lan-info', { cache: 'no-store' })
      .then((res) => (res.ok ? res.json() : null))
      .then((data) => {
        if (!active || !data?.addresses?.length) return
        setLanAddresses(data.addresses)
        setSelectedHost(data.addresses[0].address)
      })
      .catch(() => {})
    return () => {
      active = false
    }
  }, [isLocalhost])

  const defaultOrigin = typeof window !== 'undefined' ? window.location.origin : ''
  const portSuffix =
    typeof window !== 'undefined' && window.location.port ? `:${window.location.port}` : ''
  const protocol = typeof window !== 'undefined' ? window.location.protocol : 'http:'

  const absoluteUrl =
    customUrl.trim() ||
    (isExternalApk
      ? APP_INFO.apkPath
      : isLocalhost && selectedHost
        ? `${protocol}//${selectedHost}${portSuffix}${APP_INFO.apkPath}`
        : `${defaultOrigin}${APP_INFO.apkPath}`)

  const copyText = async (text, setter) => {
    try {
      await navigator.clipboard.writeText(text)
      setter(true)
      window.setTimeout(() => setter(false), 2200)
    } catch {
      // Fallback ignored cleanly
    }
  }

  const isDownloading = downloadStatus === 'downloading'
  const isDone = downloadStatus === 'completed' || downloadStatus === 'fallback'

  const specs = [
    { icon: Package, label: 'Version', value: `v${APP_INFO.versionName} (Build ${APP_INFO.versionCode})` },
    { icon: HardDrive, label: 'File Size', value: APP_INFO.fileSizeLabel },
    { icon: Smartphone, label: 'Android Support', value: 'Android 7.0 – 16' },
    { icon: Cpu, label: 'Architectures', value: APP_INFO.abis.join(' · ') },
    { icon: Calendar, label: 'Released', value: APP_INFO.releaseDate },
    { icon: ShieldCheck, label: 'Permissions', value: 'Internet · Camera' },
  ]

  return (
    <section id="download" ref={ref} className="relative py-20 sm:py-24">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div
          className={`reveal relative overflow-hidden rounded-[2rem] border border-[#D9DFEF] bg-gradient-to-br from-[#162D73] via-[#1E3A8A] to-[#0D6B63] p-6 text-white shadow-2xl shadow-[#1E3A8A]/20 sm:p-10 lg:p-12 dark:border-[#2B3760] ${
            visible ? 'is-visible' : ''
          }`}
        >
          {/* Ambient glow shapes */}
          <div className="pointer-events-none absolute -left-24 -top-24 h-72 w-72 rounded-full bg-[#3B82F6]/30 blur-3xl" />
          <div className="pointer-events-none absolute -bottom-24 -right-24 h-72 w-72 rounded-full bg-[#2DD4BF]/25 blur-3xl" />

          <div className="relative grid gap-10 lg:grid-cols-12 lg:items-center">
            {/* Left: Info & CTA */}
            <div className="min-w-0 lg:col-span-8">
              <div className="flex flex-wrap items-center gap-3">
                <img
                  src={APP_INFO.logoSrc}
                  alt="LibraryHub logo"
                  width={56}
                  height={56}
                  className="h-14 w-14 rounded-2xl shadow-lg ring-1 ring-white/20"
                />
                <div>
                  <span className="inline-flex items-center gap-1.5 rounded-full bg-white/15 px-3 py-0.5 text-[11px] font-bold uppercase tracking-wider text-[#A7F3D0]">
                    Production Release APK
                  </span>
                  <h2 className="mt-1 font-display text-3xl font-extrabold tracking-tight sm:text-4xl">
                    Download {APP_INFO.name}
                  </h2>
                </div>
              </div>

              <p className="mt-4 max-w-2xl text-sm leading-relaxed text-white/85 sm:text-base">
                Get the official signed Android package directly from our server. Universal build
                compatible with phones, tablets, and emulators running Android 7.0 or newer.
              </p>

              {/* Spec Grid */}
              <div className="mt-7 grid grid-cols-2 gap-2.5 sm:grid-cols-3 sm:gap-3">
                {specs.map(({ icon: Icon, label, value }) => (
                  <div
                    key={label}
                    className="min-w-0 rounded-2xl border border-white/12 bg-white/8 px-3 py-2.5 backdrop-blur-sm sm:px-3.5 sm:py-3"
                  >
                    <div className="flex items-center gap-1.5 text-[11px] font-medium text-white/65">
                      <Icon className="h-3.5 w-3.5 shrink-0 text-[#5EEAD4]" />
                      <span className="truncate">{label}</span>
                    </div>
                    <p className="mt-1 break-words text-[11.5px] font-bold leading-snug text-white sm:text-[13px]">
                      {value}
                    </p>
                  </div>
                ))}
              </div>

              {/* Download Button + Live Progress */}
              <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:items-center">
                <button
                  type="button"
                  onClick={onDownload}
                  disabled={isDownloading}
                  className="group inline-flex items-center justify-center gap-3 rounded-2xl bg-white px-8 py-4 text-base font-extrabold text-[#1E3A8A] shadow-xl shadow-black/20 transition-all hover:-translate-y-0.5 hover:bg-[#F0F5FF] active:translate-y-0 disabled:cursor-wait"
                >
                  <Download className={`h-5 w-5 ${isDownloading ? 'animate-bounce' : 'transition-transform group-hover:translate-y-0.5'}`} />
                  <span>
                    {isDownloading
                      ? `Downloading ${downloadProgress}%…`
                      : `Download APK (${APP_INFO.fileSizeLabel})`}
                  </span>
                </button>

                <a
                  href={APP_INFO.apkPath}
                  download={APP_INFO.apkFileName}
                  onClick={(e) => {
                    e.preventDefault()
                    onDirectFallback()
                  }}
                  className="inline-flex items-center justify-center gap-2 rounded-2xl border border-white/25 bg-white/10 px-5 py-4 text-sm font-semibold text-white backdrop-blur-sm transition hover:bg-white/18"
                >
                  <ExternalLink className="h-4 w-4" />
                  <span>Direct Link</span>
                </a>
              </div>

              {/* Inline Progress Bar */}
              {isDownloading && (
                <div className="mt-4 max-w-xl rounded-2xl border border-white/15 bg-black/20 p-4">
                  <div className="flex items-center justify-between font-mono text-xs text-white/90">
                    <span>
                      {formatBytes(loadedBytes)} / {formatBytes(totalBytes)}
                    </span>
                    <div className="flex items-center gap-3">
                      <span className="font-bold text-[#5EEAD4]">{downloadProgress}%</span>
                      <button
                        type="button"
                        onClick={onCancel}
                        className="text-white/75 underline hover:text-white"
                      >
                        Cancel
                      </button>
                    </div>
                  </div>
                  <div className="mt-2 h-2.5 w-full overflow-hidden rounded-full bg-white/15">
                    <div
                      className="progress-shimmer h-full rounded-full bg-gradient-to-r from-[#60A5FA] via-[#2DD4BF] to-[#60A5FA] transition-all duration-150"
                      style={{ width: `${Math.max(4, downloadProgress)}%` }}
                    />
                  </div>
                </div>
              )}

              {/* Confirmation Banner */}
              {isDone && (
                <div className="mt-4 flex max-w-xl items-start gap-2.5 rounded-2xl border border-emerald-300/35 bg-emerald-500/20 px-4 py-3 text-xs leading-relaxed text-emerald-50">
                  <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-emerald-300" />
                  <span>
                    <strong>Download ready!</strong> Saved as{' '}
                    <code className="rounded bg-black/20 px-1.5 py-0.5 font-mono">
                      {APP_INFO.apkFileName}
                    </code>
                    . Open it from your Android notification bar or Downloads app to install.
                  </span>
                </div>
              )}

              {/* SHA-256 + Session Download Counter */}
              <div className="mt-6 flex min-w-0 flex-col gap-3 border-t border-white/12 pt-5 sm:flex-row sm:items-center sm:justify-between">
                <div className="flex min-w-0 max-w-full items-center gap-2">
                  <span className="shrink-0 font-mono text-[11px] font-semibold uppercase text-white/60">
                    SHA-256
                  </span>
                  <code className="min-w-0 flex-1 truncate rounded-lg bg-black/22 px-2.5 py-1 font-mono text-[11px] text-white/85 sm:flex-none">
                    {APP_INFO.sha256.slice(0, 14)}…{APP_INFO.sha256.slice(-8)}
                  </code>
                  <button
                    type="button"
                    onClick={() => copyText(APP_INFO.sha256, setCopiedSha)}
                    className="inline-flex shrink-0 items-center gap-1 rounded-lg bg-white/12 px-2.5 py-1 text-[11px] font-semibold text-white transition hover:bg-white/20"
                  >
                    {copiedSha ? <Check className="h-3 w-3 text-[#5EEAD4]" /> : <Copy className="h-3 w-3" />}
                    {copiedSha ? 'Copied' : 'Copy'}
                  </button>
                </div>

                <div className="inline-flex shrink-0 items-center gap-2 text-xs text-white/80">
                  <span className="h-2 w-2 rounded-full bg-[#2DD4BF]" />
                  <span>
                    <strong className="font-mono text-white">{downloadCount}</strong>{' '}
                    {downloadCount === 1 ? 'download' : 'downloads'} on this browser
                  </span>
                </div>
              </div>
            </div>

            {/* Right: QR Code Card */}
            <div className="flex min-w-0 flex-col items-center lg:col-span-4">
              <div className="flex w-full max-w-[270px] flex-col items-center rounded-3xl bg-white p-5 text-center text-[#1A1B22] shadow-2xl shadow-black/25">
                <div className="mb-3 flex items-center gap-1.5 text-xs font-bold text-[#1E3A8A]">
                  <QrCode className="h-4 w-4" />
                  <span>Scan with your phone</span>
                </div>

                <div className="rounded-2xl border border-[#E3E5F2] bg-white p-3">
                  <QRCodeSVG
                    value={absoluteUrl}
                    size={168}
                    level="M"
                    fgColor="#122156"
                    bgColor="#FFFFFF"
                    title="QR code linking to LibraryHub APK download"
                  />
                </div>

                <p className="mt-3 text-xs leading-snug text-[#454652]">
                  Point your Android camera to download{' '}
                  <span className="font-semibold text-[#1A1B22]">{APP_INFO.apkFileName}</span>
                </p>

                {isLocalhost && (
                  <div className="mt-2.5 w-full rounded-xl border border-[#DCE0EE] bg-[#F5F7FD] p-2.5 text-left text-[10.5px] leading-snug text-[#3F496B]">
                    {selectedHost || customUrl.trim() ? (
                      <>
                        <p className="font-semibold text-emerald-700">
                          LAN QR ready — use same Wi-Fi
                        </p>
                        <p className="mt-0.5 break-all font-mono text-[10px] text-[#454652]">
                          {absoluteUrl}
                        </p>
                      </>
                    ) : (
                      <p className="text-amber-800">
                        Phones can’t reach <code>localhost</code>. Open via your computer’s Wi-Fi IP
                        or set it below.
                      </p>
                    )}

                    {lanAddresses.length > 1 && !customUrl.trim() && (
                      <select
                        value={selectedHost}
                        onChange={(e) => setSelectedHost(e.target.value)}
                        aria-label="Select LAN IP address"
                        className="mt-1.5 w-full rounded-lg border border-[#D4D8E8] bg-white px-2 py-1 font-mono text-[10px] text-[#1A1B22]"
                      >
                        {lanAddresses.map((entry) => (
                          <option key={entry.address} value={entry.address}>
                            {entry.address} ({entry.name})
                          </option>
                        ))}
                      </select>
                    )}

                    <button
                      type="button"
                      onClick={() => setEditingQr((v) => !v)}
                      className="mt-1.5 font-semibold text-[#1E3A8A] underline underline-offset-2"
                    >
                      {editingQr ? 'Hide custom URL' : 'Change QR URL'}
                    </button>

                    {editingQr && (
                      <input
                        type="url"
                        value={customUrl}
                        onChange={(e) => setCustomUrl(e.target.value)}
                        placeholder={`http://192.168.x.x${portSuffix}${APP_INFO.apkPath}`}
                        className="mt-1.5 w-full rounded-lg border border-[#D4D8E8] bg-white px-2 py-1.5 font-mono text-[10px] text-[#1A1B22] placeholder:text-[#8E93AB]"
                      />
                    )}
                  </div>
                )}

                <button
                  type="button"
                  onClick={() => copyText(absoluteUrl, setCopiedUrl)}
                  className="mt-3 inline-flex w-full items-center justify-center gap-1.5 rounded-xl border border-[#DCE0EE] bg-[#F5F7FD] px-3 py-2 text-xs font-semibold text-[#1E3A8A] transition hover:bg-[#E8EDFA]"
                >
                  {copiedUrl ? <Check className="h-3.5 w-3.5 text-emerald-600" /> : <Link2 className="h-3.5 w-3.5" />}
                  {copiedUrl ? 'Download link copied!' : 'Copy download link'}
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
