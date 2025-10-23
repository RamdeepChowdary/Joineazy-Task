import React, { useEffect, useState } from 'react';
import Navbar from '../components/Navbar';
import AssignmentCard from '../components/AssignmentCard';
import ProgressBar from '../components/ProgressBar';

export default function StudentDashboard({ user, onLogout, storageKey }){
  const [assignments, setAssignments] = useState([]);

  useEffect(() => {
    const raw = localStorage.getItem(storageKey) || '[]';
    setAssignments(JSON.parse(raw));
  }, [storageKey]);

  const markSubmitted = (id) => {
    const updated = assignments.map(a => {
      if(a.id === id){
        const subs = { ...(a.submissions || {}) , [user.name]: true };
        return { ...a, submissions: subs };
      }
      return a;
    });
    setAssignments(updated);
    localStorage.setItem(storageKey, JSON.stringify(updated));
  };

  const myCount = assignments.length ? assignments.filter(a => a.submissions?.[user.name]).length : 0;
  const pct = assignments.length ? (myCount / assignments.length) * 100 : 0;

  return (
    <div>
      <Navbar user={user} onLogout={onLogout} />
      <main className="container mt-6">
        <h2 className="text-xl font-bold mb-3">My Assignments</h2>

        <div className="mb-4">
          <div className="flex items-center gap-4">
            <div className="w-48">
              <div className="text-sm mb-1">Completion</div>
              <ProgressBar value={pct} />
            </div>
            <div className="text-sm text-slate-600">{myCount} / {assignments.length} submitted</div>
          </div>
        </div>

        <div className="grid gap-4">
          {assignments.map(a => (
            <AssignmentCard key={a.id} assignment={a} user={user} onMarkSubmitted={markSubmitted} />
          ))}
        </div>
      </main>
    </div>
  );
}
