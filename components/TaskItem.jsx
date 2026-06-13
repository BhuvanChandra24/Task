"use client";

import useTaskStore from "@/store/taskStore";

/* ─── Priority config ─── */
const PRIORITY_CONFIG = {
  High: {
    dot: "bg-red-500",
    badge: "bg-red-50 text-red-600 border-red-200",
    label: "High",
  },
  Medium: {
    dot: "bg-amber-400",
    badge: "bg-amber-50 text-amber-600 border-amber-200",
    label: "Medium",
  },
  Low: {
    dot: "bg-emerald-500",
    badge: "bg-emerald-50 text-emerald-600 border-emerald-200",
    label: "Low",
  },
};

/* ─── Status config ─── */
const STATUS_CONFIG = {
  done: {
    badge: "bg-emerald-50 text-emerald-600 border-emerald-200",
    label: "Done",
    icon: (
      <svg className="w-3 h-3" fill="currentColor" viewBox="0 0 20 20">
        <path
          fillRule="evenodd"
          d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z"
          clipRule="evenodd"
        />
      </svg>
    ),
  },
  pending: {
    badge: "bg-orange-50 text-orange-600 border-orange-200",
    label: "Pending",
    icon: (
      <svg className="w-3 h-3" fill="currentColor" viewBox="0 0 20 20">
        <path
          fillRule="evenodd"
          d="M10 18a8 8 0 100-16 8 8 0 000 16zm1-12a1 1 0 10-2 0v4a1 1 0 00.293.707l2.828 2.829a1 1 0 101.415-1.415L11 9.586V6z"
          clipRule="evenodd"
        />
      </svg>
    ),
  },
};

function formatDate(iso) {
  return new Intl.DateTimeFormat("en-IN", {
    day: "numeric",
    month: "short",
    hour: "2-digit",
    minute: "2-digit",
  }).format(new Date(iso));
}

export default function TaskItem({ task }) {
  const toggleDone = useTaskStore((s) => s.toggleDone);

  const priorityConfig = PRIORITY_CONFIG[task.priority] ?? PRIORITY_CONFIG.Low;
  const statusKey = task.done ? "done" : "pending";
  const statusConfig = STATUS_CONFIG[statusKey];

  return (
    <div
      className={`group bg-white rounded-2xl border transition-all duration-200 shadow-card hover:shadow-card-hover animate-slide-in ${
        task.done ? "border-slate-100 opacity-75" : "border-slate-100"
      }`}
    >
      <div className="flex items-center gap-4 px-5 py-4">
        {/* Priority dot accent */}
        <div
          className={`w-2 h-2 rounded-full flex-shrink-0 ${priorityConfig.dot}`}
        />

        {/* Title + meta */}
        <div className="flex-1 min-w-0">
          <p
            className={`text-sm font-medium leading-snug truncate ${
              task.done ? "line-through text-slate-400" : "text-slate-800"
            }`}
          >
            {task.title}
          </p>
          {task.createdAt && (
            <p className="text-xs text-slate-400 mt-0.5">
              Added {formatDate(task.createdAt)}
            </p>
          )}
        </div>

        {/* Badges */}
        <div className="flex items-center gap-2 flex-shrink-0">
          {/* Priority badge */}
          <span
            className={`hidden sm:inline-flex items-center gap-1 px-2.5 py-1 rounded-full text-xs font-medium border ${priorityConfig.badge}`}
          >
            {task.priority}
          </span>

          {/* Status badge */}
          <span
            className={`inline-flex items-center gap-1 px-2.5 py-1 rounded-full text-xs font-medium border ${statusConfig.badge}`}
          >
            {statusConfig.icon}
            {statusConfig.label}
          </span>
        </div>

        {/* Toggle button */}
        <button
          onClick={() => toggleDone(task.id)}
          title={task.done ? "Mark as Pending" : "Mark as Done"}
          className={`flex-shrink-0 w-8 h-8 rounded-xl flex items-center justify-center transition-all active:scale-90 text-white text-xs font-semibold ${
            task.done
              ? "bg-slate-100 text-slate-500 hover:bg-orange-100 hover:text-orange-600"
              : "bg-brand-500 hover:bg-brand-600 shadow-sm"
          }`}
        >
          {task.done ? (
            /* Undo icon */
            <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
              <path strokeLinecap="round" strokeLinejoin="round" d="M3 10h10a4 4 0 010 8H7M3 10l4-4M3 10l4 4" />
            </svg>
          ) : (
            /* Check icon */
            <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2.5}>
              <path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" />
            </svg>
          )}
        </button>
      </div>
    </div>
  );
}
