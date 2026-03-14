import { useState, useMemo } from 'react';
import { Plus, Search, LayoutGrid, List, SlidersHorizontal } from 'lucide-react';
import { useAuth } from '../context/AuthContext';
import { useTask } from '../context/TaskContext';
import TaskCard from '../components/tasks/TaskCard';
import TaskTable from '../components/tasks/TaskTable';
import TaskModal from '../components/tasks/TaskModal';
import DeleteConfirm from '../components/tasks/DeleteConfirm';

const FILTERS = ['all', 'pending', 'completed'];

const Tasks = () => {
  const { user } = useAuth();
  const { tasks, users, addTask, editTask, removeTask, toggleComplete } = useTask();

  const [search, setSearch] = useState('');
  const [filter, setFilter] = useState('all');
  const [view, setView] = useState('card'); // 'card' | 'table'
  const [sortDir, setSortDir] = useState('none'); // 'none' | 'asc' | 'desc'

  const [modalOpen, setModalOpen] = useState(false);
  const [editingTask, setEditingTask] = useState(null);
  const [deleteTarget, setDeleteTarget] = useState(null);

  const filtered = useMemo(() => {
    let list = [...tasks];

    // Filter
    if (filter !== 'all') list = list.filter((t) => t.status === filter);

    // Search
    if (search.trim()) {
      const q = search.toLowerCase();
      list = list.filter(
        (t) => t.title.toLowerCase().includes(q) || t.description?.toLowerCase().includes(q)
      );
    }

    // Sort by due date
    if (sortDir === 'asc') list.sort((a, b) => new Date(a.dueDate) - new Date(b.dueDate));
    if (sortDir === 'desc') list.sort((a, b) => new Date(b.dueDate) - new Date(a.dueDate));

    return list;
  }, [tasks, filter, search, sortDir]);

  const cycleSort = () =>
    setSortDir((prev) => (prev === 'none' ? 'asc' : prev === 'asc' ? 'desc' : 'none'));

  const handleSave = async (formData) => {
    if (editingTask) {
      await editTask(editingTask.id, formData);
    } else {
      await addTask(formData);
    }
  };

  const handleEdit = (task) => {
    setEditingTask(task);
    setModalOpen(true);
  };

  const handleDeleteConfirm = async () => {
    await removeTask(deleteTarget.id);
    setDeleteTarget(null);
  };

  return (
    <div className="space-y-5 animate-fade-in">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold text-slate-800">Tasks</h1>
          <p className="text-slate-500 text-sm mt-1">Manage and track all your tasks</p>
        </div>
        <button
          onClick={() => { setEditingTask(null); setModalOpen(true); }}
          className="btn-primary"
        >
          <Plus size={16} />
          <span className="hidden sm:inline">New Task</span>
        </button>
      </div>

      {/* Toolbar */}
      <div className="flex flex-col sm:flex-row gap-3">
        {/* Search */}
        <div className="relative flex-1">
          <Search size={16} className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" />
          <input
            type="text"
            placeholder="Search tasks..."
            className="input-field pl-9"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
          />
        </div>

        <div className="flex items-center gap-2">
          {/* Filter tabs */}
          <div className="flex items-center bg-slate-100 rounded-lg p-1 gap-1">
            {FILTERS.map((f) => (
              <button
                key={f}
                onClick={() => setFilter(f)}
                className={`px-3 py-1.5 text-xs font-medium rounded-md capitalize transition-all ${
                  filter === f
                    ? 'bg-white text-slate-800 shadow-sm'
                    : 'text-slate-500 hover:text-slate-700'
                }`}
              >
                {f}
              </button>
            ))}
          </div>

          {/* Sort */}
          <button
            onClick={cycleSort}
            className={`btn-icon ${sortDir !== 'none' ? 'bg-blue-50 text-blue-600' : ''}`}
            title={`Sort by due date (${sortDir})`}
          >
            <SlidersHorizontal size={16} />
          </button>

          {/* View toggle */}
          <div className="flex items-center bg-slate-100 rounded-lg p-1">
            <button
              onClick={() => setView('card')}
              className={`btn-icon w-7 h-7 ${view === 'card' ? 'bg-white shadow-sm text-slate-700' : 'text-slate-400'}`}
            >
              <LayoutGrid size={14} />
            </button>
            <button
              onClick={() => setView('table')}
              className={`btn-icon w-7 h-7 ${view === 'table' ? 'bg-white shadow-sm text-slate-700' : 'text-slate-400'}`}
            >
              <List size={14} />
            </button>
          </div>
        </div>
      </div>

      {/* Count */}
      <p className="text-sm text-slate-500">
        Showing <strong className="text-slate-700">{filtered.length}</strong> task{filtered.length !== 1 ? 's' : ''}
        {filter !== 'all' && <span className="capitalize"> · {filter}</span>}
        {sortDir !== 'none' && <span> · sorted by due date ({sortDir}ending)</span>}
      </p>

      {/* Task list */}
      {view === 'card' ? (
        <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-4">
          {filtered.length === 0 ? (
            <div className="col-span-full card py-16 text-center">
              <p className="text-slate-400 text-sm">No tasks match your criteria.</p>
              <button
                onClick={() => { setFilter('all'); setSearch(''); }}
                className="mt-3 text-blue-600 text-sm hover:underline"
              >
                Clear filters
              </button>
            </div>
          ) : (
            filtered.map((task) => (
              <TaskCard
                key={task.id}
                task={task}
                onEdit={handleEdit}
                onDelete={setDeleteTarget}
                onToggle={toggleComplete}
              />
            ))
          )}
        </div>
      ) : (
        <TaskTable
          tasks={filtered}
          onEdit={handleEdit}
          onDelete={setDeleteTarget}
          onToggle={toggleComplete}
          onSort={cycleSort}
          sortDir={sortDir}
        />
      )}

      {/* Modals */}
      <TaskModal
        open={modalOpen}
        onClose={() => { setModalOpen(false); setEditingTask(null); }}
        onSave={handleSave}
        task={editingTask}
        currentUser={user}
        allUsers={users}
      />
      <DeleteConfirm
        open={!!deleteTarget}
        onClose={() => setDeleteTarget(null)}
        onConfirm={handleDeleteConfirm}
        taskTitle={deleteTarget?.title}
      />
    </div>
  );
};

export default Tasks;
