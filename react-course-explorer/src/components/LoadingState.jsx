import React from "react";

const LoadingState = ({ message }) => {
  return (
    <div className="border border-slate-800 rounded-2xl bg-slate-900/60 p-4 flex items-center gap-3">
      <span className="h-4 w-4 rounded-full border-2 border-sky-500 border-t-transparent animate-spin" />
      <p className="text-sm text-slate-200">{message}</p>
    </div>
  );
};

export default LoadingState;
