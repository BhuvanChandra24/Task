"use client";

import { useState } from "react";
import useTaskStore from "@/store/taskStore";

const PRIORITIES = ["Low", "Medium", "High"];

export default function TaskForm() {
  const addTask = useTaskStore((s) => s.addTask);

  const [title, setTitle] = useState("");
  const [priority, setPriority] = useState("Medium");
  const [error, setError] = useState("");
  const [submitted, setSubmitted] = useState(false);

  const handleAdd = () => {
    if (!title.trim()) {
      setError("Task title is required.");
      return;
    }
    setError("");
    addTask(title, priority);
    setTitle("");
    setPriority("Medium");

    // Brief success flash
    setSubmitted(true);
    setTimeout(() => setSubmitted(false), 1800);
  };

  const handleKeyDown = (e) => {
    if (e.key === "Enter") handleAdd();
  };

  return (
    <div className="bg-white rounded-2xl shadow-card border border-slate-100 p-6">
      {/* Card header */}
      <div className="flex items-center gap-3 mb-5">
        <div className="w-9 h-9 rounded-xl bg-brand-500 flex items-center justify-center flex-shrink-0">
          <svg
            className="w-4 h-4 text-white"
            fill="none"
            viewBox="0 0 24 24"
            stroke="currentColor"
            strokeWidth={2.5}
          >
            <path strokeLinecap="round" strokeLinejoin="round" d="M12 4v16m8-8H4" />
          </svg>
        </div>
        <div>
          <h2 className="text-sm font-semibold text-slate-800 leading-none">
            Add a new task
          </h2>
          <p className="text-xs text-slate-400 mt-0.5">Fill in the details below</p>
        </div>
      </div>

      {/* Form fields */}
      <div className="flex flex-col sm:flex-row gap-3">
        {/* Title input */}
        <div className="flex-1 min-w-0">
          <input
            type="text"
            placeholder="What needs to be done?"
            value={title}
            onChange={(e) => {
              setTitle(e.target.value);
              if (error) setError("");
            }}
            onKeyDown={handleKeyDown}
            className={`w-full px-4 py-2.5 rounded-xl border text-sm text-slate-800 placeholder-slate-400 bg-slate-50 transition-all outline-none focus:bg-white focus:ring-2 focus:ring-brand-400 focus:border-transparent ${
              error ? "border-red-400 ring-2 ring-red-100" : "border-slate-200"
            }`}
          />
          {error && (
            <p className="mt-1.5 text-xs text-red-500 flex items-center gap-1 animate-fade-in">
              <svg
                className="w-3 h-3"
                fill="currentColor"
                viewBox="0 0 20 20"
              >
                <path
                  fillRule="evenodd"
                  d="M18 10a8 8 0 11-16 0 8 8 0 0116 0zm-8-3a1 1 0 00-.867.5 1 1 0 11-1.731-1A3 3 0 0113 8a3.001 3.001 0 01-2 2.83V11a1 1 0 11-2 0v-1a1 1 0 011-1 1 1 0 100-2zm0 8a1 1 0 100-2 1 1 0 000 2z"
                  clipRule="evenodd"
                />
              </svg>
              {error}
            </p>
          )}
        </div>

        {/* Priority dropdown */}
        <div className="sm:w-36">
          <div className="relative">
            <select
              value={priority}
              onChange={(e) => setPriority(e.target.value)}
              className="w-full appearance-none px-4 py-2.5 pr-9 rounded-xl border border-slate-200 text-sm text-slate-700 bg-slate-50 transition-all outline-none focus:bg-white focus:ring-2 focus:ring-brand-400 focus:border-transparent cursor-pointer"
            >
              {PRIORITIES.map((p) => (
                <option key={p} value={p}>
                  {p} Priority
                </option>
              ))}
            </select>
            {/* Custom caret */}
            <div className="pointer-events-none absolute inset-y-0 right-3 flex items-center">
              <svg
                className="w-3.5 h-3.5 text-slate-400"
                fill="none"
                viewBox="0 0 24 24"
                stroke="currentColor"
                strokeWidth={2}
              >
                <path strokeLinecap="round" strokeLinejoin="round" d="M19 9l-7 7-7-7" />
              </svg>
            </div>
          </div>
        </div>

        {/* Submit button */}
        <button
          onClick={handleAdd}
          className={`sm:w-auto px-6 py-2.5 rounded-xl text-sm font-semibold text-white transition-all active:scale-95 flex items-center justify-center gap-2 ${
            submitted
              ? "bg-emerald-500 cursor-default"
              : "bg-brand-500 hover:bg-brand-600 shadow-sm hover:shadow-md"
          }`}
        >
          {submitted ? (
            <>
              <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2.5}>
                <path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" />
              </svg>
              Added!
            </>
          ) : (
            <>
              <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2.5}>
                <path strokeLinecap="round" strokeLinejoin="round" d="M12 4v16m8-8H4" />
              </svg>
              Add Task
            </>
          )}
        </button>
      </div>
    </div>
  );
}
