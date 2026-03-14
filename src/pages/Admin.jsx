import { useState } from 'react';
import { ShieldCheck } from 'lucide-react';
import { useTask } from '../context/TaskContext';
import AnalyticsCards from '../components/admin/AnalyticsCards';
import UserTable from '../components/admin/UserTable';
import AllTasksTable from '../components/admin/AllTasksTable';

const TABS = ['analytics', 'users', 'tasks'];

const Admin = () => {
  const { tasks, users, loading, addUser, removeUser } = useTask();
  const [tab, setTab] = useState('analytics');

  if (loading) {
    return (
      <div className="flex items-center justify-center h-48">
        <div className="w-8 h-8 border-2 border-blue-600 border-t-transparent rounded-full animate-spin" />
      </div>
    );
  }

  return (
    <div className="space-y-6 animate-fade-in">
      {/* Header */}
      <div className="flex items-center gap-3">
        <div className="w-10 h-10 bg-purple-100 rounded-xl flex items-center justify-center">
          <ShieldCheck size={20} className="text-purple-700" />
        </div>
        <div>
          <h1 className="text-2xl font-bold text-slate-800">Admin Panel</h1>
          <p className="text-slate-500 text-sm">Manage users, tasks, and platform analytics</p>
        </div>
      </div>

      {/* Tabs */}
      <div className="flex items-center gap-1 bg-slate-100 rounded-xl p-1 w-fit">
        {TABS.map((t) => (
          <button
            key={t}
            onClick={() => setTab(t)}
            className={`px-5 py-2 text-sm font-medium rounded-lg capitalize transition-all ${
              tab === t
                ? 'bg-white text-slate-800 shadow-sm'
                : 'text-slate-500 hover:text-slate-700'
            }`}
          >
            {t}
          </button>
        ))}
      </div>

      {/* Tab content */}
      {tab === 'analytics' && (
        <div className="space-y-6 animate-fade-in">
          <AnalyticsCards tasks={tasks} users={users} />

          {/* Mini breakdown */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-5">
            {/* Priority breakdown */}
            <div className="card p-5">
              <h3 className="font-semibold text-slate-700 mb-4 text-sm">Tasks by Priority</h3>
              <div className="space-y-3">
                {['high', 'medium', 'low'].map((p) => {
                  const count = tasks.filter((t) => t.priority === p).length;
                  const pct = tasks.length ? Math.round((count / tasks.length) * 100) : 0;
                  const barColor = p === 'high' ? 'bg-red-400' : p === 'medium' ? 'bg-amber-400' : 'bg-slate-300';
                  return (
                    <div key={p}>
                      <div className="flex items-center justify-between mb-1">
                        <span className="text-xs font-medium text-slate-600 capitalize">{p}</span>
                        <span className="text-xs text-slate-400">{count} ({pct}%)</span>
                      </div>
                      <div className="w-full bg-slate-100 rounded-full h-2">
                        <div className={`${barColor} h-2 rounded-full transition-all duration-500`} style={{ width: `${pct}%` }} />
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>

            {/* Status breakdown */}
            <div className="card p-5">
              <h3 className="font-semibold text-slate-700 mb-4 text-sm">Tasks by Status</h3>
              <div className="space-y-3">
                {[
                  { label: 'Completed', status: 'completed', color: 'bg-emerald-400' },
                  { label: 'Pending', status: 'pending', color: 'bg-blue-400' },
                ].map(({ label, status, color }) => {
                  const count = tasks.filter((t) => t.status === status).length;
                  const pct = tasks.length ? Math.round((count / tasks.length) * 100) : 0;
                  return (
                    <div key={status}>
                      <div className="flex items-center justify-between mb-1">
                        <span className="text-xs font-medium text-slate-600">{label}</span>
                        <span className="text-xs text-slate-400">{count} ({pct}%)</span>
                      </div>
                      <div className="w-full bg-slate-100 rounded-full h-2">
                        <div className={`${color} h-2 rounded-full transition-all duration-500`} style={{ width: `${pct}%` }} />
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>
          </div>
        </div>
      )}

      {tab === 'users' && (
        <div className="animate-fade-in">
          <UserTable
            users={users}
            onCreateUser={addUser}
            onDeleteUser={removeUser}
          />
        </div>
      )}

      {tab === 'tasks' && (
        <div className="animate-fade-in">
          <AllTasksTable tasks={tasks} users={users} />
        </div>
      )}
    </div>
  );
};

export default Admin;
