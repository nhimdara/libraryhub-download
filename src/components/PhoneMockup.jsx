import {
  AlertTriangle,
  ArrowUpDown,
  Bell,
  BookOpen,
  Bookmark,
  Clock,
  Flashlight,
  Heart,
  Home,
  Keyboard,
  Library,
  Search,
  Send,
  SlidersHorizontal,
  Sparkles,
  User,
} from 'lucide-react'
import { APP_INFO } from '../data/appConfig'

function StatusBar({ dark = false }) {
  const ink = dark ? 'text-white/90' : 'text-[#1A1B22]'
  return (
    <div className={`flex items-center justify-between px-4 pb-1 pt-2.5 text-[9.5px] font-semibold ${ink}`}>
      <span>9:41</span>
      {/* Punch-hole camera */}
      <span className="h-2.5 w-2.5 rounded-full bg-black/90 ring-1 ring-white/10" />
      <div className="flex items-center gap-1">
        <span className="inline-block h-1.5 w-2.5 rounded-[2px] border border-current opacity-85" />
        <span className="text-[8px]">5G</span>
      </div>
    </div>
  )
}

function BottomNav({ active = 'home', dark = false }) {
  const items = [
    { id: 'home', label: 'Home', Icon: Home },
    { id: 'catalog', label: 'Books', Icon: BookOpen },
    { id: 'loans', label: 'Loans', Icon: Library },
    { id: 'ai', label: 'AI', Icon: Sparkles },
    { id: 'profile', label: 'Profile', Icon: User },
  ]
  return (
    <div
      className={`mt-auto grid grid-cols-5 border-t px-1 pb-2.5 pt-1.5 ${
        dark ? 'border-[#2B2D3D] bg-[#161822]' : 'border-[#E5E6F0] bg-white'
      }`}
    >
      {items.map(({ id, label, Icon }) => {
        const isActive = id === active
        return (
          <div key={id} className="flex flex-col items-center gap-0.5">
            <div
              className={`flex h-5 w-9 items-center justify-center rounded-full ${
                isActive
                  ? dark
                    ? 'bg-[#273799] text-[#BAC3FF]'
                    : 'bg-[#DEE0FF] text-[#1E3A8A]'
                  : dark
                    ? 'text-[#8C90A8]'
                    : 'text-[#6B6C7B]'
              }`}
            >
              <Icon className="h-3 w-3" />
            </div>
            <span
              className={`text-[7.5px] font-semibold ${
                isActive
                  ? dark
                    ? 'text-white'
                    : 'text-[#1E3A8A]'
                  : dark
                    ? 'text-[#8C90A8]'
                    : 'text-[#6B6C7B]'
              }`}
            >
              {label}
            </span>
          </div>
        )
      })}
    </div>
  )
}

function BookCover({ title, from, to, accent = 'bg-white/25' }) {
  return (
    <div
      className="relative flex h-[62px] w-[44px] shrink-0 flex-col justify-between overflow-hidden rounded-md p-1.5 shadow-sm"
      style={{ background: `linear-gradient(145deg, ${from}, ${to})` }}
    >
      <div className={`h-1 w-4 rounded-full ${accent}`} />
      <p className="line-clamp-2 text-[6px] font-extrabold leading-[1.15] text-white/95">
        {title}
      </p>
      <div className="h-[1px] w-full bg-white/30" />
    </div>
  )
}

