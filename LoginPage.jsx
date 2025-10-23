import React, { useState } from 'react';
import { users } from '../data/mockData';

export default function LoginPage({ onLogin }){
  const [selected, setSelected] = useState(users[0].name);

  return (
    <div className="min-h-screen flex items-center justify-center">
      <div className="bg-white rounded shadow p-8 w-full max-w-md">
        <h2 className="text-2xl font-bold mb-4">Joineazy — Login</h2>
        <p className="mb-4 text-sm text-slate-600">Choose a user (simulated login)</p>

        <select className="w-full p-2 border rounded mb-4" value={selected} onChange={e => setSelected(e.target.value)}>
          {users.map(u => <option key={u.id} value={u.name}>{u.displayName} ({u.role})</option>)}
        </select>

        <button className="w-full bg-blue-600 text-white py-2 rounded" onClick={() => {
          const u = users.find(x => x.name === selected);
          onLogin(u);
        }}>Enter Dashboard</button>
      </div>
    </div>
  );
}
