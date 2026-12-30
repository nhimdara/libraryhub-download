import { useCallback, useEffect, useRef, useState } from 'react'
import { APP_INFO } from '../data/appConfig'

const COUNTER_KEY = 'libraryhub-download-count'

function readStoredCount() {
  try {
    const val = Number.parseInt(window.localStorage.getItem(COUNTER_KEY) || '0', 10)
    return Number.isFinite(val) && val >= 0 ? val : 0
  } catch {
    return 0
  }
}

function writeStoredCount(count) {
  try {
    window.localStorage.setItem(COUNTER_KEY, String(count))
  } catch {
    // Ignore storage errors (private browsing, quota, etc.)
  }
}

export function formatBytes(bytes) {
  if (!Number.isFinite(bytes) || bytes <= 0) return '0 MB'
  return `${(bytes / (1024 * 1024)).toFixed(1)} MB`
}

export function triggerDirectAnchorDownload(url, filename) {
  const a = document.createElement('a')
  a.href = url
  a.download = filename
  a.rel = 'noopener'
  document.body.appendChild(a)
  a.click()
  document.body.removeChild(a)
}

/**
 * Manages real APK downloads with streamed progress when supported,
 * graceful fallback to direct browser download, and local download count tracking.
 */
export function useApkDownload() {
  const [status, setStatus] = useState('idle') // idle | downloading | completed | fallback | error
  const [progress, setProgress] = useState(0) // 0 - 100
  const [loadedBytes, setLoadedBytes] = useState(0)
  const [totalBytes, setTotalBytes] = useState(APP_INFO.fileSizeBytes)
  const [errorMessage, setErrorMessage] = useState('')
  const [downloadCount, setDownloadCount] = useState(() => readStoredCount())
  const [toastVisible, setToastVisible] = useState(false)

  const abortRef = useRef(null)
  const hideTimerRef = useRef(null)

  useEffect(() => {
    return () => {
      if (abortRef.current) abortRef.current.abort()
      if (hideTimerRef.current) window.clearTimeout(hideTimerRef.current)
    }
  }, [])

  const incrementCounter = useCallback(() => {
    setDownloadCount((prev) => {
      const next = prev + 1
      writeStoredCount(next)
      return next
    })
  }, [])

  const scheduleToastDismiss = useCallback((ms = 7500) => {
    if (hideTimerRef.current) window.clearTimeout(hideTimerRef.current)
    hideTimerRef.current = window.setTimeout(() => {
      setToastVisible(false)
    }, ms)
  }, [])

  const dismissToast = useCallback(() => {
    if (hideTimerRef.current) window.clearTimeout(hideTimerRef.current)
    setToastVisible(false)
  }, [])

  const cancelDownload = useCallback(() => {
    if (abortRef.current) {
      abortRef.current.abort()
      abortRef.current = null
    }
    setStatus('idle')
    setProgress(0)
    setLoadedBytes(0)
    setToastVisible(false)
  }, [])

  const startDirectFallback = useCallback(() => {
    triggerDirectAnchorDownload(APP_INFO.apkPath, APP_INFO.apkFileName)
    incrementCounter()
    setStatus('fallback')
    setProgress(100)
    setToastVisible(true)
    scheduleToastDismiss(9000)
  }, [incrementCounter, scheduleToastDismiss])

  const startDownload = useCallback(async () => {
    if (status === 'downloading') return

    setErrorMessage('')
    setProgress(0)
    setLoadedBytes(0)
    setTotalBytes(APP_INFO.fileSizeBytes)
    setStatus('downloading')
    setToastVisible(true)

    if (hideTimerRef.current) window.clearTimeout(hideTimerRef.current)

    // Cross-origin hosts (e.g. GitHub Releases) don't expose CORS headers for fetch() streaming,
    // so hand off directly to the browser's native download manager for full speed & reliability.
    const isCrossOrigin = (() => {
      if (!/^https?:\/\//i.test(APP_INFO.apkPath)) return false
      try {
        return new URL(APP_INFO.apkPath).origin !== window.location.origin
      } catch {
        return false
      }
    })()

    if (
      isCrossOrigin ||
      typeof window.ReadableStream === 'undefined' ||
      typeof window.fetch !== 'function'
    ) {
      startDirectFallback()
      return
    }

    const controller = new AbortController()
    abortRef.current = controller

    try {
      const response = await fetch(APP_INFO.apkPath, {
        signal: controller.signal,
        cache: 'default',
      })

      if (!response.ok) {
        throw new Error(`Server returned ${response.status}`)
      }

      const contentType = response.headers.get('content-type') || ''
      // Guard against SPA HTML fallback masquerading as an APK
      if (contentType.includes('text/html')) {
        throw new Error('APK file was not served correctly (received HTML).')
      }

      const headerLength = Number.parseInt(response.headers.get('content-length') || '0', 10)
      const expectedTotal = headerLength > 0 ? headerLength : APP_INFO.fileSizeBytes
      setTotalBytes(expectedTotal)

      if (!response.body) {
        const blob = await response.blob()
        const url = URL.createObjectURL(blob)
        triggerDirectAnchorDownload(url, APP_INFO.apkFileName)
        window.setTimeout(() => URL.revokeObjectURL(url), 15000)
        setLoadedBytes(blob.size)
        setProgress(100)
        setStatus('completed')
        incrementCounter()
        scheduleToastDismiss(10000)
        return
      }

      const reader = response.body.getReader()
      const chunks = []
      let received = 0

      while (true) {
        const { done, value } = await reader.read()
        if (done) break
        chunks.push(value)
        received += value.byteLength
        setLoadedBytes(received)
        setProgress(Math.min(99, Math.round((received / expectedTotal) * 100)))
      }

      const blob = new Blob(chunks, {
        type: 'application/vnd.android.package-archive',
      })
      const blobUrl = URL.createObjectURL(blob)
      triggerDirectAnchorDownload(blobUrl, APP_INFO.apkFileName)
      window.setTimeout(() => URL.revokeObjectURL(blobUrl), 30000)

      setLoadedBytes(received)
      setTotalBytes(received)
      setProgress(100)
      setStatus('completed')
      incrementCounter()
      scheduleToastDismiss(10000)
    } catch (err) {
      if (err?.name === 'AbortError') {
        return
      }
      setErrorMessage(err?.message || 'Unable to stream APK. Trying direct download…')
      setStatus('error')
      scheduleToastDismiss(10000)
    } finally {
      abortRef.current = null
    }
  }, [status, startDirectFallback, incrementCounter, scheduleToastDismiss])

  return {
    status,
    progress,
    loadedBytes,
    totalBytes,
    errorMessage,
    downloadCount,
    toastVisible,
    startDownload,
    startDirectFallback,
    cancelDownload,
    dismissToast,
  }
}
