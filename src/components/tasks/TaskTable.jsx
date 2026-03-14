import { Edit2, Trash2, CheckCircle, Calendar, ArrowUpDown } from 'lucide-react';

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

const TaskTable = ({ tasks, onEdit, onDelete, onToggle, onSort, sortDir }) => {
  return (
    <div className="card overflow-hidden">
      <div className="overflow-x-auto">
        <table className="w-full">
          <thead className="bg-slate-50 border-b border-slate-100">
            <tr>
              <th className="th w-8"></th>
              <th className="th">Title</th>
              <th className="th">Status</th>
              <th className="th">Priority</th>
              <th className="th">
                <button
                  onClick={onSort}
                  className="flex items-center gap-1 hover:text-slate-700 transition-colors"
                >
                  Due Date
                  <ArrowUpDown size={12} className={sortDir !== 'none' ? 'text-blue-500' : ''} />
                </button>
              </th>
              <th className="th text-right">Actions</th>
            </tr>
          </thead>
          <tbody>
            {tasks.length === 0 ? (
              <tr>
                <td colSpan={6} className="px-4 py-10 text-center text-sm text-slate-400">
                  No tasks found
                </td>
              </tr>
            ) : (
              tasks.map((task) => {
                const overdue = isOverdue(task.dueDate, task.status);
                const priority = priorityConfig[task.priority] || priorityConfig.low;
                return (
                  <tr key={task.id} className="table-row">
                    <td className="td pl-4">
                      <button
                        onClick={() => onToggle(task.id)}
                        className="text-slate-300 hover:text-emerald-500 transition-colors"
                      >
                        <CheckCircle size={16} className={task.status === 'completed' ? 'text-emerald-500 fill-emerald-50' : ''} />
                      </button>
                    </td>
                    <td className="td max-w-xs">
                      <span className={`font-medium text-slate-800 ${task.status === 'completed' ? 'line-through text-slate-400' : ''}`}>
                        {task.title}
                      </span>
                      {task.description && (
                        <p className="text-xs text-slate-400 truncate mt-0.5 max-w-[240px]">{task.description}</p>
                      )}
                    </td>
                    <td className="td">
                      <span className={task.status === 'completed' ? 'badge-green' : overdue ? 'badge-red' : 'badge-blue'}>
                        {task.status === 'completed' ? 'Done' : overdue ? 'Overdue' : 'Pending'}
                      </span>
                    </td>
                    <td className="td">
                      <span className={priority.cls}>{priority.label}</span>
                    </td>
                    <td className="td">
                      <div className={`flex items-center gap-1 ${overdue ? 'text-red-500' : 'text-slate-500'}`}>
                        <Calendar size={12} />
                        <span className="text-xs">{formatDate(task.dueDate)}</span>
                      </div>
                    </td>
                    <td className="td text-right">
                      <div className="flex items-center justify-end gap-1">
                        <button onClick={() => onEdit(task)} className="btn-icon w-7 h-7">
                          <Edit2 size={13} />
                        </button>
                        <button onClick={() => onDelete(task)} className="btn-icon w-7 h-7 hover:bg-red-50 hover:text-red-600">
                          <Trash2 size={13} />
                        </button>
                      </div>
                    </td>
                  </tr>
                );
              })
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default TaskTable;
