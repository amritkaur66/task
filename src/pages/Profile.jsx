import { useState } from 'react';
import { User, Mail, Shield, Edit2, Save, X, CheckCircle, Loader2 } from 'lucide-react';
import { useAuth } from '../context/AuthContext';

const Profile = () => {
  const { user, updateProfile } = useAuth();
  const [editing, setEditing] = useState(false);
  const [name, setName] = useState(user?.name || '');
  const [loading, setLoading] = useState(false);
  const [saved, setSaved] = useState(false);

  const handleSave = async () => {
    if (!name.trim()) return;
    setLoading(true);
    try {
      await updateProfile({ name: name.trim() });
      setSaved(true);
      setEditing(false);
      setTimeout(() => setSaved(false), 3000);
    } finally {
      setLoading(false);
    }
  };

  const handleCancel = () => {
    setName(user?.name || '');
    setEditing(false);
  };

  const roleColor = user?.role === 'admin'
    ? 'bg-purple-100 text-purple-700 border-purple-200'
    : 'bg-blue-100 text-blue-700 border-blue-200';

  return (
    <div className="space-y-6 animate-fade-in max-w-2xl">
      {/* Header */}
      <div>
        <h1 className="text-2xl font-bold text-slate-800">Profile</h1>
        <p className="text-slate-500 text-sm mt-1">View and manage your account information</p>
      </div>

      {/* Profile card */}
      <div className="card overflow-hidden">
        {/* Banner */}
        <div className="h-24 bg-gradient-to-r from-blue-600 to-blue-700" />

        {/* Avatar + info */}
        <div className="px-6 pb-6">
          <div className="flex items-end justify-between -mt-10 mb-4">
            <div className="w-20 h-20 bg-gradient-to-br from-blue-500 to-blue-700 rounded-2xl border-4 border-white flex items-center justify-center text-white text-2xl font-bold shadow-md">
              {user?.avatar || user?.name?.[0]?.toUpperCase()}
            </div>
            {!editing ? (
              <button onClick={() => setEditing(true)} className="btn-secondary">
                <Edit2 size={14} />
                Edit Profile
              </button>
            ) : (
              <div className="flex gap-2">
                <button onClick={handleCancel} className="btn-secondary">
                  <X size={14} />
                  Cancel
                </button>
                <button onClick={handleSave} disabled={loading} className="btn-primary disabled:opacity-60">
                  {loading ? <Loader2 size={14} className="animate-spin" /> : <Save size={14} />}
                  Save
                </button>
              </div>
            )}
          </div>

          {saved && (
            <div className="flex items-center gap-2 p-3 bg-emerald-50 border border-emerald-100 rounded-lg text-emerald-700 text-sm mb-4 animate-fade-in">
              <CheckCircle size={16} />
              Profile updated successfully!
            </div>
          )}

          <div className="space-y-4">
            {/* Name */}
            <div>
              <label className="flex items-center gap-2 text-xs font-semibold text-slate-500 uppercase tracking-wider mb-1.5">
                <User size={12} />
                Full Name
              </label>
              {editing ? (
                <input
                  type="text"
                  className="input-field"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  autoFocus
                />
              ) : (
                <p className="text-slate-800 font-medium">{user?.name}</p>
              )}
            </div>

            <div className="border-t border-slate-100" />

            {/* Email */}
            <div>
              <label className="flex items-center gap-2 text-xs font-semibold text-slate-500 uppercase tracking-wider mb-1.5">
                <Mail size={12} />
                Email Address
              </label>
              <p className="text-slate-800">{user?.email}</p>
              <p className="text-xs text-slate-400 mt-0.5">Email cannot be changed</p>
            </div>

            <div className="border-t border-slate-100" />

            {/* Role */}
            <div>
              <label className="flex items-center gap-2 text-xs font-semibold text-slate-500 uppercase tracking-wider mb-1.5">
                <Shield size={12} />
                Role
              </label>
              <span className={`inline-flex items-center px-3 py-1 rounded-full text-sm font-medium border capitalize ${roleColor}`}>
                {user?.role}
              </span>
            </div>

            <div className="border-t border-slate-100" />

            {/* Member since */}
            <div>
              <label className="text-xs font-semibold text-slate-500 uppercase tracking-wider mb-1.5 block">
                Member Since
              </label>
              <p className="text-slate-600 text-sm">
                {user?.createdAt
                  ? new Date(user.createdAt).toLocaleDateString('en-US', { month: 'long', day: 'numeric', year: 'numeric' })
                  : '—'}
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Profile;
