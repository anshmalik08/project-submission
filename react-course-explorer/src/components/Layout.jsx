import React from "react";
import { NavLink, Outlet } from "react-router-dom";

const Layout = () => {
  return (
    <div className="min-h-screen flex flex-col">
      <header className="border-b border-slate-800 bg-slate-900/80 backdrop-blur">
        <div className="mx-auto max-w-6xl px-4 py-3 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <span className="inline-flex h-8 w-8 items-center justify-center rounded-lg bg-sky-500 text-slate-900 font-bold">
              CE
            </span>
            <div>
              <h1 className="text-lg font-semibold">Course Explorer</h1>
              <p className="text-xs text-slate-400">
                React Intern Take-Home Assignment
              </p>
            </div>
          </div>
          <nav
            className="flex gap-2"
            aria-label="Main navigation between learner and admin views"
          >
            <NavLink
              to="/"
              end
              className={({ isActive }) =>
                `px-3 py-1.5 rounded-lg text-sm font-medium outline-none focus-visible:ring-2 focus-visible:ring-sky-500 ${
                  isActive
                    ? "bg-sky-500 text-slate-900"
                    : "text-slate-200 hover:bg-slate-800"
                }`
              }
            >
              Courses
            </NavLink>
            <NavLink
              to="/admin"
              className={({ isActive }) =>
                `px-3 py-1.5 rounded-lg text-sm font-medium outline-none focus-visible:ring-2 focus-visible:ring-sky-500 ${
                  isActive
                    ? "bg-emerald-500 text-slate-900"
                    : "text-slate-200 hover:bg-slate-800"
                }`
              }
            >
              Admin
            </NavLink>
          </nav>
        </div>
      </header>
      <main className="flex-1">
        <div className="mx-auto max-w-6xl px-4 py-4">
          <Outlet />
        </div>
      </main>
    </div>
  );
};

export default Layout;
