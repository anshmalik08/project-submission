import React from "react";

const EmptyState = ({ message }) => {
  return (
    <div className="border border-dashed border-slate-700 rounded-2xl bg-slate-900/60 p-4 text-center">
      <p className="text-sm text-slate-300">{message}</p>
    </div>
  );
};

export default EmptyState;
