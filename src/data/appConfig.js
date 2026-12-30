export const APP_INFO = {
  name: 'LibraryHub',
  tagline: 'Your library, beautifully in your pocket.',
  shortDescription:
    'Discover books, read digital previews in-app, track every loan on time, scan barcodes effortlessly, and get personalized recommendations from an AI reading assistant.',
  packageName: 'com.example.book_library_interface',
  versionName: '1.0.0',
  versionCode: 1,
  releaseDate: 'December 30, 2026',
  apkPath: 'https://github.com/nhimdara/libraryhub-download/releases/download/v1.0.0/LibraryHub-v1.0.0.apk',
  apkFileName: 'LibraryHub-v1.0.0.apk',
  fileSizeBytes: 76505103,
  fileSizeLabel: '73.0 MB',
  fileSizeExact: '76,505,103 bytes',
  minAndroid: 'Android 7.0 (API 24)',
  targetAndroid: 'Android 16 (API 36)',
  compatibilityLabel: 'Android 7.0 – 16',
  abis: ['arm64-v8a', 'armeabi-v7a', 'x86_64'],
  permissions: ['Internet', 'Camera (barcode scan)', 'Network State'],
  sha256: '77918d06e9417c9f745c65ae4b697cd51bf468d49778fd4ea906666b52c57037',
  logoSrc: '/images/libraryhub-logo.svg',
  iconSrc: '/images/icon-192.png',
  contactEmail: 'support@libraryhub.app',
  githubUrl: 'https://github.com/nhimdara/libraryhub-download',
  copyrightYear: 2026,
}

export const FEATURES = [
  {
    id: 'catalog',
    icon: 'BookOpen',
    accent: 'indigo',
    title: 'Instant Book Catalog',
    description:
      'Search thousands of titles by name, author, or ISBN. Filter by category chips and sort by newest, most popular, or A–Z.',
  },
  {
    id: 'reader',
    icon: 'BookMarked',
    accent: 'blue',
    title: 'In-App Digital Reader',
    description:
      'Preview and read digital books directly inside LibraryHub with smooth zoom controls and one-tap page bookmarks.',
  },
  {
    id: 'ai',
    icon: 'Sparkles',
    accent: 'teal',
    title: 'AI Reading Assistant',
    description:
      'Chat with Live AI or Smart Catalog mode to get tailored book suggestions shaped around your personal reading profile.',
  },
  {
    id: 'loans',
    icon: 'Clock',
    accent: 'indigo',
    title: 'Smart Loan Tracking',
    description:
      'Keep active, overdue, and returned loans organized with clear due-date countdowns, barcode labels, and timely reminders.',
  },
  {
    id: 'scanner',
    icon: 'ScanBarcode',
    accent: 'teal',
    title: 'Barcode Circulation Scanner',
    description:
      'Fast camera-based borrow and return scanning for librarians with torch toggle and manual barcode lookup fallback.',
  },
  {
    id: 'roles',
    icon: 'ShieldCheck',
    accent: 'blue',
    title: 'Roles, Reading Lists & Themes',
    description:
      'Tailored workspaces for Members, Librarians, and Admins, complete with saved favorites and crisp light & dark modes.',
  },
]

export const ROLES = [
  {
    name: 'Members',
    detail: 'Search books, read previews, track loans, save favorites, and ask the AI assistant.',
  },
  {
    name: 'Librarians',
    detail: 'Scan barcodes to issue or return copies, manage inventory, and monitor overdue books.',
  },
  {
    name: 'Admins',
    detail: 'Oversee users, roles & permissions, categories, catalog records, and circulation stats.',
  },
]

