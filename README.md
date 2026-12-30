# LibraryHub — Android App Download & Installation Website

Modern, responsive React + Vite + Tailwind CSS landing page for downloading and installing **LibraryHub** (`com.example.book_library_interface`, v1.0.0) on Android.

## Verified Release APK

- **Hosted on GitHub Releases:** `https://github.com/nhimdara/libraryhub-download/releases/download/v1.0.0/LibraryHub-v1.0.0.apk`
- **Source:** `app-release.apk` (production release only; no debug APK is included)
- **Version:** `1.0.0` (versionCode `1`)
- **Size:** `76,505,103 bytes` (`73.0 MB`)
- **Compatibility:** Android 7.0 (API 24) – Android 16 (API 36)
- **Architectures:** `arm64-v8a`, `armeabi-v7a`, `x86_64`
- **SHA-256:** `77918d06e9417c9f745c65ae4b697cd51bf468d49778fd4ea906666b52c57037`

## Development

```bash
npm install
npm run dev
```

## Production Build

```bash
npm run build
```

## Hosting

Because the **73.0 MB** APK is hosted on **GitHub Releases** (and excluded from Git via `.gitignore`), this repository is tiny and deploys cleanly on both **Vercel** and **Cloudflare Pages**:

- **Vercel:** Import `nhimdara/libraryhub-download` → Framework: `Vite`, Build: `npm run build`, Output: `dist` → Deploy.
- **Cloudflare Pages:** Connect `nhimdara/libraryhub-download` → Framework preset: `Vite`, Build: `npm run build`, Output: `dist` → Deploy.
