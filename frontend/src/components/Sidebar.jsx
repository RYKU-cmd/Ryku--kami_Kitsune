import React from "react";

export default function Sidebar() {
  return (
  
    <div className="w-64 bg-gray-900 text-gray-200 p-4 flex flex-col">
      <h2 className="text-2xl font-bold mb-6 text-cyan-400">Ryku’s Mind</h2>
  <div className="card sidebar"></div>
  <a className="sidebar-link">Dashboard</a>

      <nav className="flex flex-col gap-3">
        <button className="text-left px-3 py-2 rounded hover:bg-gray-700">
          Dashboard
        </button>
        <button className="text-left px-3 py-2 rounded hover:bg-gray-700">
          Recon Tools
        </button>
        <button className="text-left px-3 py-2 rounded hover:bg-gray-700">
          Exploit Tools
        </button>
        <button className="text-left px-3 py-2 rounded hover:bg-gray-700">
          Reports
        </button>
        <button className="text-left px-3 py-2 rounded hover:bg-gray-700">
          Tasks (CRUD)
        </button>
      </nav>
    </div>
  );
}