function HomeScreenContent({ dark }) {
  const bg = dark ? 'bg-[#12131A] text-[#F7F8FC]' : 'bg-[#F7F8FC] text-[#1A1B22]'
  const card = dark ? 'bg-[#1A1B22] border-[#2C2E3F]' : 'bg-white border-[#E4E6F0]'
  const muted = dark ? 'text-[#9DA2B8]' : 'text-[#5B5D6E]'

  return (
    <div className={`flex h-full flex-col ${bg}`}>
      <StatusBar dark={dark} />
      <div className="flex flex-1 flex-col gap-2.5 overflow-hidden px-3.5 pt-1">
        {/* Header */}
        <div className="flex items-center gap-2">
          <img
            src={APP_INFO.logoSrc}
            alt=""
            className="h-7 w-7 rounded-lg"
          />
          <div className="min-w-0 flex-1">
            <p className="truncate font-display text-[11px] font-extrabold leading-tight">
              Hello, Reader
            </p>
            <p className={`truncate text-[7.5px] ${muted}`}>What would you like to read today?</p>
          </div>
          <div className={`relative flex h-6 w-6 items-center justify-center rounded-full border ${card}`}>
            <Bell className="h-3 w-3" />
            <span className="absolute -right-0.5 -top-0.5 h-2 w-2 rounded-full bg-rose-500 ring-1 ring-white dark:ring-[#12131A]" />
          </div>
          <div className="flex h-6 w-6 items-center justify-center rounded-full bg-[#DEE0FF] text-[8.5px] font-extrabold text-[#1E3A8A] dark:bg-[#273799] dark:text-white">
            R
          </div>
        </div>

        {/* Search */}
        <div className={`flex items-center gap-2 rounded-xl border px-2.5 py-2 ${card}`}>
          <Search className={`h-3 w-3 shrink-0 ${muted}`} />
          <span className={`flex-1 truncate text-[8.5px] ${muted}`}>Search books, authors, ISBN…</span>
          <SlidersHorizontal className={`h-3 w-3 ${muted}`} />
        </div>

        {/* Featured Hero Banner */}
        <div
          className="relative overflow-hidden rounded-2xl p-3 text-white shadow-md"
          style={{ background: 'linear-gradient(135deg, #1E3A8A 0%, #312E81 100%)' }}
        >
          <div className="absolute -right-5 -top-6 h-20 w-20 rounded-full bg-[#2DD4BF]/20 blur-xl" />
          <div className="flex items-center gap-2.5">
            <div className="min-w-0 flex-1">
              <span className="inline-block rounded-full bg-white/16 px-1.5 py-0.5 text-[6.5px] font-extrabold tracking-wider">
                FEATURED PICK
              </span>
              <p className="mt-1.5 font-display text-[11.5px] font-extrabold leading-tight">
                Clean Architecture
              </p>
              <p className="mt-0.5 text-[7.5px] text-white/80">by Robert C. Martin</p>
              <div className="mt-2 inline-flex items-center gap-1 rounded-lg bg-white px-2 py-1 text-[7.5px] font-bold text-[#1E3A8A]">
                <BookOpen className="h-2.5 w-2.5" />
                Browse Catalog
              </div>
            </div>
            <BookCover title="CLEAN ARCH." from="#0D9488" to="#1E3A8A" />
          </div>
        </div>

        {/* Quick Stats */}
        <div className="grid grid-cols-3 gap-1.5">
          {[
            { label: 'Active Loans', value: '3', tone: 'text-[#3F51B5] dark:text-[#98A6FF]' },
            { label: 'Reading List', value: '12', tone: 'text-rose-500' },
            { label: 'AI Picks', value: 'New', tone: 'text-[#0D9488] dark:text-[#2DD4BF]' },
          ].map((stat) => (
            <div key={stat.label} className={`rounded-xl border px-2 py-1.5 text-center ${card}`}>
              <p className={`font-display text-[10.5px] font-extrabold ${stat.tone}`}>{stat.value}</p>
              <p className={`text-[6.8px] font-medium ${muted}`}>{stat.label}</p>
            </div>
          ))}
        </div>

        {/* Popular Shelf */}
        <div className="mt-0.5">
          <div className="mb-1.5 flex items-center justify-between">
            <p className="font-display text-[9.5px] font-bold">Popular Right Now</p>
            <span className="text-[7.5px] font-semibold text-[#3F51B5] dark:text-[#98A6FF]">See all</span>
          </div>
          <div className="flex gap-2 overflow-hidden">
            {[
              { title: 'DESIGN PATTERNS', author: 'GoF', from: '#3B82F6', to: '#1E3A8A', avail: '4 left' },
              { title: 'ATOMIC HABITS', author: 'J. Clear', from: '#0D9488', to: '#0F766E', avail: '2 left' },
              { title: 'DEEP WORK', author: 'C. Newport', from: '#4F46E5', to: '#312E81', avail: 'Available' },
            ].map((b) => (
              <div key={b.title} className={`flex w-[72px] shrink-0 flex-col rounded-xl border p-1.5 ${card}`}>
                <div
                  className="mb-1.5 flex h-14 w-full items-end rounded-lg p-1.5"
                  style={{ background: `linear-gradient(155deg, ${b.from}, ${b.to})` }}
                >
                  <span className="text-[5.8px] font-extrabold leading-tight text-white">
                    {b.title}
                  </span>
                </div>
                <p className="truncate text-[7px] font-bold">{b.author}</p>
                <span className="mt-0.5 text-[6px] font-semibold text-emerald-600 dark:text-emerald-400">
                  {b.avail}
                </span>
              </div>
            ))}
          </div>
        </div>
      </div>
      <BottomNav active="home" dark={dark} />
    </div>
  )
}

