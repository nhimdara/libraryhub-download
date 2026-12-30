import { AlertCircle, CheckCircle2, Download, X } from 'lucide-react'
import { APP_INFO } from '../data/appConfig'
import { formatBytes } from '../hooks/useApkDownload'

export function DownloadToast({
  visible,
  status,
  progress,
  loadedBytes,
  totalBytes,
  errorMessage,
  onCancel,
  onDismiss,
  onDirectFallback,
}) {
  if (!visible) return null

  return (
    <div
      role="status"
      aria-live="polite"
      className="fixed bottom-4 left-4 right-4 z-50 mx-auto max-w-md sm:left-auto sm:right-6 sm:bottom-6 sm:mx-0 sm:w-[390px]"
    >
      <div className="rounded-2xl border border-[#DCE0EE] bg-white/95 p-4 shadow-2xl shadow-[#1E3A8A]/12 backdrop-blur-xl dark:border-[#2E3247] dark:bg-[#171A26]/95">
        <div className="flex items-start gap-3">
          <div
            className={`mt-0.5 flex h-9 w-9 shrink-0 items-center justify-center rounded-xl ${
              status === 'completed' || status === 'fallback'
                ? 'bg-emerald-500/12 text-emerald-600 dark:text-emerald-400'
                : status === 'error'
                  ? 'bg-rose-500/12 text-rose-600 dark:text-rose-400'
                  : 'bg-[#3F51B5]/12 text-[#3F51B5] dark:text-[#98A6FF]'
            }`}
          >
            {status === 'completed' || status === 'fallback' ? (
              <CheckCircle2 className="h-5 w-5" />
            ) : status === 'error' ? (
              <AlertCircle className="h-5 w-5" />
            ) : (
              <Download className="h-5 w-5 animate-bounce" />
            )}
          </div>

          <div className="min-w-0 flex-1">
            <div className="flex items-start justify-between gap-2">
              <p className="font-display text-sm font-bold text-[#1A1B22] dark:text-white">
                {status === 'downloading' && `Downloading ${APP_INFO.name}…`}
                {status === 'completed' && 'Download complete!'}
                {status === 'fallback' && 'Download started!'}
                {status === 'error' && 'Download interrupted'}
              </p>
              <button
                type="button"
                onClick={status === 'downloading' ? onCancel : onDismiss}
                aria-label={status === 'downloading' ? 'Cancel download' : 'Close notification'}
                className="rounded-lg p-1 text-[#6B6C7B] transition-colors hover:bg-black/5 hover:text-[#1A1B22] dark:text-[#989DB3] dark:hover:bg-white/10 dark:hover:text-white"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            {status === 'downloading' && (
              <>
                <div className="mt-1.5 flex items-center justify-between font-mono text-[11px] text-[#5B5D6E] dark:text-[#A5A9C0]">
                  <span>
                    {formatBytes(loadedBytes)} / {formatBytes(totalBytes)}
                  </span>
                  <span className="font-semibold text-[#1E3A8A] dark:text-[#98A6FF]">{progress}%</span>
                </div>
                <div className="mt-2 h-2 w-full overflow-hidden rounded-full bg-[#E8EAF5] dark:bg-[#25293B]">
                  <div
                    className="progress-shimmer h-full rounded-full bg-gradient-to-r from-[#1E3A8A] via-[#3B82F6] to-[#0D9488] transition-all duration-150"
                    style={{ width: `${Math.max(4, progress)}%` }}
                  />
                </div>
                <div className="mt-2 flex items-center justify-between">
                  <span className="text-[11px] text-[#6B6C7B] dark:text-[#989DB3]">
                    {APP_INFO.apkFileName}
                  </span>
                  <button
                    type="button"
                    onClick={onCancel}
                    className="text-[11px] font-semibold text-rose-600 hover:underline dark:text-rose-400"
                  >
                    Cancel
                  </button>
                </div>
              </>
            )}

            {(status === 'completed' || status === 'fallback') && (
              <p className="mt-1 text-xs leading-relaxed text-[#454652] dark:text-[#B5B9CF]">
                <span className="font-mono font-medium">{APP_INFO.apkFileName}</span> is saved to your device.
                Open it from your <strong>Downloads</strong> folder or notification bar to install.
              </p>
            )}

            {status === 'error' && (
              <div className="mt-1 space-y-2">
                <p className="text-xs text-[#454652] dark:text-[#B5B9CF]">{errorMessage}</p>
                <button
                  type="button"
                  onClick={onDirectFallback}
                  className="text-xs font-semibold text-[#1E3A8A] underline underline-offset-2 dark:text-[#8FA0FF]"
                >
                  Use direct APK link instead
                </button>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  )
}
