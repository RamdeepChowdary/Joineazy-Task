import React from 'react';

export default function ProgressBar({ value }){
  const pct = Math.max(0, Math.min(100, Math.round(value)));
  return (
    <div className="w-full bg-slate-200 h-3 rounded">
      <div className="h-3 rounded bg-emerald-500" style={{ width: `${pct}%` }} />
    </div>
  );
}