function CatalogScreenContent({ dark }) {
  const bg = dark ? 'bg-[#12131A] text-[#F7F8FC]' : 'bg-[#F7F8FC] text-[#1A1B22]'
  const card = dark ? 'bg-[#1A1B22] border-[#2C2E3F]' : 'bg-white border-[#E4E6F0]'
  const muted = dark ? 'text-[#9DA2B8]' : 'text-[#5B5D6E]'

  const books = [
    {
      title: 'The Pragmatic Programmer',
      author: 'D. Thomas & A. Hunt',
      isbn: '978-0135957059',
      status: 'Available',
      ok: true,
      from: '#2563EB',
      to: '#1E3A8A',
    },
    {
      title: 'Designing Data-Intensive Apps',
      author: 'Martin Kleppmann',
      isbn: '978-1449373320',
      status: 'Available',
      ok: true,
      from: '#0D9488',
      to: '#115E59',
    },
    {
      title: 'Flutter in Action',
      author: 'Eric Windmill',
      isbn: '978-1617296147',
      status: 'Checked Out',
      ok: false,
      from: '#4338CA',
      to: '#312E81',
    },
    {
      title: 'Introduction to Algorithms',
      author: 'Cormen et al.',
      isbn: '978-0262046305',
      status: 'Available',
      ok: true,
      from: '#334155',
      to: '#0F172A',
    },
  ]

  return (
    <div className={`flex h-full flex-col ${bg}`}>
      <StatusBar dark={dark} />
      <div className="flex flex-1 flex-col gap-2 overflow-hidden px-3.5 pt-1">
        <div className="flex items-center justify-between">
          <p className="font-display text-[13px] font-extrabold">Book Catalog</p>
          <div className={`flex items-center gap-1 rounded-lg border px-1.5 py-1 text-[7px] font-semibold ${card}`}>
            <ArrowUpDown className="h-2.5 w-2.5" />
            Popular
          </div>
        </div>

        <div className={`flex items-center gap-2 rounded-xl border px-2.5 py-1.5 ${card}`}>
          <Search className={`h-3 w-3 ${muted}`} />
          <span className={`text-[8px] ${muted}`}>Search title, author, or ISBN…</span>
        </div>

        <div className="flex gap-1.5 overflow-hidden">
          {['All', 'Software', 'Design', 'Science'].map((chip, idx) => (
            <span
              key={chip}
              className={`shrink-0 rounded-full px-2.5 py-1 text-[7.5px] font-semibold ${
                idx === 0
                  ? 'bg-[#3F51B5] text-white'
                  : dark
                    ? 'bg-[#242530] text-[#C5C5D4]'
                    : 'bg-[#EFEDF6] text-[#454652]'
              }`}
            >
              {chip}
            </span>
          ))}
        </div>

        <div className="flex flex-1 flex-col gap-2 overflow-hidden pt-0.5">
          {books.map((book) => (
            <div key={book.isbn} className={`flex items-center gap-2.5 rounded-xl border p-2 ${card}`}>
              <BookCover title={book.title} from={book.from} to={book.to} />
              <div className="min-w-0 flex-1">
                <p className="truncate font-display text-[9px] font-bold">{book.title}</p>
                <p className={`truncate text-[7.5px] ${muted}`}>{book.author}</p>
                <div className="mt-1.5 flex items-center gap-1.5">
                  <span
                    className={`rounded-full px-1.5 py-0.5 text-[6.5px] font-bold ${
                      book.ok
                        ? 'bg-[#C8FFBF] text-[#002204] dark:bg-emerald-500/20 dark:text-emerald-300'
                        : 'bg-[#FFDAD6] text-[#93000E] dark:bg-rose-500/20 dark:text-rose-300'
                    }`}
                  >
                    {book.status}
                  </span>
                  <span className={`font-mono text-[6px] ${muted}`}>{book.isbn.slice(-6)}</span>
                </div>
              </div>
              <Heart className={`h-3 w-3 shrink-0 ${book.ok ? 'text-[#6B6C7B]' : 'fill-rose-500 text-rose-500'}`} />
            </div>
          ))}
        </div>
      </div>
      <BottomNav active="catalog" dark={dark} />
    </div>
  )
}

