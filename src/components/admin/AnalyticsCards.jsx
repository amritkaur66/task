import { Users, CheckSquare, TrendingUp, AlertCircle } from 'lucide-react';

const AnalyticsCards = ({ tasks, users }) => {
  const total = tasks.length;
  const completed = tasks.filter((t) => t.status === 'completed').length;
  const pending = tasks.filter((t) => t.status === 'pending').length;
  const totalUsers = users.length;

  const stats = [
    {
      label: 'Total Users',
      value: totalUsers,
      icon: Users,
      iconBg: 'bg-blue-50',
      iconColor: 'text-blue-600',
      border: 'border-l-blue-500',
    },
    {
      label: 'Total Tasks',
      value: total,
      icon: CheckSquare,
      iconBg: 'bg-slate-50',
      iconColor: 'text-slate-600',
      border: 'border-l-slate-400',
    },
    {
      label: 'Completed Tasks',
      value: completed,
      icon: TrendingUp,
      iconBg: 'bg-emerald-50',
      iconColor: 'text-emerald-600',
      border: 'border-l-emerald-500',
    },
    {
      label: 'Pending Tasks',
      value: pending,
      icon: AlertCircle,
      iconBg: 'bg-amber-50',
      iconColor: 'text-amber-600',
      border: 'border-l-amber-500',
    },
  ];

  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
      {stats.map(({ label, value, icon: Icon, iconBg, iconColor, border }) => (
        <div key={label} className={`card p-5 border-l-4 ${border} flex items-center gap-4`}>
          <div className={`stat-icon ${iconBg}`}>
            <Icon size={22} className={iconColor} />
          </div>
          <div>
            <p className="text-2xl font-bold text-slate-800">{value}</p>
            <p className="text-sm text-slate-500 font-medium">{label}</p>
          </div>
        </div>
      ))}
    </div>
  );
};

export default AnalyticsCards;
