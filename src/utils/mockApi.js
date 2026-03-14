import {
  MOCK_USERS,
  MOCK_TASKS,
} from '../data/mockData';
import {
  getUsersFromStorage,
  setUsersToStorage,
  getTasksFromStorage,
  setTasksToStorage,
} from './auth';

const delay = (ms = 300) => new Promise((r) => setTimeout(r, ms));

// Initialize storage from mock data on first load
const initUsers = () => {
  let users = getUsersFromStorage();
  if (!users) {
    setUsersToStorage(MOCK_USERS);
    users = MOCK_USERS;
  }
  return users;
};

const initTasks = () => {
  let tasks = getTasksFromStorage();
  if (!tasks) {
    setTasksToStorage(MOCK_TASKS);
    tasks = MOCK_TASKS;
  }
  return tasks;
};

// ─── Auth ────────────────────────────────────────────────────────────────────

export const loginUser = async (email, password) => {
  await delay(400);
  const users = initUsers();
  const user = users.find(
    (u) => u.email.toLowerCase() === email.toLowerCase() && u.password === password
  );
  if (!user) throw new Error('Invalid email or password');
  return user;
};

export const registerUser = async ({ name, email, password, role = 'user' }) => {
  await delay(300);
  const users = initUsers();
  if (users.find((u) => u.email.toLowerCase() === email.toLowerCase())) {
    throw new Error('A user with this email already exists');
  }
  const newUser = {
    id: `u${Date.now()}`,
    name,
    email,
    password,
    role,
    avatar: name
      .split(' ')
      .map((w) => w[0])
      .join('')
      .toUpperCase()
      .slice(0, 2),
    createdAt: new Date().toISOString(),
  };
  setUsersToStorage([...users, newUser]);
  return newUser;
};

// ─── Users ───────────────────────────────────────────────────────────────────

export const getUsers = async () => {
  await delay(200);
  return initUsers();
};

export const createUser = async (userData) => {
  return registerUser(userData);
};

export const deleteUser = async (userId) => {
  await delay(200);
  const users = initUsers();
  const updated = users.filter((u) => u.id !== userId);
  setUsersToStorage(updated);
  // Also remove their tasks
  const tasks = initTasks();
  const updatedTasks = tasks.filter((t) => t.createdBy !== userId);
  setTasksToStorage(updatedTasks);
  return true;
};

export const updateUserProfile = async (userId, updates) => {
  await delay(200);
  const users = initUsers();
  const updated = users.map((u) =>
    u.id === userId ? { ...u, ...updates } : u
  );
  setUsersToStorage(updated);
  return updated.find((u) => u.id === userId);
};

// ─── Tasks ───────────────────────────────────────────────────────────────────

export const getTasks = async (userId = null) => {
  await delay(200);
  const tasks = initTasks();
  if (userId) return tasks.filter((t) => t.createdBy === userId);
  return tasks;
};

export const createTask = async (taskData) => {
  await delay(300);
  const tasks = initTasks();
  const newTask = {
    id: `t${Date.now()}`,
    ...taskData,
    createdAt: new Date().toISOString(),
  };
  setTasksToStorage([...tasks, newTask]);
  return newTask;
};

export const updateTask = async (taskId, updates) => {
  await delay(200);
  const tasks = initTasks();
  const updated = tasks.map((t) =>
    t.id === taskId ? { ...t, ...updates } : t
  );
  setTasksToStorage(updated);
  return updated.find((t) => t.id === taskId);
};

export const deleteTask = async (taskId) => {
  await delay(200);
  const tasks = initTasks();
  const updated = tasks.filter((t) => t.id !== taskId);
  setTasksToStorage(updated);
  return true;
};

export const toggleTaskComplete = async (taskId) => {
  await delay(150);
  const tasks = initTasks();
  const updated = tasks.map((t) =>
    t.id === taskId
      ? { ...t, status: t.status === 'completed' ? 'pending' : 'completed' }
      : t
  );
  setTasksToStorage(updated);
  return updated.find((t) => t.id === taskId);
};