function AiScreenContent({ dark }) {
  const bg = dark ? 'bg-[#12131A] text-[#F7F8FC]' : 'bg-[#F7F8FC] text-[#1A1B22]'
  const card = dark ? 'bg-[#1A1B22] border-[#2C2E3F]' : 'bg-white border-[#E4E6F0]'
  const bubbleMuted = dark ? 'bg-[#242530] text-[#E5E7F5]' : 'bg-[#EFEDF6] text-[#1A1B22]'

  return (
    <div className={`flex h-full flex-col ${bg}`}>
      <StatusBar dark={dark} />
      <div className="flex flex-1 flex-col gap-2 overflow-hidden px-3.5 pt-1">
        <div className="flex items-center gap-1.5">
          <Sparkles className="h-3.5 w-3.5 text-[#0D9488] dark:text-[#2DD4BF]" />
          <p className="font-display text-[12px] font-extrabold">AI Assistant</p>
          <span className="rounded-full bg-[#8DF5E4] px-1.5 py-0.5 text-[6.5px] font-bold text-[#00201C] dark:bg-[#0D9488]/25 dark:text-[#5EEAD4]">
            Live AI
          </span>
        </div>

        {/* Mode Tabs */}
        <div className={`grid grid-cols-2 rounded-xl p-0.5 text-[7.5px] font-bold ${dark ? 'bg-[#242530]' : 'bg-[#EFEDF6]'}`}>
          <span className={`rounded-lg py-1 text-center ${dark ? 'bg-[#1A1B22] text-white' : 'bg-white text-[#1E3A8A] shadow-xs'}`}>
            Chat
          </span>
          <span className="py-1 text-center opacity-60">Smart Picks</span>
        </div>

        {/* Chat Thread */}
        <div className="flex flex-1 flex-col gap-2 overflow-hidden pt-1">
          <div className="ml-auto max-w-[82%] rounded-2xl rounded-br-sm bg-gradient-to-r from-[#1E3A8A] to-[#3F51B5] px-2.5 py-2 text-[8px] leading-relaxed text-white shadow-xs">
            Recommend a beginner-friendly mobile architecture book available now.
          </div>

          <div className={`max-w-[92%] rounded-2xl rounded-bl-sm px-2.5 py-2 text-[7.8px] leading-relaxed ${bubbleMuted}`}>
            Based on your reading profile, here are two available picks in our catalog:
          </div>

          {/* Recommendation card */}
          <div className={`rounded-xl border p-2 shadow-xs ${card}`}>
            <div className="flex items-center gap-2">
              <BookCover title="CLEAN ARCH." from="#0D9488" to="#1E3A8A" />
              <div className="min-w-0 flex-1">
                <span className="text-[6px] font-extrabold uppercase tracking-wider text-[#0D9488] dark:text-[#2DD4BF]">
                  96% Match
                </span>
                <p className="truncate font-display text-[8.8px] font-bold">Clean Architecture</p>
                <p className="text-[7px] opacity-65">3 copies available · Shelf A4</p>
                <div className="mt-1 inline-flex items-center gap-1 rounded-md bg-[#DEE0FF] px-1.5 py-0.5 text-[6.5px] font-bold text-[#00105C] dark:bg-[#273799] dark:text-white">
                  <Bookmark className="h-2 w-2" />
                  Save to list
                </div>
              </div>
            </div>
          </div>

          <div className={`rounded-xl border p-2 ${card}`}>
            <div className="flex items-center gap-2">
              <BookCover title="APP DESIGN" from="#3B82F6" to="#4F46E5" />
              <div className="min-w-0 flex-1">
                <span className="text-[6px] font-extrabold uppercase tracking-wider text-[#0D9488] dark:text-[#2DD4BF]">
                  91% Match
                </span>
                <p className="truncate font-display text-[8.8px] font-bold">Designing Mobile UI</p>
                <p className="text-[7px] opacity-65">2 copies available · Digital Preview</p>
              </div>
            </div>
          </div>
        </div>

        {/* Input */}
        <div className={`mb-1 flex items-center gap-2 rounded-xl border px-2.5 py-1.5 ${card}`}>
          <span className="flex-1 text-[7.8px] opacity-55">Ask for a book or topic…</span>
          <div className="flex h-5 w-5 items-center justify-center rounded-lg bg-[#0D9488] text-white">
            <Send className="h-2.5 w-2.5" />
          </div>
        </div>
      </div>
      <BottomNav active="ai" dark={dark} />
    </div>
  )
}

