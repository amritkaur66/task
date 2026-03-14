import { useMemo } from 'react';
import { Link } from 'react-router-dom';
import { CheckSquare, Clock, AlertTriangle, TrendingUp, Plus, ArrowRight } from 'lucide-react';
import { useAuth } from '../context/AuthContext';
import { useTask } from '../context/TaskContext';

const StatCard = ({ icon: Icon, iconBg, iconColor, title, value, subtitle }) => (
  <div className="stat-card">
    <div className={`stat-icon ${iconBg}`}>
      <Icon size={22} className={iconColor} />
    </div>
    <div>
      <p className="text-2xl font-bold text-slate-800">{value}</p>
      <p className="text-sm font-medium text-slate-600">{title}</p>
      {subtitle && <p className="text-xs text-slate-400 mt-0.5">{subtitle}</p>}
    </div>
  </div>
);

const priorityBadge = { high: 'badge-red', medium: 'badge-yellow', low: 'badge-slate' };

const Dashboard = () => {
  const { user } = useAuth();
  const { tasks, loading } = useTask();

  const stats = useMemo(() => {
    const total = tasks.length;
    const completed = tasks.filter((t) => t.status === 'completed').length;
    const pending = tasks.filter((t) => t.status === 'pending').length;
    const high = tasks.filter((t) => t.priority === 'high' && t.status === 'pending').length;
    const pct = total ? Math.round((completed / total) * 100) : 0;
    return { total, completed, pending, high, pct };
  }, [tasks]);

  const recentTasks = useMemo(
    () => [...tasks].sort((a, b) => new Date(b.createdAt) - new Date(a.createdAt)).slice(0, 5),
    [tasks]
  );

  if (loading) {
    return (
      <div className="flex items-center justify-center h-48">
        <div className="w-8 h-8 border-2 border-blue-600 border-t-transparent rounded-full animate-spin" />
      </div>
    );
  }

  return (
    <div className="space-y-6 animate-fade-in">
      {/* Page header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold text-slate-800">
            Welcome back, {user?.name?.split(' ')[0]}! 👋
          </h1>
          <p className="text-slate-500 text-sm mt-1">Here's what's happening with your tasks today.</p>
        </div>
        <Link to="/tasks" className="btn-primary hidden sm:flex">
          <Plus size={16} />
          New Task
        </Link>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        <StatCard
          icon={CheckSquare}
          iconBg="bg-blue-50"
          iconColor="text-blue-600"
          title="Total Tasks"
          value={stats.total}
          subtitle="All time"
        />
        <StatCard
          icon={CheckSquare}
          iconBg="bg-emerald-50"
          iconColor="text-emerald-600"
          title="Completed"
          value={stats.completed}
          subtitle={`${stats.pct}% completion rate`}
        />
        <StatCard
          icon={Clock}
          iconBg="bg-amber-50"
          iconColor="text-amber-600"
          title="Pending"
          value={stats.pending}
          subtitle="In progress"
        />
        <StatCard
          icon={AlertTriangle}
          iconBg="bg-red-50"
          iconColor="text-red-600"
          title="High Priority"
          value={stats.high}
          subtitle="Need attention"
        />
      </div>

      {/* Progress bar */}
      <div className="card p-5">
        <div className="flex items-center justify-between mb-3">
          <div className="flex items-center gap-2">
            <TrendingUp size={16} className="text-blue-600" />
            <span className="font-semibold text-slate-700 text-sm">Overall Progress</span>
          </div>
          <span className="text-sm font-bold text-blue-600">{stats.pct}%</span>
        </div>
        <div className="w-full bg-slate-100 rounded-full h-2.5">
          <div
            className="bg-gradient-to-r from-blue-500 to-blue-600 h-2.5 rounded-full transition-all duration-700"
            style={{ width: `${stats.pct}%` }}
          />
        </div>
        <p className="text-xs text-slate-400 mt-2">
          {stats.completed} of {stats.total} tasks completed
        </p>
      </div>

      {/* Recent tasks */}
      <div className="card">
        <div className="flex items-center justify-between px-5 py-4 border-b border-slate-100">
          <h2 className="font-semibold text-slate-800">Recent Tasks</h2>
          <Link to="/tasks" className="text-sm text-blue-600 hover:text-blue-700 flex items-center gap-1 font-medium">
            View all <ArrowRight size={14} />
          </Link>
        </div>
        <div className="divide-y divide-slate-50">
          {recentTasks.length === 0 ? (
            <p className="px-5 py-8 text-center text-sm text-slate-400">No tasks yet. Create your first task!</p>
          ) : (
            recentTasks.map((task) => (
              <div key={task.id} className="flex items-center gap-3 px-5 py-3.5 hover:bg-slate-50 transition-colors">
                <div className={`w-2 h-2 rounded-full flex-shrink-0 ${
                  task.status === 'completed' ? 'bg-emerald-400' : 
                  task.priority === 'high' ? 'bg-red-400' : 
                  task.priority === 'medium' ? 'bg-amber-400' : 'bg-slate-300'
                }`} />
                <p className={`text-sm font-medium flex-1 truncate ${task.status === 'completed' ? 'line-through text-slate-400' : 'text-slate-700'}`}>
                  {task.title}
                </p>
                <span className={priorityBadge[task.priority]}>{task.priority}</span>
                <span className={task.status === 'completed' ? 'badge-green' : 'badge-blue'}>
                  {task.status}
                </span>
              </div>
            ))
          )}
        </div>
      </div>
    </div>
  );
};

export default Dashboard;
