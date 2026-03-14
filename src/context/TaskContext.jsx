import { createContext, useContext, useState, useEffect, useCallback } from 'react';
import { useAuth } from './AuthContext';
import {
  getTasks,
  createTask,
  updateTask,
  deleteTask,
  toggleTaskComplete,
  getUsers,
} from '../utils/mockApi';

const TaskContext = createContext(null);

export const TaskProvider = ({ children }) => {
  const { user } = useAuth();
  const [tasks, setTasks] = useState([]);
  const [users, setUsers] = useState([]);
  const [loading, setLoading] = useState(true);

  const loadData = useCallback(async () => {
    if (!user) return;
    setLoading(true);
    try {
      const [allTasks, allUsers] = await Promise.all([
        getTasks(user.role === 'admin' ? null : user.id),
        user.role === 'admin' ? getUsers() : Promise.resolve([]),
      ]);
      setTasks(allTasks);
      setUsers(allUsers);
    } finally {
      setLoading(false);
    }
  }, [user]);

  useEffect(() => {
    loadData();
  }, [loadData]);

  const addTask = useCallback(async (taskData) => {
    // Admin might pass a specific createdBy via the modal; users fallback to their own ID
    const payload = { ...taskData, createdBy: taskData.createdBy || user.id };
    const newTask = await createTask(payload);
    setTasks((prev) => [newTask, ...prev]);
    return newTask;
  }, [user]);

  const editTask = useCallback(async (taskId, updates) => {
    const updated = await updateTask(taskId, updates);
    setTasks((prev) => prev.map((t) => (t.id === taskId ? updated : t)));
    return updated;
  }, []);

  const removeTask = useCallback(async (taskId) => {
    await deleteTask(taskId);
    setTasks((prev) => prev.filter((t) => t.id !== taskId));
  }, []);

  const toggleComplete = useCallback(async (taskId) => {
    const updated = await toggleTaskComplete(taskId);
    setTasks((prev) => prev.map((t) => (t.id === taskId ? updated : t)));
    return updated;
  }, []);

  const addUser = useCallback(async (userData) => {
    const newUser = await import('../utils/mockApi').then((m) => m.createUser(userData));
    setUsers((prev) => [...prev, newUser]);
    return newUser;
  }, []);

  const removeUser = useCallback(async (userId) => {
    await import('../utils/mockApi').then((m) => m.deleteUser(userId));
    setUsers((prev) => prev.filter((u) => u.id !== userId));
    setTasks((prev) => prev.filter((t) => t.createdBy !== userId));
  }, []);

  return (
    <TaskContext.Provider
      value={{ tasks, users, loading, addTask, editTask, removeTask, toggleComplete, addUser, removeUser, reload: loadData }}
    >
      {children}
    </TaskContext.Provider>
  );
};

export const useTask = () => {
  const ctx = useContext(TaskContext);
  if (!ctx) throw new Error('useTask must be used within TaskProvider');
  return ctx;
};