function LoansScreenContent({ dark }) {
  const bg = dark ? 'bg-[#12131A] text-[#F7F8FC]' : 'bg-[#F7F8FC] text-[#1A1B22]'
  const card = dark ? 'bg-[#1A1B22] border-[#2C2E3F]' : 'bg-white border-[#E4E6F0]'
  const muted = dark ? 'text-[#9DA2B8]' : 'text-[#5B5D6E]'

  const loans = [
    {
      title: 'Clean Architecture',
      barcode: 'LH-2026-0412',
      due: 'Due in 5 days',
      tone: 'bg-[#D6E3FF] text-[#001B3D] dark:bg-blue-500/20 dark:text-blue-200',
      pct: 64,
      bar: 'bg-[#3F51B5]',
    },
    {
      title: 'System Design Interview',
      barcode: 'LH-2026-0198',
      due: 'Due in 2 days',
      tone: 'bg-[#FEF3C7] text-[#92400E] dark:bg-amber-500/20 dark:text-amber-300',
      pct: 86,
      bar: 'bg-amber-500',
    },
    {
      title: 'Atomic Habits',
      barcode: 'LH-2026-0084',
      due: '1 day overdue',
      tone: 'bg-[#FFDAD6] text-[#93000E] dark:bg-rose-500/20 dark:text-rose-300',
      pct: 100,
      bar: 'bg-rose-500',
      overdue: true,
    },
  ]

  return (
    <div className={`flex h-full flex-col ${bg}`}>
      <StatusBar dark={dark} />
      <div className="flex flex-1 flex-col gap-2.5 overflow-hidden px-3.5 pt-1">
        <p className="font-display text-[13px] font-extrabold">My Loans</p>

        <div className={`grid grid-cols-3 rounded-xl p-0.5 text-[7.5px] font-bold ${dark ? 'bg-[#242530]' : 'bg-[#EFEDF6]'}`}>
          <span className={`rounded-lg py-1 text-center ${dark ? 'bg-[#1A1B22] text-white' : 'bg-white text-[#1E3A8A] shadow-xs'}`}>
            Active (3)
          </span>
          <span className="py-1 text-center opacity-60">Overdue (1)</span>
          <span className="py-1 text-center opacity-60">Returned</span>
        </div>

        <div className="flex flex-1 flex-col gap-2 overflow-hidden">
          {loans.map((loan) => (
            <div key={loan.barcode} className={`rounded-xl border p-2.5 ${card}`}>
              <div className="flex items-start justify-between gap-2">
                <div className="min-w-0">
                  <p className="truncate font-display text-[9px] font-bold">{loan.title}</p>
                  <p className={`mt-0.5 font-mono text-[6.5px] ${muted}`}>{loan.barcode}</p>
                </div>
                <span className={`inline-flex shrink-0 items-center gap-0.5 rounded-full px-1.5 py-0.5 text-[6.3px] font-bold ${loan.tone}`}>
                  {loan.overdue ? <AlertTriangle className="h-2 w-2" /> : <Clock className="h-2 w-2" />}
                  {loan.due}
                </span>
              </div>
              <div className={`mt-2 h-1.5 w-full overflow-hidden rounded-full ${dark ? 'bg-[#2B2D3D]' : 'bg-[#E9E7F0]'}`}>
                <div className={`h-full rounded-full ${loan.bar}`} style={{ width: `${loan.pct}%` }} />
              </div>
            </div>
          ))}
        </div>

        <div className="mb-1 rounded-xl bg-gradient-to-r from-[#0D9488] to-[#0F766E] px-3 py-2 text-white">
          <p className="text-[7.5px] font-bold">Reminders Enabled</p>
          <p className="text-[6.8px] text-white/80">Alerts appear 3 days before each due date.</p>
        </div>
      </div>
      <BottomNav active="loans" dark={dark} />
    </div>
  )
}

