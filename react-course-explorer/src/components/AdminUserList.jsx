import React from "react";
import usersData from "../data/users.json";
import LoadingState from "./LoadingState.jsx";
import EmptyState from "./EmptyState.jsx";
import ErrorState from "./ErrorState.jsx";

const AdminUserList = () => {
  const [status, setStatus] = React.useState("loading"); // 'loading' | 'ready' | 'empty' | 'error'
  const [users, setUsers] = React.useState([]);

  React.useEffect(() => {
    // Simulate async loading + basic validation
    const timer = setTimeout(() => {
      try {
        if (!Array.isArray(usersData)) {
          setStatus("error");
          return;
        }
        if (usersData.length === 0) {
          setStatus("empty");
          return;
        }
        setUsers(usersData);
        setStatus("ready");
      } catch (e) {
        setStatus("error");
      }
    }, 400);

    return () => clearTimeout(timer);
  }, []);

  if (status === "loading") {
    return (
      <LoadingState message="Loading users from JSON. Please wait..." />
    );
  }

  if (status === "error") {
    return (
      <ErrorState message="Could not load users. The JSON file may be invalid." />
    );
  }

  if (status === "empty") {
    return <EmptyState message="No users found in users.json." />;
  }

  return (
    <section
      aria-label="Admin users list"
      className="border border-slate-800 rounded-2xl bg-slate-900/70 backdrop-blur p-4"
    >
      <header className="flex items-center justify-between mb-3">
        <div>
          <h2 className="text-lg font-semibold text-slate-50">Admin · Users</h2>
          <p className="text-xs text-slate-400">
            Read-only users list loaded from <code>users.json</code>.
          </p>
        </div>
      </header>

      <div className="overflow-x-auto rounded-xl border border-slate-800">
        <table className="min-w-full text-sm">
          <thead className="bg-slate-900">
            <tr>
              <th className="px-3 py-2 text-left text-xs font-semibold text-slate-300">
                ID
              </th>
              <th className="px-3 py-2 text-left text-xs font-semibold text-slate-300">
                Name
              </th>
              <th className="px-3 py-2 text-left text-xs font-semibold text-slate-300">
                Email
              </th>
              <th className="px-3 py-2 text-left text-xs font-semibold text-slate-300">
                Role
              </th>
              <th className="px-3 py-2 text-left text-xs font-semibold text-slate-300">
                Status
              </th>
            </tr>
          </thead>
          <tbody>
            {users.map((u) => (
              <tr
                key={u.id}
                className="odd:bg-slate-900/60 even:bg-slate-900/30"
              >
                <td className="px-3 py-2 text-xs text-slate-200">{u.id}</td>
                <td className="px-3 py-2 text-xs text-slate-50">{u.name}</td>
                <td className="px-3 py-2 text-xs text-slate-300">
                  {u.email}
                </td>
                <td className="px-3 py-2 text-xs">
                  <span className="inline-flex items-center rounded-full bg-slate-800 px-2 py-0.5 text-[11px] text-slate-200">
                    {u.role}
                  </span>
                </td>
                <td className="px-3 py-2 text-xs">
                  <span
                    className={`inline-flex items-center rounded-full px-2 py-0.5 text-[11px] ${
                      u.status === "ACTIVE"
                        ? "bg-emerald-500/20 text-emerald-300"
                        : "bg-slate-700 text-slate-200"
                    }`}
                  >
                    {u.status}
                  </span>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </section>
  );
};

export default AdminUserList;
