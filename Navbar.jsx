import React from 'react';

export default function Navbar({ user, onLogout }){
  return (
    <nav className="bg-white shadow p-3">
      <div className="container flex items-center justify-between">
        <div className="flex items-center gap-3">
          <h1 className="text-xl font-bold">Joineazy</h1>
          <span className="text-sm text-slate-500">Assignment Dashboard</span>
        </div>
        <div className="flex items-center gap-4">
          <div className="text-sm">{user.displayName} ({user.role})</div>
          <button className="px-3 py-1 rounded border" onClick={onLogout}>Logout</button>
        </div>
      </div>
    </nav>
  );
}
