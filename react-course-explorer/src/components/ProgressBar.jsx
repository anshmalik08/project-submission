import React from "react";

const ProgressBar = ({ value, className = "" }) => {
  const clamped = Math.max(0, Math.min(100, value ?? 0));
  return (
    <div
      className={`h-1.5 w-full rounded-full bg-slate-800 overflow-hidden ${className}`}
      aria-hidden="true"
    >
      <div
        className="h-full rounded-full bg-sky-500"
        style={{ width: `${clamped}%` }}
      />
    </div>
  );
};

export default ProgressBar;
