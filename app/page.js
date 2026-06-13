import TaskForm from "@/components/TaskForm";
import TaskList from "@/components/TaskList";

export default function HomePage() {
  return (
    <main className="min-h-screen bg-gradient-to-br from-slate-50 via-brand-50/30 to-slate-100 py-10 px-4">
      <div className="max-w-[900px] mx-auto space-y-6">
        {/* ── Header ── */}
        <Header />

        {/* ── Add Task Form ── */}
        <TaskForm />

        {/* ── Task List with Filters ── */}
        <TaskList />
      </div>
    </main>
  );
}

/* ─── Header component (server, no state needed) ─── */
function Header() {
  return (
    <header className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 pt-2 pb-1">
      {/* Left: wordmark + tagline */}
      <div>
        <div className="flex items-center gap-3 mb-1">
          {/* Logo mark */}
          <div className="w-10 h-10 rounded-2xl bg-brand-500 flex items-center justify-center shadow-md">
            <svg
              className="w-5 h-5 text-white"
              fill="none"
              viewBox="0 0 24 24"
              stroke="currentColor"
              strokeWidth={2.2}
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z"
              />
            </svg>
          </div>
          <h1 className="text-2xl font-bold text-slate-900 tracking-tight">
            Task Manager
          </h1>
        </div>
        <p className="text-sm text-slate-500 pl-[3.25rem]">
          Manage your daily tasks efficiently
        </p>
      </div>

      {/* Right: tech stack badges */}
      <div className="flex items-center gap-2 flex-wrap pl-[3.25rem] sm:pl-0">
        {["Next.js", "Zustand", "Tailwind"].map((tech) => (
          <span
            key={tech}
            className="px-2.5 py-1 rounded-lg bg-white border border-slate-200 text-xs font-medium text-slate-500 shadow-sm"
          >
            {tech}
          </span>
        ))}
      </div>
    </header>
  );
}
