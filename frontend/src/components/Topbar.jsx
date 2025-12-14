import React from "react";

export default function Topbar() {
  return (
    <div className="card" style={{ marginBottom: "24px" }}>
  <h1>Remote Monitoring & Management</h1>
      <div className="flex items-center gap-4">
        <span className="text-gray-400">Admin</span>
        <button className="px-3 py-1 rounded bg-cyan-500 hover:bg-cyan-400">
          Logout
        </button>
      </div>
    </div>
  );
}
