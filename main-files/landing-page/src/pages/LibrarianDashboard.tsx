import { useState } from "react"
import {
  BarChart3,
  Bell,
  BookMarked,
  BookOpen,
  Check,
  CheckCircle2,
  Clock,
  Database,
  FileText,
  LayoutGrid,
  List,
  Mail,
  Plus,
  Repeat,
  Search,
  Shield,
  Sparkles,
  Trash2,
  User,
  Users,
  ShoppingCart,
  ClipboardList,
} from "lucide-react"
import { AnimatePresence, motion } from "framer-motion"

import { DashboardShell, StatCard } from "@/components/dashboard-shell"
import { BookCard } from "@/components/ui/book-card"

type BookItem = {
  isbn: string
  title: string
  author: string
  category: string
  quantity: number
  location: string
  cover?: string
}

type CirculationLog = {
  id: number
  type: "Issue" | "Return"
  title: string
  user: string
  time: string
  status: string
}

type Reservation = {
  id: number
  title: string
  user: string
  date: string
  queue: number
}

type FineItem = {
  id: number
  user: string
  title: string
  daysOverdue: number
  fineAmount: number
  status: "Unpaid" | "Paid"
}

type OrderedBook = {
  id: number
  title: string
  author: string
  quantity: number
  status: "Pending" | "Shipped" | "Processing"
  expectedDate: string
}

type LibrarianTask = {
  id: number
  task: string
  priority: "High" | "Medium" | "Low"
  completed: boolean
}