export const SCREENSHOTS = [
  {
    id: 'home',
    title: 'Home Dashboard',
    subtitle: 'Featured picks, quick search & reminders',
    description:
      'Start every session with a personalized greeting, instant catalog search, highlighted featured pick, and quick access to reminders and popular shelves.',
  },
  {
    id: 'catalog',
    title: 'Book Catalog',
    subtitle: 'Filter by category, sort & check availability',
    description:
      'Browse your library collection cleanly with real-time availability badges, category chips, and sorting by Newest Added, Most Popular, or Title (A–Z).',
  },
  {
    id: 'ai',
    title: 'AI Assistant',
    subtitle: 'Live AI chat & tailored recommendations',
    description:
      'Ask natural-language questions about what to read next. Switch between Live AI chat and Smart Catalog recommendations customized to your reading profile.',
  },
  {
    id: 'loans',
    title: 'My Loans',
    subtitle: 'Active, overdue & returned tracking',
    description:
      'Never miss a return date again. Review active loans with clear day countdowns, copy barcode tags, overdue alerts, and complete return history.',
  },
  {
    id: 'scanner',
    title: 'Barcode Scanner',
    subtitle: 'Fast borrow & return circulation',
    description:
      'Built for staff speed: switch cleanly between Borrow and Return modes, scan book barcodes with torch support, or type a copy code manually.',
  },
]

export const INSTALL_STEPS = [
  {
    step: 1,
    icon: 'Download',
    title: 'Download',
    description:
      'Tap the Download APK button on this page to save LibraryHub-v1.0.0.apk directly to your Android phone.',
    tip: 'Works in Chrome, Firefox, Edge, and Samsung Internet.',
  },
  {
    step: 2,
    icon: 'FolderOpen',
    title: 'Install',
    description:
      'When the download finishes, tap the notification or open your Files / Downloads app and select the APK file.',
    tip: 'File name: LibraryHub-v1.0.0.apk (73.0 MB)',
  },
  {
    step: 3,
    icon: 'ShieldCheck',
    title: 'Allow Installation',
    description:
      'If Android asks for permission, toggle on "Allow from this source" for your browser, go back, and tap Install.',
    tip: 'You can turn this setting off again right after installing.',
  },
]

export const FAQS = [
  {
    question: 'Is LibraryHub free and safe to download?',
    answer:
      'Yes. LibraryHub is free to download directly from this page as the official release build (app-release.apk). It only requests standard permissions needed for library features: Internet access, Network State, and Camera (used solely for scanning book barcodes).',
  },
  {
    question: 'Why does Android ask to "Allow installation from this source"?',
    answer:
      'Whenever you install an app outside the Google Play Store using an APK file, Android asks for your explicit confirmation as a built-in safety feature. A website cannot silently install an app on your phone—you always stay in full control.',
  },
  {
    question: 'Which Android devices are supported?',
    answer:
      'LibraryHub supports Android 7.0 (Nougat, API 24) through Android 16 (API 36). The universal APK includes arm64-v8a, armeabi-v7a, and x86_64 binaries so it runs smoothly on modern smartphones, tablets, older Android devices, and emulators.',
  },
  {
    question: 'How can I verify that the APK file is genuine?',
    answer:
      'Compare the downloaded file’s SHA-256 checksum against the official hash listed in the Download section above. On Linux/macOS run `sha256sum LibraryHub-v1.0.0.apk`; on Windows PowerShell run `Get-FileHash LibraryHub-v1.0.0.apk`.',
  },
  {
    question: 'What if my download stops or fails on a mobile browser?',
    answer:
      'Use the "Direct link" button beneath the main Download APK button to let your browser handle the file download natively. Make sure you have at least 150 MB of free storage space for downloading and unpacking the app.',
  },
  {
    question: 'Does LibraryHub require a library server connection?',
    answer:
      'Yes, LibraryHub connects to your configured library backend over the internet to sync catalogs, user accounts, loans, and AI recommendations. You can update the server URL anytime inside the app’s Settings screen.',
  },
  {
    question: 'How do I update LibraryHub when a newer version is released?',
    answer:
      'Return to this page and download the latest APK version. Open it and tap Update—Android will install the new version over the existing one while keeping your saved preferences and session.',
  },
]
