"use client";

import useTaskStore from "@/store/taskStore";

const FILTERS = ["All", "Pending", "Done"];

export default function FilterButtons() {
  const activeFilter = useTaskStore((s) => s.activeFilter);
  const setFilter = useTaskStore((s) => s.setFilter);
  const tasks = useTaskStore((s) => s.tasks);

  // Count badges per filter
  const counts = {
    All: tasks.length,
    Pending: tasks.filter((t) => !t.done).length,
    Done: tasks.filter((t) => t.done).length,
  };

  return (
    <div className="flex items-center gap-2 flex-wrap">
      <span className="text-xs font-medium text-slate-400 uppercase tracking-wider mr-1 hidden sm:block">
        Filter
      </span>
      {FILTERS.map((filter) => {
        const isActive = activeFilter === filter;
        return (
          <button
            key={filter}
            onClick={() => setFilter(filter)}
            className={`inline-flex items-center gap-2 px-4 py-1.5 rounded-full text-sm font-medium transition-all active:scale-95 ${
              isActive
                ? "bg-brand-500 text-white shadow-sm"
                : "bg-white text-slate-600 border border-slate-200 hover:border-brand-300 hover:text-brand-600"
            }`}
          >
            {filter}
            <span
              className={`inline-flex items-center justify-center w-5 h-5 rounded-full text-xs font-semibold leading-none ${
                isActive
                  ? "bg-white/25 text-white"
                  : "bg-slate-100 text-slate-500"
              }`}
            >
              {counts[filter]}
            </span>
          </button>
        );
      })}
    </div>
  );
}