function ScannerScreenContent() {
  return (
    <div className="flex h-full flex-col bg-[#0B1020] text-white">
      <StatusBar dark />
      <div className="flex flex-1 flex-col px-3.5 pb-3 pt-1">
        <div className="flex items-center justify-between">
          <p className="font-display text-[12px] font-extrabold">Circulation Scan</p>
          <div className="flex h-6 w-6 items-center justify-center rounded-full bg-white/12">
            <Flashlight className="h-3 w-3 text-[#2DD4BF]" />
          </div>
        </div>

        {/* Mode toggle */}
        <div className="mt-2 grid grid-cols-2 rounded-xl bg-white/10 p-0.5 text-[7.5px] font-bold">
          <span className="rounded-lg bg-[#3B82F6] py-1 text-center text-white">Borrow</span>
          <span className="py-1 text-center text-white/70">Return</span>
        </div>

        {/* Viewfinder */}
        <div className="relative my-4 flex flex-1 items-center justify-center rounded-2xl border border-white/10 bg-[#121A33]/90">
          <div className="relative h-28 w-36 rounded-xl">
            {/* Corner brackets */}
            <span className="absolute left-0 top-0 h-5 w-5 rounded-tl-lg border-l-2 border-t-2 border-[#2DD4BF]" />
            <span className="absolute right-0 top-0 h-5 w-5 rounded-tr-lg border-r-2 border-t-2 border-[#2DD4BF]" />
            <span className="absolute bottom-0 left-0 h-5 w-5 rounded-bl-lg border-b-2 border-l-2 border-[#2DD4BF]" />
            <span className="absolute bottom-0 right-0 h-5 w-5 rounded-br-lg border-b-2 border-r-2 border-[#2DD4BF]" />

            {/* Stylized Barcode */}
            <div className="flex h-full flex-col items-center justify-center gap-1.5">
              <div className="flex h-10 items-stretch gap-[2px] rounded-md bg-white px-2.5 py-1.5">
                {[2, 1, 3, 1, 2, 2, 1, 3, 1, 1, 2, 3, 1, 2, 1].map((w, i) => (
                  <span
                    key={i}
                    className="h-full bg-[#0B1020]"
                    style={{ width: `${w * 1.4}px` }}
                  />
                ))}
              </div>
              <span className="font-mono text-[6.8px] tracking-widest text-[#5EEAD4]">
                LH-2026-0412
              </span>
            </div>

            {/* Laser line */}
            <span className="absolute inset-x-2 top-1/2 h-[1.5px] bg-[#2DD4BF] shadow-[0_0_10px_#2DD4BF]" />
          </div>
        </div>

        {/* Result Pill */}
        <div className="rounded-xl border border-[#2DD4BF]/30 bg-[#0D9488]/20 p-2.5">
          <p className="text-[7px] font-bold text-[#5EEAD4]">READY TO SCAN</p>
          <p className="mt-0.5 text-[7.5px] text-white/80">
            Point camera at a book copy barcode or enter it manually.
          </p>
          <div className="mt-2 flex items-center justify-center gap-1.5 rounded-lg bg-white/12 py-1.5 text-[7.5px] font-semibold">
            <Keyboard className="h-3 w-3" />
            Enter Barcode Manually
          </div>
        </div>
      </div>
    </div>
  )
}

export function PhoneScreen({ screen = 'home', dark = false }) {
  switch (screen) {
    case 'catalog':
      return <CatalogScreenContent dark={dark} />
    case 'ai':
      return <AiScreenContent dark={dark} />
    case 'loans':
      return <LoansScreenContent dark={dark} />
    case 'scanner':
      return <ScannerScreenContent />
    default:
      return <HomeScreenContent dark={dark} />
  }
}

export function PhoneMockup({
  screen = 'home',
  dark = false,
  size = 'hero',
  className = '',
}) {
  const dimensions =
    size === 'hero'
      ? 'w-[258px] h-[524px] sm:w-[274px] sm:h-[556px]'
      : size === 'modal'
        ? 'w-[280px] h-[568px] sm:w-[304px] sm:h-[616px]'
        : 'w-[228px] h-[462px]'

  return (
    <div
      className={`relative rounded-[2.6rem] border-[7px] border-[#1A1C28] bg-[#1A1C28] shadow-[0_28px_70px_-15px_rgba(30,58,138,0.38)] ring-1 ring-white/15 dark:border-[#0B0C12] dark:ring-white/12 ${dimensions} ${className}`}
    >
      {/* Side buttons */}
      <span className="absolute -right-[10px] top-24 h-12 w-[3px] rounded-r bg-[#2B2F42]" />
      <span className="absolute -left-[10px] top-20 h-9 w-[3px] rounded-l bg-[#2B2F42]" />
      <span className="absolute -left-[10px] top-32 h-14 w-[3px] rounded-l bg-[#2B2F42]" />

      {/* Screen */}
      <div className="h-full w-full overflow-hidden rounded-[2.1rem]">
        <PhoneScreen screen={screen} dark={dark} />
      </div>
    </div>
  )
}
