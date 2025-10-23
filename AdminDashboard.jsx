import React, { useEffect, useState } from 'react';
import Navbar from '../components/Navbar';
import AssignmentCard from '../components/AssignmentCard';
import ProgressBar from '../components/ProgressBar';
import { users } from '../data/mockData';

export default function AdminDashboard({ user, onLogout, storageKey }){
  const [assignments, setAssignments] = useState([]);
  const [form, setForm] = useState({ title: '', description: '', due: '', driveLink: '' });

  useEffect(() => {
    const raw = localStorage.getItem(storageKey) || '[]';
    setAssignments(JSON.parse(raw));
  }, [storageKey]);

  const saveAssignments = (arr) => {
    setAssignments(arr);
    localStorage.setItem(storageKey, JSON.stringify(arr));
  };

  const createAssignment = () => {
    if(!form.title) return;
    const newA = {
      id: Date.now(),
      title: form.title,
      description: form.description,
      due: form.due,
      driveLink: form.driveLink,
      creator: user.name,
      submissions: users.filter(u => u.role==='student').reduce((acc, s) => { acc[s.name]=false; return acc; }, {})
    };
    const updated = [newA, ...assignments];
    saveAssignments(updated);
    setForm({ title:'', description:'', due:'', driveLink:'' });
  };

  const markForStudent = (assignmentId, studentName) => {
    const updated = assignments.map(a => {
      if(a.id === assignmentId){
        return { ...a, submissions: { ...a.submissions, [studentName]: true } };
      }
      return a;
    });
    saveAssignments(updated);
  };

  return (
    <div>
      <Navbar user={user} onLogout={onLogout} />
      <main className="container mt-6">
        <h2 className="text-xl font-bold mb-3">Admin — Manage Assignments</h2>

        <section className="bg-white p-4 rounded shadow mb-6">
          <h3 className="font-semibold mb-2">Create Assignment</h3>
          <div className="grid gap-2 sm:grid-cols-2">
            <input className="p-2 border rounded" placeholder="Title" value={form.title} onChange={e=>setForm({...form, title: e.target.value})} />
            <input className="p-2 border rounded" placeholder="Due date" type="date" value={form.due} onChange={e=>setForm({...form, due: e.target.value})} />
            <input className="p-2 border rounded col-span-2" placeholder="Drive Link" value={form.driveLink} onChange={e=>setForm({...form, driveLink: e.target.value})} />
            <textarea className="p-2 border rounded col-span-2" placeholder="Description" value={form.description} onChange={e=>setForm({...form, description: e.target.value})} />
            <div className="col-span-2 flex justify-end">
              <button className="px-3 py-1 bg-emerald-600 text-white rounded" onClick={createAssignment}>Create</button>
            </div>
          </div>
        </section>

        <section className="grid gap-4">
          {assignments.map(a => {
            const students = Object.keys(a.submissions || {});
            const total = students.length || 1;
            const submitted = students.filter(s => a.submissions[s]).length;
            const pct = (submitted/total)*100;
            return (
              <div key={a.id} className="bg-white p-4 rounded shadow">
                <div className="flex justify-between items-start">
                  <div>
                    <h3 className="font-semibold">{a.title}</h3>
                    <div className="text-sm text-slate-600">{a.description}</div>
                    <div className="text-xs text-slate-500 mt-1">Due: {a.due}</div>
                    <a className="text-xs text-blue-600 mt-1 inline-block" href={a.driveLink || '#'} target="_blank" rel="noreferrer">Drive Link</a>
                  </div>
                  <div className="w-48">
                    <div className="text-xs mb-2">Overall completion</div>
                    <ProgressBar value={pct} />
                    <div className="text-xs text-slate-600 mt-2">{submitted} / {total} students</div>
                  </div>
                </div>

                <div className="mt-3 grid gap-2">
                  <div className="text-sm font-semibold">Per-student status</div>
                  {Object.keys(a.submissions || {}).map(s => (
                    <div key={s} className="flex items-center justify-between gap-3">
                      <div>{s}</div>
                      <div className="flex items-center gap-2">
                        <div className="text-xs text-slate-600">{a.submissions[s] ? 'Submitted' : 'Not submitted'}</div>
                        {!a.submissions[s] && (
                          <button className="px-2 py-1 text-xs bg-blue-600 text-white rounded" onClick={() => markForStudent(a.id, s)}>Mark Submitted</button>
                        )}
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            )
          })}
        </section>
      </main>
    </div>
  );
}
