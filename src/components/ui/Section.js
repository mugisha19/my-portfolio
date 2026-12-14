import React from "react";

export const card =
  "rounded-2xl border border-gray-200 dark:border-slate-700 bg-white dark:bg-slate-800/60";

export function Tags({ items }) {
  return (
    <ul className="flex flex-wrap gap-2">
      {items.map((t) => (
        <li
          key={t}
          className="px-3 py-1 rounded-full text-sm bg-blue-50 text-blue-800 dark:bg-slate-700 dark:text-slate-200"
        >
          {t}
        </li>
      ))}
    </ul>
  );
}

export default function Section({ id, title, intro, tint, children }) {
  return (
    <section
      id={id}
      className={`scroll-mt-16 py-20 px-6 text-gray-900 dark:text-white ${
        tint ? "bg-gray-100 dark:bg-slate-800" : "bg-white dark:bg-slate-900"
      }`}
    >
      <div className="max-w-6xl mx-auto">
        <h2 className="text-3xl md:text-4xl font-bold mb-4">{title}</h2>
        {intro && (
          <p className="text-lg text-gray-600 dark:text-slate-300 max-w-2xl mb-10 leading-relaxed">
            {intro}
          </p>
        )}
        {children}
      </div>
    </section>
  );
}
