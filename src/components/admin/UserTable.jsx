import { useState } from 'react';
import { UserPlus, Trash2, X, Loader2, AlertTriangle, Users } from 'lucide-react';

const UserTable = ({ users, onCreateUser, onDeleteUser }) => {
  const [showForm, setShowForm] = useState(false);
  const [form, setForm] = useState({ name: '', email: '', password: '', role: 'user' });
  const [loading, setLoading] = useState(false);
  const [deleting, setDeleting] = useState(null);
  const [error, setError] = useState('');

  const handleCreate = async (e) => {
    e.preventDefault();
    if (!form.name || !form.email || !form.password) { setError('All fields required'); return; }
    setError('');
    setLoading(true);
    try {
      await onCreateUser(form);
      setForm({ name: '', email: '', password: '', role: 'user' });
      setShowForm(false);
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  const handleDelete = async (userId) => {
    setDeleting(userId);
    try {
      await onDeleteUser(userId);
    } finally {
      setDeleting(null);
    }
  };

  return (
    <div className="space-y-4">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-2">
          <Users size={16} className="text-slate-600" />
          <span className="font-semibold text-slate-700">{users.length} Users</span>
        </div>
        <button onClick={() => setShowForm((v) => !v)} className="btn-primary">
          {showForm ? <><X size={14} /> Cancel</> : <><UserPlus size={14} /> Add User</>}
        </button>
      </div>

      {/* Create form */}
      {showForm && (
        <div className="card p-5 animate-slide-up border-blue-100 bg-blue-50/30">
          <h3 className="font-semibold text-slate-700 mb-4 text-sm">Create New User</h3>
          {error && (
            <div className="flex items-center gap-2 p-2.5 bg-red-50 border border-red-100 rounded-lg text-red-600 text-xs mb-3">
              <AlertTriangle size={14} />
              {error}
            </div>
          )}
          <form onSubmit={handleCreate} className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3">
            <input
              type="text"
              placeholder="Full Name"
              className="input-field text-sm"
              value={form.name}
              onChange={(e) => setForm({ ...form, name: e.target.value })}
            />
            <input
              type="email"
              placeholder="Email"
              className="input-field text-sm"
              value={form.email}
              onChange={(e) => setForm({ ...form, email: e.target.value })}
            />
            <input
              type="password"
              placeholder="Password"
              className="input-field text-sm"
              value={form.password}
              onChange={(e) => setForm({ ...form, password: e.target.value })}
            />
            <div className="flex gap-2">
              <select
                className="select-field text-sm flex-1"
                value={form.role}
                onChange={(e) => setForm({ ...form, role: e.target.value })}
              >
                <option value="user">User</option>
                <option value="admin">Admin</option>
              </select>
              <button type="submit" disabled={loading} className="btn-primary flex-shrink-0 disabled:opacity-60">
                {loading ? <Loader2 size={14} className="animate-spin" /> : 'Create'}
              </button>
            </div>
          </form>
        </div>
      )}

      {/* Table */}
      <div className="card overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead className="bg-slate-50 border-b border-slate-100">
              <tr>
                <th className="th">User</th>
                <th className="th">Email</th>
                <th className="th">Role</th>
                <th className="th">Joined</th>
                <th className="th text-right">Actions</th>
              </tr>
            </thead>
            <tbody>
              {users.map((u) => (
                <tr key={u.id} className="table-row">
                  <td className="td">
                    <div className="flex items-center gap-2.5">
                      <div className="w-8 h-8 bg-gradient-to-br from-blue-500 to-blue-700 rounded-full flex items-center justify-center text-white text-xs font-bold flex-shrink-0">
                        {u.avatar || u.name?.[0]?.toUpperCase()}
                      </div>
                      <span className="font-medium text-slate-800">{u.name}</span>
                    </div>
                  </td>
                  <td className="td text-slate-500">{u.email}</td>
                  <td className="td">
                    <span className={`badge capitalize ${u.role === 'admin' ? 'bg-purple-100 text-purple-700' : 'badge-blue'}`}>
                      {u.role}
                    </span>
                  </td>
                  <td className="td text-slate-500 text-xs">
                    {u.createdAt ? new Date(u.createdAt).toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' }) : '—'}
                  </td>
                  <td className="td text-right">
                    <button
                      onClick={() => handleDelete(u.id)}
                      disabled={deleting === u.id}
                      className="btn-icon w-7 h-7 hover:bg-red-50 hover:text-red-600 disabled:opacity-40"
                      title="Delete user"
                    >
                      {deleting === u.id ? <Loader2 size={13} className="animate-spin" /> : <Trash2 size={13} />}
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};

export default UserTable;
