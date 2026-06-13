"use client";

import useTaskStore from "@/store/taskStore";
import TaskItem from "@/components/TaskItem";
import FilterButtons from "@/components/FilterButtons";

export default function TaskList() {
  const getFilteredTasks = useTaskStore((s) => s.getFilteredTasks);
  const activeFilter = useTaskStore((s) => s.activeFilter);
  const tasks = useTaskStore((s) => s.tasks);

  const filtered = getFilteredTasks();
  const totalDone = tasks.filter((t) => t.done).length;
  const progress = tasks.length > 0 ? Math.round((totalDone / tasks.length) * 100) : 0;

  return (
    <div className="space-y-5">
      {/* Section header row */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
        <FilterButtons />

        {/* Progress indicator */}
        {tasks.length > 0 && (
          <div className="flex items-center gap-3 text-xs text-slate-500">
            <div className="hidden sm:flex items-center gap-1.5">
              <span className="font-medium text-slate-700">{totalDone}</span>
              of
              <span className="font-medium text-slate-700">{tasks.length}</span>
              done
            </div>
            <div className="w-24 h-1.5 bg-slate-200 rounded-full overflow-hidden">
              <div
                className="h-full bg-brand-500 rounded-full transition-all duration-500"
                style={{ width: `${progress}%` }}
              />
            </div>
            <span className="font-semibold text-brand-600">{progress}%</span>
          </div>
        )}
      </div>

      {/* Task items */}
      {filtered.length > 0 ? (
        <div className="space-y-2.5">
          {filtered.map((task) => (
            <TaskItem key={task.id} task={task} />
          ))}
        </div>
      ) : (
        <EmptyState filter={activeFilter} hasAnyTasks={tasks.length > 0} />
      )}
    </div>
  );
}

/* ─── Empty state ─── */
function EmptyState({ filter, hasAnyTasks }) {
  const isFiltered = filter !== "All" && hasAnyTasks;

  return (
    <div className="flex flex-col items-center justify-center py-20 text-center animate-fade-in">
      {/* Illustration */}
      <div className="w-16 h-16 rounded-2xl bg-brand-50 flex items-center justify-center mb-4">
        <svg
          className="w-8 h-8 text-brand-400"
          fill="none"
          viewBox="0 0 24 24"
          stroke="currentColor"
          strokeWidth={1.5}
        >
          {isFiltered ? (
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              d="M3 4a1 1 0 011-1h16a1 1 0 011 1v2a1 1 0 01-.293.707L13 13.414V19a1 1 0 01-.553.894l-4 2A1 1 0 017 21v-7.586L3.293 6.707A1 1 0 013 6V4z"
            />
          ) : (
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2"
            />
          )}
        </svg>
      </div>

      <h3 className="text-base font-semibold text-slate-700 mb-1">
        {isFiltered ? `No ${filter.toLowerCase()} tasks` : "No tasks yet"}
      </h3>
      <p className="text-sm text-slate-400 max-w-xs">
        {isFiltered
          ? `Switch to "All" to see every task, or change the filter above.`
          : "Create your first task using the form above. It takes just a second!"}
      </p>
    </div>
  );
}
