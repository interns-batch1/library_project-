import { useState } from "react"
import {
  AlertCircle,
  ArrowUpRight,
  Award,
  Bell,
  BookOpen,
  Bookmark,
  Check,
  CheckCircle2,
  Clock,
  FileText,
  Library,
  Mail,
  Network,
  Search,
  Shield,
  Sparkles,
  Star,
  User,
} from "lucide-react"
import { AnimatePresence, motion } from "framer-motion"

import { DashboardShell, StatCard } from "@/components/dashboard-shell"
import { BookCard } from "@/components/ui/book-card"

type SearchItem = {
  title: string
  author: string
  type: string
  publisher: string
  match: number
  category: "books" | "papers" | "grants" | "Computer Science" | "Mathematics" | "Software Engineering"
  cover?: string
}

type ReservationItem = {
  id: number
  title: string
  author: string
  status: string
  expectedPickup: string
}

export default function StaffDashboard() {
  const [activeTab, setActiveTab] = useState<string>("overview")

  // --- USER PROFILE STATE ---
  const [profileName, setProfileName] = useState("Dr. Sarah Jenkins")
  const [profileId, setProfileId] = useState("FAC-2026-089")
  const [profileDept, setProfileDept] = useState("Advanced Research & AI")
  const [profileEmail, setProfileEmail] = useState("s.jenkins@university.edu")
  const [profilePwd, setProfilePwd] = useState("********")
  const [saveSuccess, setSaveSuccess] = useState(false)

  // --- GLOBAL DATA & STATES ---
  const [searchQuery, setSearchQuery] = useState("")
  const [searchFilter, setSearchFilter] = useState<"all" | "books" | "papers" | "grants">("all")
  const [searchResults, setSearchResults] = useState<SearchItem[]>([])
  const [hasSearched, setHasSearched] = useState(false)
  const [catalogCategory, setCatalogCategory] = useState<string>("All")

  const [notifications] = useState([
    { id: 1, text: "Grant submission deadline for Academic Research Fund is set to June 15.", unread: true },
    { id: 2, text: "Your requested inter-library loan 'Quantum Teleportation Paradigms' has arrived.", unread: true },
    { id: 3, text: "System broadcast: Academic credentials validation complete.", unread: false },
  ])

  const [borrowedResources, setBorrowedResources] = useState([
    { id: 1, title: "Scaling Laws for Sparse Mixtures", author: "William Fedus", due: "2026-08-15", daysLeft: 87, type: "Research Paper", limitMax: 90, cover: "from-blue-600 to-indigo-600" },
    { id: 2, title: "Quantum Error Correction Survey", author: "Emanuel Knill", due: "2026-09-01", daysLeft: 104, type: "Journal Article", limitMax: 120, cover: "from-amber-600 to-orange-600" },
    { id: 3, title: "Introduction to Algorithms", author: "Cormen", due: "2026-06-30", daysLeft: 41, type: "Teaching Resource Book", limitMax: 60, cover: "from-emerald-600 to-teal-600" },
  ])

  const [reservations, setReservations] = useState<ReservationItem[]>([
    { id: 1, title: "Deep Learning Foundations", author: "Goodfellow", status: "Priority Queue #1 (Pre-approved)", expectedPickup: "2026-05-22" },
    { id: 2, title: "Academic Teaching Methodologies", author: "Dr. Evelyn Ross", status: "Ready at Faculty Desk", expectedPickup: "Available Now" },
  ])

  const mockDb: SearchItem[] = [
    { title: "Scaling Laws for Sparse Mixtures", author: "W. Fedus", type: "Research Paper", publisher: "arXiv ML", match: 99, category: "papers", cover: "from-blue-600 to-indigo-600" },
    { title: "Quantum Computing Principles", author: "Nielsen & Chuang", type: "Teaching Resource Book", publisher: "Cambridge", match: 96, category: "books", cover: "from-amber-600 to-yellow-600" },
    { title: "Deep Learning Foundations", author: "I. Goodfellow", type: "Teaching Resource Book", publisher: "MIT Press", match: 94, category: "books", cover: "from-rose-600 to-pink-600" },
    { title: "NSF Academic Research Grant Index 2026", author: "NSF Board", type: "Grant Proposal Guide", publisher: "US Gov Science", match: 91, category: "grants", cover: "from-emerald-600 to-teal-600" },
    { title: "Quantum Teleportation Paradigms", author: "Charles H. Bennett", type: "Research Paper", publisher: "APS Physics", match: 89, category: "papers", cover: "from-violet-600 to-purple-600" },
    { title: "Probabilistic Machine Learning", author: "Kevin P. Murphy", type: "Textbook", publisher: "MIT Press", match: 95, category: "Computer Science", cover: "from-blue-600 to-indigo-600" },
    { title: "Designing Machine Learning Systems", author: "Chip Huyen", type: "Textbook", publisher: "O'Reilly", match: 92, category: "Computer Science", cover: "from-amber-600 to-orange-600" },
    { title: "Clean Architecture", author: "Robert C. Martin", type: "Textbook", publisher: "Prentice Hall", match: 90, category: "Software Engineering", cover: "from-rose-600 to-pink-600" },
  ]

  // --- READERS SECTION STATE ---
  const [readBooks, setReadBooks] = useState([
    { id: 1, title: "Structure and Interpretation of Computer Programs", author: "Abelson & Sussman", dateCompleted: "2026-01-12", rating: 5, review: "Classic foundational text for our curriculum design.", cover: "from-indigo-600 to-blue-600" },
    { id: 2, title: "Design Patterns", author: "Gang of Four", dateCompleted: "2025-11-28", rating: 5, review: "Essential for teaching software architecture.", cover: "from-purple-600 to-pink-600" },
  ])

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault()
    if (!searchQuery.trim()) {
      setSearchResults([])
      setHasSearched(false)
      return
    }

    const filtered = mockDb.filter((item) => {
      const matchQuery =
        item.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
        item.author.toLowerCase().includes(searchQuery.toLowerCase())

      if (searchFilter === "all") return matchQuery
      if (searchFilter === "books") return matchQuery && (item.category === "books" || item.category === "Computer Science" || item.category === "Software Engineering")
      if (searchFilter === "papers") return matchQuery && item.category === "papers"
      if (searchFilter === "grants") return matchQuery && item.category === "grants"
      return false
    })

    setSearchResults(filtered)
    setHasSearched(true)
  }

  const handleReserve = (item: { title: string; author: string; cover?: string }) => {
    const exists = reservations.find((r) => r.title === item.title)
    if (!exists) {
      setReservations([
        ...reservations,
        {
          id: Date.now(),
          title: item.title,
          author: item.author,
          status: "Priority Queue #1 (Pre-approved)",
          expectedPickup: "Within 24 Hours",
        },
      ])
      alert(`Success! Priority reservation placed for "${item.title}". Checked out with Faculty priority status.`)
    } else {
      alert(`You have already prioritized reservation for "${item.title}".`)
    }
  }

  const handleProfileSave = (e: React.FormEvent) => {
    e.preventDefault()
    setSaveSuccess(true)
    setTimeout(() => setSaveSuccess(false), 3000)
  }

  const handleRatingChange = (id: number, rate: number) => {
    setReadBooks(books => books.map(b => b.id === id ? { ...b, rating: rate } : b));
  };

  const filteredCatalogBooks = mockDb.filter(book => {
    const matchesSearch = book.title.toLowerCase().includes(searchQuery.toLowerCase()) || 
                          book.author.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesCategory = catalogCategory === "All" || book.category === catalogCategory;
    return matchesSearch && matchesCategory;
  });

  let headerInfo = {
    title: "Staff Workspace",
    subtitle: "Academic & priority faculty workspace.",
    accent: "Priority faculty workspace"
  };

  if (activeTab === "catalog") {
    headerInfo = {
      title: "Research & Academic Catalog",
      subtitle: "Access prioritized textbooks, research papers, and grant databases.",
      accent: "Faculty Resource Database"
    };
  } else if (activeTab === "readers") {
    headerInfo = {
      title: "Academic Reading History",
      subtitle: "Track your research literature and teaching resources.",
      accent: "Faculty Reading Log"
    };
  } else if (activeTab === "analytics") {
    headerInfo = {
      title: "Research & Citation Analytics",
      subtitle: "Monitor your H-index, citations, and grant proposal status.",
      accent: "Academic Impact Data"
    };
  } else if (activeTab === "settings") {
    headerInfo = {
      title: "Faculty Profile Settings",
      subtitle: "Manage your academic identity and notification preferences.",
      accent: "Account Security"
    };
  }

  return (
    <DashboardShell 
      title={headerInfo.title}
      subtitle={headerInfo.subtitle}
      role="Staff" 
      accent={headerInfo.accent}
      activeTab={activeTab}
      onTabChange={(tab) => setActiveTab(tab)}
    >
      <AnimatePresence mode="wait">
        
        {/* VIEW 1: OVERVIEW TAB */}
        {activeTab === "overview" && (
          <motion.div 
            key="overview"
            initial={{ opacity: 0, y: 5 }} 
            animate={{ opacity: 1, y: 0 }} 
            exit={{ opacity: 0, y: -5 }}
            className="space-y-6"
          >
            <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
              <StatCard label="Borrowed resources" value={borrowedResources.length.toString()} delta="Extended loan periods (60-120 days)" icon={BookOpen} />
              <StatCard label="Priority reservations" value={reservations.length.toString()} delta="Faculty desk pickup active" icon={Bookmark} />
              <StatCard label="Subscribed journals" value="4 premium portals" delta="Subscribed by institution" icon={FileText} />
              <StatCard label="Borrowing quota" value="3 / 20 items" delta="Faculty higher borrowing limit" icon={Award} />
            </div>

            <div className="mt-6 grid gap-6 lg:grid-cols-3">
              <div className="space-y-6 lg:col-span-2">
                <div className="rounded-2xl glass p-5 shadow-sm">
                  <h2 className="flex items-center gap-2 font-display text-lg font-semibold text-foreground">
                    <Search className="h-4 w-4 text-neon" /> Priority Resource Search
                  </h2>
                  <p className="mt-0.5 text-xs text-muted-foreground">Faculty-priority filter for textbooks, research papers, and grant databases</p>

                  <form onSubmit={handleSearch} className="mt-4 flex gap-2">
                    <div className="flex flex-1 items-center gap-2 rounded-xl border border-white/5 bg-white/5 px-3 py-2 transition focus-within:border-neon/30">
                      <Search className="h-4 w-4 text-muted-foreground" />
                      <input
                        type="text"
                        value={searchQuery}
                        onChange={(e) => setSearchQuery(e.target.value)}
                        placeholder="Query books, arXiv papers, NSF research index, citation keys..."
                        className="w-full bg-transparent text-sm text-foreground outline-none placeholder:text-muted-foreground/50"
                      />
                    </div>
                    <button type="submit" className="rounded-xl bg-neon-gradient px-4 py-2 text-xs font-semibold text-neon-foreground transition hover:shadow-glow">
                      Search
                    </button>
                  </form>

                  <div className="mt-3 flex gap-1.5 text-[11px]">
                    {(["all", "books", "papers", "grants"] as const).map((filter) => (
                      <button
                        key={filter}
                        type="button"
                        onClick={() => setSearchFilter(filter)}
                        className={`rounded-lg px-2.5 py-1 capitalize transition ${searchFilter === filter ? "bg-white/10 text-neon" : "text-muted-foreground hover:text-foreground"}`}
                      >
                        {filter === "grants" ? "Grants Index" : filter === "papers" ? "ArXiv / Papers" : filter}
                      </button>
                    ))}
                  </div>

                  {hasSearched && (
                    <motion.div initial={{ opacity: 0, y: 5 }} animate={{ opacity: 1, y: 0 }} className="mt-4 space-y-2 border-t border-white/5 pt-4">
                      <div className="flex justify-between text-xs font-medium text-muted-foreground">
                        <span>Faculty-prioritized results: {searchResults.length}</span>
                        <button onClick={() => { setSearchQuery(""); setHasSearched(false) }} className="text-[11px] text-neon hover:underline">
                          Clear
                        </button>
                      </div>

                      {searchResults.length === 0 ? (
                        <div className="py-6 text-center text-xs text-muted-foreground">No scientific records found.</div>
                      ) : (
                        <div className="grid gap-4 grid-cols-2 sm:grid-cols-3">
                          {searchResults.map((item, index) => (
                            <BookCard
                              key={`${item.title}-${index}`}
                              title={item.title}
                              author={item.author}
                              match={item.match}
                              category={item.category}
                              coverColor={item.cover}
                              onBorrow={() => handleReserve(item)}
                              onDetails={() => alert(`Details for ${item.title}`)}
                            />
                          ))}
                        </div>
                      )}
                    </motion.div>
                  )}
                </div>

                <div className="rounded-2xl glass p-5 shadow-sm">
                  <h2 className="flex items-center gap-2 font-display text-lg font-semibold text-foreground">
                    <Sparkles className="h-4 w-4 animate-pulse text-neon" /> Research & Academic Paper AI Recommendations
                  </h2>
                  <p className="mt-0.5 text-xs font-medium text-muted-foreground">Domain match tailored to your research field and citation patterns</p>

                  <div className="mt-4 grid gap-4 grid-cols-2 sm:grid-cols-3">
                    {[
                      { title: "Scaling Laws for Sparse Mixtures", author: "W. Fedus", match: 99, cover: "from-blue-600 to-indigo-600" },
                      { title: "Geometric Deep Learning Revisited", author: "Michael Bronstein", match: 94, cover: "from-amber-600 to-yellow-600" },
                      { title: "Quantum Teleportation Paradigms", author: "Charles Bennett", match: 91, cover: "from-violet-600 to-purple-600" },
                    ].map((rec) => (
                      <BookCard
                        key={rec.title}
                        title={rec.title}
                        author={rec.author}
                        match={rec.match}
                        coverColor={rec.cover}
                        onBorrow={() => handleReserve(rec)}
                        onDetails={() => alert(`Details for ${rec.title}`)}
                      />
                    ))}
                  </div>
                </div>

                <div className="rounded-2xl glass p-5 shadow-sm">
                  <h2 className="flex items-center gap-2 font-display text-lg font-semibold text-foreground">
                    <Clock className="h-4 w-4 text-neon" /> Extended Loan & Due Date Monitoring
                  </h2>
                  <p className="mt-0.5 text-xs text-muted-foreground">Verify details of extended borrowing terms (60-120 days for academic staff)</p>

                  <div className="mt-4 space-y-3">
                    {borrowedResources.map((res) => {
                      const percentLeft = Math.round((res.daysLeft / res.limitMax) * 100)
                      return (
                        <div key={res.id} className="rounded-xl border border-white/5 bg-white/5 p-4">
                          <div className="flex flex-wrap items-start justify-between">
                            <div>
                              <div className="text-sm font-semibold text-foreground">{res.title}</div>
                              <div className="text-xs text-muted-foreground">by {res.author} · <span className="text-neon">{res.type}</span></div>
                            </div>
                            <span className="text-xs font-semibold text-foreground">Due: {res.due}</span>
                          </div>

                          <div className="mt-4">
                            <div className="mb-1.5 flex justify-between text-[10px] text-muted-foreground">
                              <span>Loan Timeline</span>
                              <span>{res.daysLeft} days remaining ({percentLeft}% left)</span>
                            </div>
                            <div className="h-2 overflow-hidden rounded-full bg-white/10">
                              <div className="h-full rounded-full bg-neon-gradient" style={{ width: `${percentLeft}%` }} />
                            </div>
                          </div>
                        </div>
                      )
                    })}
                  </div>
                </div>

                <div className="rounded-2xl glass p-5 shadow-sm">
                  <h2 className="flex items-center gap-2 font-display text-lg font-semibold text-foreground">
                    <Bookmark className="h-4 w-4 text-neon" /> Priority Reservation Tracking
                  </h2>
                  <p className="mt-0.5 text-xs text-muted-foreground">Priority reservations are automatically cleared and waiting at Faculty Desk</p>

                  <div className="mt-4 space-y-2">
                    {reservations.map((res) => (
                      <div key={res.id} className="flex items-center justify-between rounded-xl border border-white/5 bg-white/5 p-3.5">
                        <div>
                          <div className="text-sm font-semibold text-foreground">{res.title}</div>
                          <div className="text-xs text-muted-foreground">by {res.author}</div>
                        </div>
                        <div className="text-right">
                          <span className="rounded-full bg-neon-gradient px-2 py-0.5 text-[9px] font-bold text-neon-foreground">{res.status}</span>
                          <div className="mt-1 text-[10px] text-muted-foreground">Expected: {res.expectedPickup}</div>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              </div>

              <div className="space-y-6">
                <div className="rounded-2xl glass p-5 shadow-sm">
                  <h2 className="flex items-center gap-2 font-display text-base font-semibold text-foreground">
                    <Bell className="h-4 w-4 text-neon" /> Faculty Circulars
                  </h2>

                  <div className="mt-4 space-y-2">
                    {notifications.map((n) => (
                      <div key={n.id} className={`rounded-xl border p-3 text-xs transition ${n.unread ? "border-neon/20 bg-neon/5" : "border-white/5 bg-white/5"}`}>
                        <div className="flex items-start gap-2">
                          {n.unread && <span className="mt-1 h-1.5 w-1.5 shrink-0 rounded-full bg-neon" />}
                          <span className="text-foreground">{n.text}</span>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>

                <div className="rounded-2xl glass p-5 shadow-sm">
                  <h2 className="flex items-center gap-2 font-display text-base font-semibold text-foreground">
                    <Network className="h-4 w-4 text-neon" /> Citation Graph & Grants
                  </h2>
                  <p className="mt-1 text-xs text-muted-foreground">Monitor citation impact indices and check active grant proposals databases</p>

                  <div className="relative mt-4 h-48 overflow-hidden rounded-xl border border-white/5 bg-white/5">
                    <div className="absolute inset-0 grid-bg opacity-30" />
                    <div className="absolute left-1/2 top-1/2 grid h-12 w-12 -translate-x-1/2 -translate-y-1/2 place-items-center rounded-full bg-neon-gradient shadow-glow">
                      <Network className="h-5 w-5 text-neon-foreground" />
                    </div>
                    {[0, 60, 120, 180, 240, 300].map((d, i) => (
                      <span
                        key={i}
                        className="absolute left-1/2 top-1/2 h-2.5 w-2.5 rounded-full border border-neon-foreground bg-neon shadow-glow animate-pulse"
                        style={{ transform: `rotate(${d}deg) translate(70px) rotate(-${d}deg)` }}
                      />
                    ))}
                  </div>

                  <div className="mt-4 grid grid-cols-2 gap-2 text-center text-xs">
                    <div className="rounded-lg bg-white/5 p-2">
                      <div className="text-[10px] text-muted-foreground">Science Impact index</div>
                      <div className="mt-0.5 text-sm font-bold text-foreground">H-Index: 28</div>
                    </div>
                    <div className="rounded-lg bg-white/5 p-2">
                      <div className="text-[10px] text-muted-foreground">Total Citations</div>
                      <div className="mt-0.5 text-sm font-bold text-foreground">1,280 citations</div>
                    </div>
                  </div>

                  <button
                    onClick={() => alert("Redirecting to NSF Academic Grant Application Database Portal...")}
                    className="mt-3 flex w-full items-center justify-center gap-1 rounded-xl border border-white/10 bg-white/5 py-2 text-xs font-semibold text-foreground transition hover:border-neon/30 hover:bg-white/10"
                  >
                    Access NSF Grant Database <ArrowUpRight className="h-3 w-3" />
                  </button>
                </div>

                <div className="rounded-2xl glass p-5 shadow-sm">
                  <h2 className="flex items-center gap-2 font-display text-base font-semibold text-foreground">
                    <Library className="h-4 w-4 text-neon" /> Subscribed Research Portals
                  </h2>
                  <p className="mt-1 text-xs text-muted-foreground">Instant secure login mapping to premium scientific citation indexes</p>

                  <div className="mt-4 space-y-2">
                    {[
                      { name: "IEEE Xplore Faculty Gateway", count: "420,000+ papers" },
                      { name: "ACM Research Repository", count: "180,000+ works" },
                      { name: "Nature Science Networks", count: "Premium subscription active" },
                      { name: "Elsevier Direct Link", count: "Unlimited downloads" },
                    ].map((gate) => (
                      <button
                        key={gate.name}
                        onClick={() => alert(`Launching prioritized institutional gateway to ${gate.name}`)}
                        className="block w-full rounded-xl border border-white/5 bg-white/5 p-3 text-left transition hover:border-neon hover:bg-white/10"
                      >
                        <div className="text-xs font-semibold text-foreground">{gate.name}</div>
                        <div className="mt-0.5 text-[10px] text-muted-foreground">{gate.count}</div>
                      </button>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </motion.div>
        )}

        {/* VIEW 2: CATALOG TAB */}
        {activeTab === "catalog" && (
          <motion.div 
            key="catalog"
            initial={{ opacity: 0, y: 5 }} 
            animate={{ opacity: 1, y: 0 }} 
            exit={{ opacity: 0, y: -5 }}
            className="space-y-6"
          >
            <div className="rounded-2xl glass p-5 shadow-sm">
              <h2 className="font-display text-lg font-semibold text-foreground flex items-center gap-2">
                <Library className="h-4 w-4 text-neon" /> Faculty & Research Catalog
              </h2>
              <p className="text-xs text-muted-foreground mt-0.5">Explore academic textbooks, peer-reviewed journals, and technical publications</p>
              
              <div className="mt-4 flex flex-wrap gap-3">
                <div className="flex flex-1 min-w-[240px] items-center gap-2 rounded-xl bg-white/5 px-3 py-2.5 border border-white/5 focus-within:border-neon/30 transition">
                  <Search className="h-4 w-4 text-muted-foreground" />
                  <input 
                    type="text" 
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    placeholder="Search by Title, Author, or Research Topic..." 
                    className="w-full bg-transparent text-sm outline-none text-foreground placeholder:text-muted-foreground/60"
                  />
                </div>
                
                <div className="flex items-center gap-1.5 bg-white/5 p-1 rounded-xl border border-white/5 text-xs">
                  {["All", "Computer Science", "Mathematics", "Software Engineering"].map(cat => (
                    <button
                      key={cat}
                      onClick={() => setCatalogCategory(cat)}
                      className={`rounded-lg px-3 py-1.5 transition ${catalogCategory === cat ? "bg-neon-gradient text-neon-foreground" : "text-muted-foreground hover:text-foreground"}`}
                    >
                      {cat}
                    </button>
                  ))}
                </div>
              </div>
            </div>

            <div className="rounded-2xl glass p-5 shadow-sm">
              <h3 className="text-sm font-semibold text-foreground mb-3">Available Faculty Resources</h3>
              <div className="grid gap-4 grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5">
                {filteredCatalogBooks.map((book, index) => (
                  <BookCard
                    key={`${book.title}-${index}`}
                    title={book.title}
                    author={book.author}
                    category={book.category}
                    coverColor={book.cover}
                    onBorrow={() => handleReserve(book)}
                    onDetails={() => alert(`Showing details for ${book.title}`)}
                  />
                ))}
              </div>
            </div>
          </motion.div>
        )}

        {/* VIEW 3: READERS TAB */}
        {activeTab === "readers" && (
          <motion.div 
            key="readers"
            initial={{ opacity: 0, y: 5 }} 
            animate={{ opacity: 1, y: 0 }} 
            exit={{ opacity: 0, y: -5 }}
            className="space-y-6"
          >
            <div className="rounded-2xl glass p-5 shadow-sm">
              <h2 className="font-display text-lg font-semibold text-foreground flex items-center gap-2">
                <BookOpen className="h-4 w-4 text-neon" /> Faculty Reading History
              </h2>
              <p className="text-xs text-muted-foreground mt-0.5">Literature and teaching resources completed in previous semesters</p>

              <div className="mt-4 space-y-3">
                {readBooks.map((book) => (
                  <div key={book.id} className="flex flex-wrap items-center justify-between gap-4 p-4 rounded-xl border border-white/5 bg-white/5">
                    <div className="flex items-center gap-4">
                      <div className={`h-16 w-12 rounded bg-gradient-to-br ${book.cover} shrink-0`} />
                      <div>
                        <h4 className="text-sm font-bold text-foreground">{book.title}</h4>
                        <p className="text-xs text-muted-foreground">by {book.author}</p>
                        <p className="text-[10px] text-muted-foreground mt-1">Completed: {book.dateCompleted}</p>
                        <p className="text-xs text-foreground bg-white/5 p-2 rounded mt-2 max-w-xl">"{book.review}"</p>
                      </div>
                    </div>

                    <div className="flex flex-col items-end gap-2 shrink-0">
                      <div className="text-[10px] text-muted-foreground">Faculty Rating</div>
                      <div className="flex gap-0.5">
                        {[1, 2, 3, 4, 5].map((star) => (
                          <button 
                            key={star} 
                            onClick={() => handleRatingChange(book.id, star)}
                            className="transition"
                          >
                            <Star className={`h-4 w-4 ${star <= book.rating ? "text-neon fill-neon" : "text-white/20"}`} />
                          </button>
                        ))}
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </motion.div>
        )}

        {/* VIEW 4: ANALYTICS TAB */}
        {activeTab === "analytics" && (
          <motion.div 
            key="analytics"
            initial={{ opacity: 0, y: 5 }} 
            animate={{ opacity: 1, y: 0 }} 
            exit={{ opacity: 0, y: -5 }}
            className="space-y-6"
          >
            <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
              <StatCard label="Total Citations" value="1,280" delta="+42 this month" icon={Network} />
              <StatCard label="H-Index" value="28" delta="Top 5% in department" icon={Award} />
              <StatCard label="Active Grants" value="2" delta="NSF & Private Fund" icon={FileText} />
              <StatCard label="Resource Usage" value="94%" delta="Efficiency score" icon={Sparkles} />
            </div>

            <div className="rounded-2xl glass p-5 shadow-sm">
              <h2 className="font-display text-lg font-semibold text-foreground flex items-center gap-2">
                <Network className="h-4 w-4 text-neon" /> Citation Impact Graph
              </h2>
              <p className="text-xs text-muted-foreground mt-0.5">Real-time mapping of your research papers' impact and cross-citations</p>

              <div className="relative mt-6 h-64 overflow-hidden rounded-2xl border border-white/5 bg-white/5">
                <div className="absolute inset-0 grid-bg opacity-30" />
                <div className="absolute left-1/2 top-1/2 grid h-16 w-16 -translate-x-1/2 -translate-y-1/2 place-items-center rounded-full bg-neon-gradient shadow-glow">
                  <Network className="h-7 w-7 text-neon-foreground" />
                </div>
                {[0, 45, 90, 135, 180, 225, 270, 315].map((d, i) => (
                  <motion.span
                    key={i}
                    animate={{ scale: [1, 1.2, 1], opacity: [0.5, 1, 0.5] }}
                    transition={{ duration: 2 + i % 3, repeat: Infinity }}
                    className="absolute left-1/2 top-1/2 h-3 w-3 rounded-full border border-neon-foreground bg-neon shadow-glow"
                    style={{ transform: `rotate(${d}deg) translate(90px) rotate(-${d}deg)` }}
                  />
                ))}
              </div>
            </div>
          </motion.div>
        )}

        {/* VIEW 5: SETTINGS TAB */}
        {activeTab === "settings" && (
          <motion.div 
            key="settings"
            initial={{ opacity: 0, y: 5 }} 
            animate={{ opacity: 1, y: 0 }} 
            exit={{ opacity: 0, y: -5 }}
            className="space-y-6"
          >
            <div className="rounded-2xl glass p-5 shadow-sm max-w-2xl">
              <h2 className="font-display text-lg font-semibold text-foreground flex items-center gap-2">
                <User className="h-5 w-5 text-neon" /> Faculty Profile Settings
              </h2>
              <p className="text-xs text-muted-foreground mt-0.5">Update your academic credentials, department, and contact information</p>

              {saveSuccess && (
                <motion.div 
                  initial={{ opacity: 0, y: -10 }} 
                  animate={{ opacity: 1, y: 0 }}
                  className="mt-4 flex items-center gap-2 rounded-lg border border-emerald-500/30 bg-emerald-500/10 px-3 py-2 text-xs text-emerald-300"
                >
                  <Check className="h-4 w-4" /> Faculty profile updated successfully!
                </motion.div>
              )}

              <form onSubmit={handleProfileSave} className="mt-6 space-y-4 text-xs">
                <div className="grid gap-4 sm:grid-cols-2">
                  <div>
                    <label className="block font-semibold text-muted-foreground mb-1.5">Full Name</label>
                    <div className="flex items-center gap-2 rounded-xl bg-white/5 border border-white/5 px-3 py-2 focus-within:border-neon/30 transition">
                      <User className="h-4 w-4 text-muted-foreground" />
                      <input 
                        type="text" 
                        value={profileName}
                        onChange={(e) => setProfileName(e.target.value)}
                        className="w-full bg-transparent text-sm outline-none text-foreground"
                      />
                    </div>
                  </div>

                  <div>
                    <label className="block font-semibold text-muted-foreground mb-1.5">Faculty ID</label>
                    <div className="flex items-center gap-2 rounded-xl bg-white/5 border border-white/5 px-3 py-2 focus-within:border-neon/30 transition">
                      <Shield className="h-4 w-4 text-muted-foreground" />
                      <input 
                        type="text" 
                        value={profileId}
                        onChange={(e) => setProfileId(e.target.value)}
                        className="w-full bg-transparent text-sm outline-none text-foreground font-mono"
                      />
                    </div>
                  </div>
                </div>

                <div className="grid gap-4 sm:grid-cols-2">
                  <div>
                    <label className="block font-semibold text-muted-foreground mb-1.5">Department</label>
                    <div className="flex items-center gap-2 rounded-xl bg-white/5 border border-white/5 px-3 py-2 focus-within:border-neon/30 transition">
                      <Bookmark className="h-4 w-4 text-muted-foreground" />
                      <input 
                        type="text" 
                        value={profileDept}
                        onChange={(e) => setProfileDept(e.target.value)}
                        className="w-full bg-transparent text-sm outline-none text-foreground"
                      />
                    </div>
                  </div>

                  <div>
                    <label className="block font-semibold text-muted-foreground mb-1.5">Email Address</label>
                    <div className="flex items-center gap-2 rounded-xl bg-white/5 border border-white/5 px-3 py-2 focus-within:border-neon/30 transition">
                      <Mail className="h-4 w-4 text-muted-foreground" />
                      <input 
                        type="email" 
                        value={profileEmail}
                        onChange={(e) => setProfileEmail(e.target.value)}
                        className="w-full bg-transparent text-sm outline-none text-foreground"
                      />
                    </div>
                  </div>
                </div>

                <div className="flex justify-end pt-2">
                  <button 
                    type="submit" 
                    className="rounded-xl bg-neon-gradient px-5 py-2.5 text-xs font-bold text-neon-foreground hover:shadow-glow transition"
                  >
                    Save Faculty Updates
                  </button>
                </div>
              </form>
            </div>
          </motion.div>
        )}

      </AnimatePresence>
    </DashboardShell>
  )
}

