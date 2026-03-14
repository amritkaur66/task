import { Calendar, Edit2, Trash2, CheckCircle, Clock } from 'lucide-react';

const priorityConfig = {
  high:   { label: 'High',   cls: 'badge-red' },
  medium: { label: 'Medium', cls: 'badge-yellow' },
  low:    { label: 'Low',    cls: 'badge-slate' },
};

const formatDate = (d) => {
  if (!d) return '—';
  const date = new Date(d + 'T00:00:00');
  return date.toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' });
};

const isOverdue = (dueDate, status) => {
  if (status === 'completed') return false;
  return new Date(dueDate) < new Date(new Date().toDateString());
};

const TaskCard = ({ task, onEdit, onDelete, onToggle }) => {
  const priority = priorityConfig[task.priority] || priorityConfig.low;
  const overdue = isOverdue(task.dueDate, task.status);

  return (
    <div className={`card p-4 hover:shadow-card-hover transition-all duration-200 group ${task.status === 'completed' ? 'opacity-75' : ''}`}>
      {/* Header row */}
      <div className="flex items-start justify-between gap-3 mb-3">
        <div className="flex items-start gap-2.5 min-w-0">
          {/* Complete toggle */}
          <button
            onClick={() => onToggle(task.id)}
            className="flex-shrink-0 mt-0.5 text-slate-300 hover:text-emerald-500 transition-colors"
            title={task.status === 'completed' ? 'Mark pending' : 'Mark complete'}
          >
            <CheckCircle
              size={18}
              className={task.status === 'completed' ? 'text-emerald-500 fill-emerald-50' : ''}
            />
          </button>

          <h3 className={`font-medium text-sm text-slate-800 leading-snug ${task.status === 'completed' ? 'line-through text-slate-400' : ''}`}>
            {task.title}
          </h3>
        </div>

        {/* Actions */}
        <div className="flex items-center gap-1 opacity-0 group-hover:opacity-100 transition-opacity flex-shrink-0">
          <button onClick={() => onEdit(task)} className="btn-icon w-7 h-7" title="Edit">
            <Edit2 size={13} />
          </button>
          <button onClick={() => onDelete(task)} className="btn-icon w-7 h-7 hover:bg-red-50 hover:text-red-600" title="Delete">
            <Trash2 size={13} />
          </button>
        </div>
      </div>

      {/* Description */}
      {task.description && (
        <p className="text-xs text-slate-500 leading-relaxed line-clamp-2 mb-3 ml-6">
          {task.description}
        </p>
      )}

      {/* Footer */}
      <div className="flex items-center justify-between gap-2 ml-6">
        <div className="flex items-center gap-2">
          <span className={priority.cls}>{priority.label}</span>
          <span className={task.status === 'completed' ? 'badge-green' : overdue ? 'badge-red' : 'badge-blue'}>
            {task.status === 'completed' ? 'Done' : overdue ? 'Overdue' : 'Pending'}
          </span>
        </div>

        <div className={`flex items-center gap-1 text-xs ${overdue ? 'text-red-500' : 'text-slate-400'}`}>
          {overdue ? <Clock size={12} /> : <Calendar size={12} />}
          <span>{formatDate(task.dueDate)}</span>
        </div>
      </div>
    </div>
  );
};

export default TaskCard;
