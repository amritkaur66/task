import { useState } from 'react';
import { Calendar, Filter } from 'lucide-react';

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

const AllTasksTable = ({ tasks, users }) => {
  const [userFilter, setUserFilter] = useState('all');

  const getUserName = (userId) => users.find((u) => u.id === userId)?.name || 'Unknown';
  const getUserAvatar = (userId) => users.find((u) => u.id === userId)?.avatar || '?';

  const filteredTasks = tasks.filter((t) => userFilter === 'all' || t.createdBy === userFilter);

  return (
    <div className="card overflow-hidden">
      <div className="px-5 py-3 border-b border-slate-100 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3">
        <span className="font-semibold text-slate-700 text-sm">{filteredTasks.length} Tasks Total</span>
        
        <div className="flex items-center gap-2">
          <Filter size={14} className="text-slate-400" />
          <select 
            className="select-field py-1.5 px-3 text-xs w-48 bg-slate-50 border-slate-200"
            value={userFilter}
            onChange={(e) => setUserFilter(e.target.value)}
          >
            <option value="all">All Users</option>
            {users.map((u) => (
              <option key={u.id} value={u.id}>{u.name}</option>
            ))}
          </select>
        </div>
      </div>
      <div className="overflow-x-auto">
        <table className="w-full">
          <thead className="bg-slate-50 border-b border-slate-100">
            <tr>
              <th className="th">Task</th>
              <th className="th">Created By</th>
              <th className="th">Status</th>
              <th className="th">Priority</th>
              <th className="th">Due Date</th>
            </tr>
          </thead>
          <tbody>
            {filteredTasks.length === 0 ? (
              <tr><td colSpan={5} className="px-4 py-10 text-center text-sm text-slate-400">No tasks found</td></tr>
            ) : (
              filteredTasks.map((task) => {
                const priority = priorityConfig[task.priority] || priorityConfig.low;
                return (
                  <tr key={task.id} className="table-row">
                    <td className="td max-w-xs">
                      <p className={`font-medium text-slate-800 truncate ${task.status === 'completed' ? 'line-through text-slate-400' : ''}`}>
                        {task.title}
                      </p>
                    </td>
                    <td className="td">
                      <div className="flex items-center gap-2">
                        <div className="w-6 h-6 bg-gradient-to-br from-blue-500 to-blue-700 rounded-full flex items-center justify-center text-white text-xxs font-bold flex-shrink-0">
                          {getUserAvatar(task.createdBy)}
                        </div>
                        <span className="text-sm text-slate-600">{getUserName(task.createdBy)}</span>
                      </div>
                    </td>
                    <td className="td">
                      <span className={task.status === 'completed' ? 'badge-green' : 'badge-blue'}>
                        {task.status === 'completed' ? 'Done' : 'Pending'}
                      </span>
                    </td>
                    <td className="td">
                      <span className={priority.cls}>{priority.label}</span>
                    </td>
                    <td className="td">
                      <div className="flex items-center gap-1 text-slate-500">
                        <Calendar size={12} />
                        <span className="text-xs">{formatDate(task.dueDate)}</span>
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

export default AllTasksTable;
