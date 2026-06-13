import { create } from "zustand";
import { persist } from "zustand/middleware";

/**
 * Zustand store for Task Manager.
 *
 * State:
 *   tasks        – array of task objects
 *   activeFilter – "All" | "Pending" | "Done"
 *
 * Actions:
 *   addTask(title, priority)   – push a new task
 *   toggleDone(id)             – flip a task's done status
 *   setFilter(filter)          – update the active filter
 *
 * Persisted via localStorage under the key "task-manager-store".
 */

let nextId = 1;

const useTaskStore = create(
  persist(
    (set, get) => ({
      /* ─── State ─── */
      tasks: [],
      activeFilter: "All",

      /* ─── Actions ─── */

      /**
       * Add a new task.
       * @param {string} title     Task title (non-empty, validated in the form)
       * @param {"Low"|"Medium"|"High"} priority
       */
      addTask: (title, priority) => {
        // Use Date.now() + random suffix for collision-safe IDs across refreshes
        const id = `task-${Date.now()}-${Math.random().toString(36).slice(2, 7)}`;
        const newTask = {
          id,
          title: title.trim(),
          priority,
          done: false,
          createdAt: new Date().toISOString(),
        };
        set((state) => ({ tasks: [newTask, ...state.tasks] }));
      },

      /**
       * Toggle a task between Pending and Done.
       * @param {string} id
       */
      toggleDone: (id) => {
        set((state) => ({
          tasks: state.tasks.map((task) =>
            task.id === id ? { ...task, done: !task.done } : task
          ),
        }));
      },

      /**
       * Set the active filter tab.
       * @param {"All"|"Pending"|"Done"} filter
       */
      setFilter: (filter) => set({ activeFilter: filter }),

      /**
       * Derived: tasks filtered by activeFilter.
       * Exposed as a getter so components can call store.getFilteredTasks().
       */
      getFilteredTasks: () => {
        const { tasks, activeFilter } = get();
        if (activeFilter === "Pending") return tasks.filter((t) => !t.done);
        if (activeFilter === "Done") return tasks.filter((t) => t.done);
        return tasks;
      },
    }),
    {
      name: "task-manager-store", // localStorage key
      // Only persist the raw task list and last used filter
      partialize: (state) => ({
        tasks: state.tasks,
        activeFilter: state.activeFilter,
      }),
    }
  )
);

export default useTaskStore;
