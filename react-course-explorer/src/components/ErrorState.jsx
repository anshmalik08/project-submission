import React from "react";

const ErrorState = ({ message }) => {
  return (
    <div className="border border-rose-700 rounded-2xl bg-rose-950/40 p-4">
      <p className="text-sm text-rose-100">{message}</p>
    </div>
  );
};

export default ErrorState;
