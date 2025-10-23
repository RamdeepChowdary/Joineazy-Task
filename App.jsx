import React, { useEffect, useState } from 'react';
import LoginPage from './pages/LoginPage';
import StudentDashboard from './pages/StudentDashboard';
import AdminDashboard from './pages/AdminDashboard';
import { initialAssignments } from './data/mockData';

const STORAGE_KEY = "joineazy_assignments_v1";

function App(){
  const [user, setUser] = useState(null);

  useEffect(() => {
    // Initialize assignments in localStorage if absent
    const raw = localStorage.getItem(STORAGE_KEY);
    if(!raw){
      localStorage.setItem(STORAGE_KEY, JSON.stringify(initialAssignments));
    }
  }, []);

  if(!user){
    return <LoginPage onLogin={setUser} />;
  }

  return (
    <div className="min-h-screen">
      {user.role === 'student' && <StudentDashboard user={user} onLogout={() => setUser(null)} storageKey={STORAGE_KEY} />}
      {user.role === 'admin' && <AdminDashboard user={user} onLogout={() => setUser(null)} storageKey={STORAGE_KEY} />}
    </div>
  );
}

export default App;