export default function LibrarianDashboard() {
  const [activeTab, setActiveTab] = useState<string>("overview")
  const [viewMode, setViewMode] = useState<"table" | "grid">("grid")
  
  // --- LIBRARIAN PROFILE STATE ---
  const [profileName, setProfileName] = useState("Elena Vance")
  const [profileId, setProfileId] = useState("LIB-ADMIN-01")
  const [profileDept, setProfileDept] = useState("Central Library Administration")
  const [profileEmail, setProfileEmail] = useState("e.vance@university.edu")
  const [profilePwd, setProfilePwd] = useState("********")
  const [saveSuccess, setSaveSuccess] = useState(false)

  // --- BOOKS DATA ---
  const [books, setBooks] = useState<BookItem[]>([
    { isbn: "978-0134685991", title: "Effective Java", author: "Joshua Bloch", category: "Computer Science", quantity: 5, location: "Aisle A, Shelf 3", cover: "from-amber-600 to-yellow-600" },
    { isbn: "978-0132350884", title: "Clean Code", author: "Robert C. Martin", category: "Software Engineering", quantity: 3, location: "Aisle B, Shelf 2", cover: "from-blue-600 to-indigo-600" },
    { isbn: "978-0262033848", title: "Introduction to Algorithms", author: "Thomas H. Cormen", category: "Mathematics", quantity: 2, location: "Aisle A, Shelf 5", cover: "from-emerald-600 to-teal-600" },
    { isbn: "978-0596520687", title: "Designing Data-Intensive Applications", author: "Martin Kleppmann", category: "Systems Engineering", quantity: 4, location: "Aisle C, Shelf 1", cover: "from-rose-600 to-pink-600" },
  ])

  const [orderedBooks, setOrderedBooks] = useState<OrderedBook[]>([
    { id: 1, title: "Generative AI in Practice", author: "Bernard Marr", quantity: 10, status: "Shipped", expectedDate: "2026-05-25" },
    { id: 2, title: "Modern Software Engineering", author: "David Farley", quantity: 5, status: "Processing", expectedDate: "2026-06-02" },
  ])

  const [tasks, setTasks] = useState<LibrarianTask[]>([
    { id: 1, task: "Audit Aisle A for mis-shelved AI textbooks", priority: "High", completed: false },
    { id: 2, task: "Process inter-library loan for Faculty request #902", priority: "Medium", completed: true },
    { id: 3, task: "Approve new procurement list for Summer semester", priority: "High", completed: false },
    { id: 4, task: "Update digital metadata for new arXiv arrivals", priority: "Low", completed: false },
  ])

  const [newTitle, setNewTitle] = useState("")
  const [newAuthor, setNewAuthor] = useState("")
  const [newIsbn, setNewIsbn] = useState("")
  const [newCategory, setNewCategory] = useState("Computer Science")
  const [newQuantity, setNewQuantity] = useState(1)
  const [newLocation, setNewLocation] = useState("Aisle A, Shelf 1")
  const [searchQuery, setSearchQuery] = useState("")

  const [issueIsbn, setIssueIsbn] = useState("")
  const [issueUserId, setIssueUserId] = useState("")
  const [circulationLogs, setCirculationLogs] = useState<CirculationLog[]>([
    { id: 1, type: "Issue", title: "Designing Data-Intensive Applications", user: "STU-2027-001 (Alex)", time: "10 mins ago", status: "Active" },
    { id: 2, type: "Return", title: "Effective Java", user: "STU-2027-042 (Sarah)", time: "1 hour ago", status: "Success" },
    { id: 3, type: "Issue", title: "Clean Code", user: "STU-2027-001 (Alex)", time: "Yesterday", status: "Active" },
  ])

  const [reservations, setReservations] = useState<Reservation[]>([
    { id: 101, title: "Clean Code", user: "Alex Carter (STU-2027-001)", date: "2026-05-19", queue: 1 },
    { id: 102, title: "Introduction to Algorithms", user: "Dr. Evelyn Ross (FAC-9082)", date: "2026-05-20", queue: 2 },
  ])

  const [fines, setFines] = useState<FineItem[]>([
    { id: 1, user: "STU-2027-014 (Jack Vance)", title: "Deep Learning Book", daysOverdue: 8, fineAmount: 16.0, status: "Unpaid" },
    { id: 2, user: "STU-2027-089 (Ethel Miller)", title: "The Pragmatic Programmer", daysOverdue: 3, fineAmount: 6.0, status: "Unpaid" },
  ])

  // --- HANDLERS ---
  const handleAddBook = (e: React.FormEvent) => {
    e.preventDefault()
    if (!newTitle.trim() || !newAuthor.trim() || !newIsbn.trim()) {
      alert("Please fill in Book Title, Author and ISBN.")
      return
    }

    const book: BookItem = {
      isbn: newIsbn,
      title: newTitle,
      author: newAuthor,
      category: newCategory,
      quantity: newQuantity,
      location: newLocation,
      cover: "from-blue-600 to-indigo-600",
    }
    setBooks([book, ...books])
    setNewTitle("")
    setNewAuthor("")
    setNewIsbn("")
    setNewQuantity(1)
    alert(`"${newTitle}" added to inventory successfully!`)
  }

  const handleDeleteBook = (isbn: string) => {
    if (confirm("Are you sure you want to remove this book from catalog?")) {
      setBooks(books.filter((b) => b.isbn !== isbn))
    }
  }

  const handleIssueBook = (e: React.FormEvent) => {
    e.preventDefault()
    if (!issueIsbn || !issueUserId) {
      alert("Please input both ISBN and Student/Staff ID.")
      return
    }

    const matchedBook = books.find((b) => b.isbn === issueIsbn || b.title.toLowerCase().includes(issueIsbn.toLowerCase()))
    if (!matchedBook) {
      alert("Book not found in inventory.")
      return
    }

    const newLog: CirculationLog = {
      id: Date.now(),
      type: "Issue",
      title: matchedBook.title,
      user: issueUserId,
      time: "Just now",
      status: "Active",
    }

    setCirculationLogs([newLog, ...circulationLogs])
    setIssueIsbn("")
    setIssueUserId("")
    alert(`Successfully issued "${matchedBook.title}" to ${issueUserId}!`)
  }

  const handleReturnBook = (logId: number) => {
    setCirculationLogs((logs) =>
      logs.map((log) => {
        if (log.id === logId) {
          return { ...log, type: "Return", status: "Success", time: "Just now" }
        }
        return log
      })
    )
    alert("Return processed successfully!")
  }

  const handleToggleTask = (id: number) => {
    setTasks(tasks.map(t => t.id === id ? { ...t, completed: !t.completed } : t))
  }

  const handleProfileSave = (e: React.FormEvent) => {
    e.preventDefault()
    setSaveSuccess(true)
    setTimeout(() => setSaveSuccess(false), 3000)
  }

  const filteredBooks = books.filter(
    (b) =>
      b.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      b.author.toLowerCase().includes(searchQuery.toLowerCase()) ||
      b.isbn.includes(searchQuery)
  )

  const totalBooksCount = books.reduce((acc, curr) => acc + curr.quantity, 0)
  const booksGoingOut = circulationLogs.filter(log => log.type === "Issue" && log.status === "Active").length
  const booksOrderedCount = orderedBooks.reduce((acc, curr) => acc + curr.quantity, 0)

  let headerInfo = {
    title: "Librarian Desk",
    subtitle: "Smart operations & inventory control.",
    accent: "Operations control"
  }

  if (activeTab === "catalog") {
    headerInfo = {
      title: "Books & Inventory Management",
      subtitle: "Full audit of physical stock, active loans, and new acquisitions.",
      accent: "Inventory Core"
    }
  } else if (activeTab === "readers") {
    headerInfo = {
      title: "Reader Management",
      subtitle: "Manage student and faculty accounts, fines, and desk activity.",
      accent: "User Administration"
    }
  } else if (activeTab === "analytics") {
    headerInfo = {
      title: "Library Operations Analytics",
      subtitle: "Data-driven insights into checkout trends and system uptime.",
      accent: "Impact Analysis"
    }
  } else if (activeTab === "settings") {
    headerInfo = {
      title: "Administrator Settings",
      subtitle: "Manage your librarian profile and institutional preferences.",
      accent: "System Security"
    }
  }

  return (
    <DashboardShell 
      title={headerInfo.title}
      subtitle={headerInfo.subtitle}
      role="Librarian" 
      accent={headerInfo.accent}
      activeTab={activeTab}
      onTabChange={(tab) => setActiveTab(tab)}
    >
      <AnimatePresence mode="wait">
        
        {/* VIEW 1: OVERVIEW */}
        {activeTab === "overview" && (
          <motion.div 
            key="overview"
            initial={{ opacity: 0, y: 5 }} 
            animate={{ opacity: 1, y: 0 }} 
            exit={{ opacity: 0, y: -5 }}
            className="space-y-6"
          >
            <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
              <StatCard label="Loans processed today" value="1,248" delta="+2.5% vs yesterday" icon={Repeat} />
              <StatCard label="Overdue books" value={fines.filter((f) => f.status === "Unpaid").length.toString()} delta="Requiring reminder alerts" icon={Clock} />
              <StatCard label="Pending reservations" value={reservations.length.toString()} delta="Awaiting desk approval" icon={BookMarked} />
              <StatCard label="Total catalog items" value={totalBooksCount.toString()} delta="Items indexed" icon={BookOpen} />
            </div>

            <div className="grid gap-6 lg:grid-cols-3">
              <div className="space-y-6 lg:col-span-2">
                <div className="rounded-2xl glass p-5 shadow-sm">
                  <h2 className="flex items-center gap-2 font-display text-lg font-semibold text-foreground">
                    <Repeat className="h-4 w-4 text-neon" /> Desk Operations: Issue / Return
                  </h2>
                  <p className="mt-0.5 text-xs text-muted-foreground">Quickly issue inventory stock to active student or faculty accounts</p>

                  <form onSubmit={handleIssueBook} className="mt-4 grid gap-4 sm:grid-cols-2">
                    <div>
                      <label className="mb-1.5 block text-xs font-semibold text-muted-foreground">Book ISBN or Title</label>
                      <input
                        type="text"
                        value={issueIsbn}
                        onChange={(e) => setIssueIsbn(e.target.value)}
                        placeholder="e.g. 978-0132350884 or Clean Code"
                        className="w-full rounded-xl border border-white/5 bg-white/5 px-3 py-2.5 text-sm text-foreground outline-none focus:border-neon/30 transition"
                      />
                    </div>
                    <div>
                      <label className="mb-1.5 block text-xs font-semibold text-muted-foreground">Borrower ID</label>
                      <input
                        type="text"
                        value={issueUserId}
                        onChange={(e) => setIssueUserId(e.target.value)}
                        placeholder="e.g. STU-2027-001"
                        className="w-full rounded-xl border border-white/5 bg-white/5 px-3 py-2.5 text-sm text-foreground outline-none focus:border-neon/30 transition"
                      />
                    </div>
                    <div className="flex justify-end sm:col-span-2">
                      <button type="submit" className="rounded-xl bg-neon-gradient px-4 py-2 text-xs font-semibold text-neon-foreground transition hover:shadow-glow">
                        Issue Asset
                      </button>
                    </div>
                  </form>
                </div>

                <div className="rounded-2xl glass p-5 shadow-sm">
                  <h2 className="flex items-center gap-2 font-display text-lg font-semibold text-foreground">
                    <BookOpen className="h-4 w-4 text-neon" /> Recent Circulation Stream
                  </h2>
                  <div className="mt-4 space-y-2">
                    {circulationLogs.slice(0, 5).map((log) => (
                      <div key={log.id} className="flex items-center justify-between rounded-xl border border-white/5 bg-white/5 p-3.5 transition hover:bg-white/10">
                        <div>
                          <div className="flex items-center gap-2">
                            <span className={`rounded px-2 py-0.5 text-[10px] font-semibold ${log.type === "Issue" ? "bg-blue-500/20 text-blue-300" : "bg-emerald-500/20 text-emerald-300"}`}>
                              {log.type}
                            </span>
                            <span className="text-sm font-semibold text-foreground">{log.title}</span>
                          </div>
                          <div className="mt-1 text-xs text-muted-foreground">{log.user} · {log.time}</div>
                        </div>
                        {log.type === "Issue" && log.status === "Active" && (
                          <button onClick={() => handleReturnBook(log.id)} className="text-[11px] text-neon hover:underline">Check-In</button>
                        )}
                      </div>
                    ))}
                  </div>
                </div>
              </div>

              <div className="space-y-6">
                <div className="rounded-2xl glass p-5 shadow-sm h-fit">
                  <h2 className="flex items-center gap-2 font-display text-base font-semibold text-foreground">
                    <Bell className="h-4 w-4 text-neon" /> Operational Alerts
                  </h2>
                  <div className="mt-4 space-y-3">
                    <div className="rounded-xl border border-amber-500/20 bg-amber-500/5 p-3 text-xs">
                      <div className="font-semibold text-amber-200">Inventory Audit Required</div>
                      <p className="mt-1 text-amber-300/80">Aisle B-4 has mismatched RFID counts. Schedule manual check.</p>
                    </div>
                    <div className="rounded-xl border border-neon/20 bg-neon/5 p-3 text-xs">
                      <div className="font-semibold text-neon">New Procurement Arrived</div>
                      <p className="mt-1 text-muted-foreground">10 copies of "Generative AI in Practice" are waiting in the Loading Bay.</p>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </motion.div>
        )}

        {/* VIEW 2: BOOKS TAB (Requested: Metrics & Librarian Tasks) */}
        {activeTab === "catalog" && (
          <motion.div 
            key="catalog"
            initial={{ opacity: 0, y: 5 }} 
            animate={{ opacity: 1, y: 0 }} 
            exit={{ opacity: 0, y: -5 }}
            className="space-y-6"
          >
            {/* Books Dashboard Metrics */}
            <div className="grid gap-4 sm:grid-cols-3">
              <StatCard label="Total Books in Library" value={totalBooksCount.toString()} delta="Current physical stock" icon={Database} />
              <StatCard label="Books Currently Out" value={booksGoingOut.toString()} delta="Active circulations" icon={Repeat} />
              <StatCard label="Books Ordered" value={booksOrderedCount.toString()} delta="Pending acquisitions" icon={ShoppingCart} />
            </div>

            <div className="grid gap-6 lg:grid-cols-[1fr_350px]">
              <div className="space-y-6">
                {/* Inventory Management Table/Grid */}
                <div className="rounded-2xl glass p-5 shadow-sm">
                  <div className="flex flex-wrap items-center justify-between gap-4">
                    <div>
                      <h2 className="flex items-center gap-2 font-display text-lg font-semibold text-foreground">
                        <BookOpen className="h-4 w-4 text-neon" /> Books Inventory Control
                      </h2>
                      <p className="mt-0.5 text-xs text-muted-foreground">Manage physical copies, shelf locations, and metadata cataloging.</p>
                    </div>
                    <div className="flex items-center gap-3">
                       <div className="flex items-center gap-1 rounded-xl bg-white/5 p-1 border border-white/5">
                        <button onClick={() => setViewMode("grid")} className={`p-2 rounded-lg ${viewMode === "grid" ? "bg-neon-gradient text-neon-foreground" : "text-muted-foreground hover:text-foreground"}`}>
                          <LayoutGrid className="h-4 w-4" />
                        </button>
                        <button onClick={() => setViewMode("table")} className={`p-2 rounded-lg ${viewMode === "table" ? "bg-neon-gradient text-neon-foreground" : "text-muted-foreground hover:text-foreground"}`}>
                          <List className="h-4 w-4" />
                        </button>
                      </div>
                      <div className="flex items-center gap-2 rounded-xl border border-white/5 bg-white/5 px-3 py-2 text-xs">
                        <Search className="h-3.5 w-3.5 text-muted-foreground" />
                        <input value={searchQuery} onChange={(e) => setSearchQuery(e.target.value)} placeholder="Search ISBN, Title..." className="bg-transparent outline-none" />
                      </div>
                    </div>
                  </div>

                  <div className="mt-6">
                    {viewMode === "table" ? (
                      <div className="overflow-x-auto">
                        <table className="w-full border-collapse text-left text-xs">
                          <thead>
                            <tr className="border-b border-white/10 font-semibold text-muted-foreground">
                              <th className="py-2.5">ISBN</th>
                              <th className="py-2.5">Title / Author</th>
                              <th className="py-2.5">Stock</th>
                              <th className="py-2.5">Shelf Location</th>
                              <th className="py-2.5 text-right">Actions</th>
                            </tr>
                          </thead>
                          <tbody className="divide-y divide-white/5">
                            {filteredBooks.map((b) => (
                              <tr key={b.isbn} className="transition hover:bg-white/5">
                                <td className="py-3 font-mono text-muted-foreground">{b.isbn}</td>
                                <td className="py-3">
                                  <div className="font-medium text-foreground">{b.title}</div>
                                  <div className="text-[10px] text-muted-foreground">{b.author}</div>
                                </td>
                                <td className="py-3 font-semibold text-foreground">{b.quantity}</td>
                                <td className="py-3 text-muted-foreground">{b.location}</td>
                                <td className="py-3 text-right">
                                  <button onClick={() => handleDeleteBook(b.isbn)} className="text-rose-400 hover:text-rose-300">
                                    <Trash2 className="h-3.5 w-3.5" />
                                  </button>
                                </td>
                              </tr>
                            ))}
                          </tbody>
                        </table>
                      </div>
                    ) : (
                      <div className="grid gap-4 grid-cols-2 sm:grid-cols-3 md:grid-cols-4">
                        {filteredBooks.map((b) => (
                          <BookCard
                            key={b.isbn}
                            title={b.title}
                            author={b.author}
                            isbn={b.isbn}
                            category={b.category}
                            coverColor={b.cover}
                            onBorrow={() => alert(`Reviewing stock for ${b.title}`)}
                            onDetails={() => alert(`Location: ${b.location}`)}
                          />
                        ))}
                      </div>
                    )}
                  </div>
                </div>

                {/* Ordered Books Section */}
                <div className="rounded-2xl glass p-5 shadow-sm">
                  <h2 className="flex items-center gap-2 font-display text-lg font-semibold text-foreground">
                    <ShoppingCart className="h-4 w-4 text-neon" /> Procurement & Ordered Books
                  </h2>
                  <p className="mt-0.5 text-xs text-muted-foreground">Track new acquisition orders and expected delivery timelines.</p>

                  <div className="mt-4 space-y-3">
                    {orderedBooks.map((order) => (
                      <div key={order.id} className="flex items-center justify-between rounded-xl border border-white/5 bg-white/5 p-4">
                        <div>
                          <div className="text-sm font-semibold text-foreground">{order.title}</div>
                          <div className="text-xs text-muted-foreground">by {order.author} · <span className="text-neon">{order.quantity} units</span></div>
                        </div>
                        <div className="text-right">
                          <span className={`rounded-full px-2 py-0.5 text-[10px] font-bold ${order.status === "Shipped" ? "bg-emerald-500/20 text-emerald-300" : "bg-blue-500/20 text-blue-300"}`}>
                            {order.status}
                          </span>
                          <div className="mt-1 text-[10px] text-muted-foreground">ETA: {order.expectedDate}</div>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              </div>

              {/* Librarian Task Board (User Request) */}
              <div className="space-y-6">
                <div className="rounded-2xl border border-neon/20 glass p-5 shadow-sm">
                  <h2 className="flex items-center gap-2 font-display text-base font-semibold text-foreground">
                    <ClipboardList className="h-4 w-4 text-neon" /> Librarian Task Board
                  </h2>
                  <p className="mt-1 text-[11px] text-muted-foreground font-medium">Core operational tasks for books & inventory maintenance.</p>
                  
                  <div className="mt-4 space-y-2">
                    {tasks.map((task) => (
                      <div 
                        key={task.id} 
                        onClick={() => handleToggleTask(task.id)}
                        className={`group flex cursor-pointer items-start gap-3 rounded-xl border p-3 transition ${task.completed ? "border-white/5 bg-white/5 opacity-50" : "border-white/10 bg-white/5 hover:border-neon/30"}`}
                      >
                        <div className={`mt-0.5 grid h-4 w-4 shrink-0 place-items-center rounded border ${task.completed ? "border-neon bg-neon text-neon-foreground" : "border-white/20"}`}>
                          {task.completed && <Check className="h-3 w-3" />}
                        </div>
                        <div className="flex-1">
                          <div className={`text-xs font-medium ${task.completed ? "line-through text-muted-foreground" : "text-foreground"}`}>
                            {task.task}
                          </div>
                          <div className={`mt-1 text-[9px] font-bold uppercase tracking-wider ${task.priority === "High" ? "text-rose-400" : task.priority === "Medium" ? "text-amber-400" : "text-sky-400"}`}>
                            {task.priority} Priority
                          </div>
                        </div>
                      </div>
                    ))}
                  </div>

                  <button className="mt-4 flex w-full items-center justify-center gap-1.5 rounded-xl border border-dashed border-white/20 py-2.5 text-xs text-muted-foreground hover:border-neon/50 hover:text-neon transition">
                    <Plus className="h-3.5 w-3.5" /> Add New Task
                  </button>
                </div>

                {/* Add New Book Form (Moved from original) */}
                <div className="rounded-2xl glass p-5 shadow-sm">
                  <h2 className="flex items-center gap-2 font-display text-base font-semibold text-foreground">
                    <Plus className="h-4 w-4 text-neon" /> Index New Title
                  </h2>
                  <form onSubmit={handleAddBook} className="mt-4 space-y-3 text-[11px]">
                    <input value={newTitle} onChange={(e) => setNewTitle(e.target.value)} placeholder="Book Title" className="w-full rounded-lg border border-white/5 bg-white/5 px-3 py-2 outline-none focus:border-neon/30" />
                    <input value={newAuthor} onChange={(e) => setNewAuthor(e.target.value)} placeholder="Author" className="w-full rounded-lg border border-white/5 bg-white/5 px-3 py-2 outline-none focus:border-neon/30" />
                    <input value={newIsbn} onChange={(e) => setNewIsbn(e.target.value)} placeholder="ISBN" className="w-full rounded-lg border border-white/5 bg-white/5 px-3 py-2 outline-none focus:border-neon/30 font-mono" />
                    <div className="grid grid-cols-2 gap-2">
                      <input type="number" value={newQuantity} onChange={(e) => setNewQuantity(parseInt(e.target.value))} className="rounded-lg border border-white/5 bg-white/5 px-3 py-2 outline-none focus:border-neon/30" />
                      <select value={newCategory} onChange={(e) => setNewCategory(e.target.value)} className="rounded-lg border border-white/5 bg-white/5 px-3 py-2 outline-none focus:border-neon/30">
                        <option>Computer Science</option>
                        <option>Software Engineering</option>
                        <option>Mathematics</option>
                      </select>
                    </div>
                    <button type="submit" className="w-full rounded-xl bg-neon-gradient py-2 font-bold text-neon-foreground hover:shadow-glow transition">
                      Add to Stock
                    </button>
                  </form>
                </div>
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
             <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
              <StatCard label="Active Students" value="4,280" icon={Users} />
              <StatCard label="Active Faculty" value="215" icon={Shield} />
              <StatCard label="Total Fines Outstanding" value="$420.00" delta="12 Unpaid" icon={Clock} />
              <StatCard label="New Registrations" value="12" delta="This week" icon={User} />
            </div>

            <div className="rounded-2xl glass p-5 shadow-sm">
              <h2 className="flex items-center gap-2 font-display text-lg font-semibold text-foreground">
                <Users className="h-4 w-4 text-neon" /> Desk Management: Reservations & Fines
              </h2>
              <div className="mt-6 grid gap-6 lg:grid-cols-2">
                <div className="space-y-4">
                  <h3 className="text-sm font-semibold text-foreground flex items-center gap-2">
                    <BookMarked className="h-4 w-4 text-neon" /> Pending Reservations
                  </h3>
                  {reservations.map(res => (
                    <div key={res.id} className="rounded-xl border border-white/5 bg-white/5 p-4 flex justify-between items-center">
                      <div>
                        <div className="text-sm font-semibold text-foreground">{res.title}</div>
                        <div className="text-xs text-muted-foreground">{res.user}</div>
                      </div>
                      <div className="flex gap-2">
                        <button onClick={() => handleApproveReservation(res.id)} className="rounded-lg bg-neon-gradient px-3 py-1 text-[11px] font-bold text-neon-foreground">Approve</button>
                        <button onClick={() => handleDeclineReservation(res.id)} className="rounded-lg border border-white/10 bg-white/5 px-3 py-1 text-[11px] text-muted-foreground">Decline</button>
                      </div>
                    </div>
                  ))}
                </div>

                <div className="space-y-4">
                  <h3 className="text-sm font-semibold text-foreground flex items-center gap-2">
                    <Clock className="h-4 w-4 text-rose-400" /> Outstanding Fines
                  </h3>
                  {fines.map(fine => (
                    <div key={fine.id} className="rounded-xl border border-white/5 bg-white/5 p-4 flex justify-between items-center">
                      <div>
                        <div className="text-sm font-semibold text-foreground">{fine.user}</div>
                        <div className="text-xs text-muted-foreground">{fine.title} · <span className="text-rose-400">{fine.daysOverdue} days</span></div>
                      </div>
                      <div className="text-right">
                        <div className="text-sm font-bold text-neon">${fine.fineAmount.toFixed(2)}</div>
                        <button onClick={() => handleCollectFine(fine.id)} className="text-[10px] text-muted-foreground hover:text-neon underline">Collect Payment</button>
                      </div>
                    </div>
                  ))}
                </div>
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
            <div className="rounded-2xl glass p-5 shadow-sm">
              <h2 className="flex items-center gap-2 font-display text-lg font-semibold text-foreground">
                <BarChart3 className="h-4 w-4 text-neon" /> Checkout Performance & Turnover
              </h2>
              <div className="mt-8 flex h-48 items-end justify-between gap-2 border-b border-l border-white/10 pb-2 pl-2">
                {[
                  { label: "Mon", val: "h-24", amount: 480 },
                  { label: "Tue", val: "h-28", amount: 560 },
                  { label: "Wed", val: "h-36", amount: 720 },
                  { label: "Thu", val: "h-32", amount: 640 },
                  { label: "Fri", val: "h-40", amount: 800 },
                  { label: "Sat", val: "h-14", amount: 280 },
                  { label: "Sun", val: "h-10", amount: 200 },
                ].map((bar, i) => (
                  <div key={i} className="flex-1 flex flex-col items-center">
                    <div className={`w-full rounded-t-lg bg-neon-gradient opacity-80 ${bar.val}`} />
                    <span className="mt-2 text-[10px] text-muted-foreground">{bar.label}</span>
                  </div>
                ))}
              </div>
            </div>

            <div className="rounded-2xl glass p-5 shadow-sm">
              <h2 className="flex items-center gap-2 font-display text-lg font-semibold text-foreground">
                <Sparkles className="h-4 w-4 text-neon" /> Lumi AI System Insights
              </h2>
              <div className="mt-4 grid gap-4 sm:grid-cols-2">
                <div className="rounded-xl bg-white/5 p-4 border border-white/5">
                  <div className="font-semibold text-neon">Usage Spike Predicted</div>
                  <p className="mt-2 text-xs text-muted-foreground leading-relaxed">
                    Based on upcoming CS exams, we predict a <span className="font-bold text-foreground">45% increase</span> in Algorithms & Data Structures checkout requests next week. Prepare Aisle A.
                  </p>
                </div>
                <div className="rounded-xl bg-white/5 p-4 border border-white/5">
                  <div className="font-semibold text-amber-400">Inventory Alert</div>
                  <p className="mt-2 text-xs text-muted-foreground leading-relaxed">
                    "Clean Code" has a waiting list of 12 readers. AI suggests procuring <span className="font-bold text-foreground">4 additional physical copies</span> to meet semester demand.
                  </p>
                </div>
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
                <User className="h-5 w-5 text-neon" /> Librarian Administrator Profile
              </h2>
              <p className="text-xs text-muted-foreground mt-0.5">Manage your administrative credentials and institutional access keys.</p>

              {saveSuccess && (
                <motion.div initial={{ opacity: 0, y: -10 }} animate={{ opacity: 1, y: 0 }} className="mt-4 flex items-center gap-2 rounded-lg border border-emerald-500/30 bg-emerald-500/10 px-3 py-2 text-xs text-emerald-300">
                  <Check className="h-4 w-4" /> Profile credentials updated successfully!
                </motion.div>
              )}

              <form onSubmit={handleProfileSave} className="mt-6 space-y-4 text-xs">
                <div className="grid gap-4 sm:grid-cols-2">
                  <div>
                    <label className="block font-semibold text-muted-foreground mb-1.5">Full Name</label>
                    <div className="flex items-center gap-2 rounded-xl bg-white/5 border border-white/5 px-3 py-2 focus-within:border-neon/30 transition">
                      <User className="h-4 w-4 text-muted-foreground" />
                      <input type="text" value={profileName} onChange={(e) => setProfileName(e.target.value)} className="w-full bg-transparent text-sm outline-none text-foreground" />
                    </div>
                  </div>
                  <div>
                    <label className="block font-semibold text-muted-foreground mb-1.5">Librarian ID</label>
                    <div className="flex items-center gap-2 rounded-xl bg-white/5 border border-white/5 px-3 py-2 focus-within:border-neon/30 transition">
                      <Shield className="h-4 w-4 text-muted-foreground" />
                      <input type="text" value={profileId} onChange={(e) => setProfileId(e.target.value)} className="w-full bg-transparent text-sm outline-none text-foreground font-mono" />
                    </div>
                  </div>
                </div>

                <div className="grid gap-4 sm:grid-cols-2">
                  <div>
                    <label className="block font-semibold text-muted-foreground mb-1.5">Department</label>
                    <div className="flex items-center gap-2 rounded-xl bg-white/5 border border-white/5 px-3 py-2 focus-within:border-neon/30 transition">
                      <Database className="h-4 w-4 text-muted-foreground" />
                      <input type="text" value={profileDept} onChange={(e) => setProfileDept(e.target.value)} className="w-full bg-transparent text-sm outline-none text-foreground" />
                    </div>
                  </div>
                  <div>
                    <label className="block font-semibold text-muted-foreground mb-1.5">Email</label>
                    <div className="flex items-center gap-2 rounded-xl bg-white/5 border border-white/5 px-3 py-2 focus-within:border-neon/30 transition">
                      <Mail className="h-4 w-4 text-muted-foreground" />
                      <input type="email" value={profileEmail} onChange={(e) => setProfileEmail(e.target.value)} className="w-full bg-transparent text-sm outline-none text-foreground" />
                    </div>
                  </div>
                </div>

                <div className="flex justify-end pt-2">
                  <button type="submit" className="rounded-xl bg-neon-gradient px-5 py-2.5 text-xs font-bold text-neon-foreground transition hover:shadow-glow">
                    Save Administrator Updates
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
