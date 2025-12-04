import React from "react";

const Breadcrumbs = ({ course, topic, subtopic }) => {
  return (
    <nav
      className="mb-3 text-xs text-slate-400"
      aria-label="Breadcrumb for current course position"
    >
      <ol className="flex flex-wrap items-center gap-1">
        <li>
          <span className="text-slate-500">Course</span>
        </li>
        <li aria-hidden="true">›</li>
        <li>
          <span className="text-slate-200">{course?.title ?? "—"}</span>
        </li>
        <li aria-hidden="true">›</li>
        <li>
          <span className="text-slate-200">{topic?.title ?? "—"}</span>
        </li>
        <li aria-hidden="true">›</li>
        <li>
          <span className="text-slate-50 font-medium">
            {subtopic?.title ?? "—"}
          </span>
        </li>
      </ol>
    </nav>
  );
};

export default Breadcrumbs;
