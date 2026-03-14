const USER_KEY = 'taskapp_user';
const USERS_KEY = 'taskapp_users';
const TASKS_KEY = 'taskapp_tasks';

export const getUser = () => {
  try {
    const raw = localStorage.getItem(USER_KEY);
    return raw ? JSON.parse(raw) : null;
  } catch {
    return null;
  }
};

export const setUser = (user) => {
  // Never store password in session
  const { password: _p, ...safe } = user;
  localStorage.setItem(USER_KEY, JSON.stringify(safe));
};

export const removeUser = () => {
  localStorage.removeItem(USER_KEY);
};

export const isAuthenticated = () => !!getUser();

// Simulate JWT token structure (for future backend integration)
export const generateToken = (user) => {
  const header = btoa(JSON.stringify({ alg: 'HS256', typ: 'JWT' }));
  const payload = btoa(JSON.stringify({
    sub: user.id,
    email: user.email,
    role: user.role,
    iat: Math.floor(Date.now() / 1000),
    exp: Math.floor(Date.now() / 1000) + 86400, // 24h
  }));
  const sig = btoa('mock-signature');
  return `${header}.${payload}.${sig}`;
};

export const getUsersFromStorage = () => {
  try {
    const raw = localStorage.getItem(USERS_KEY);
    return raw ? JSON.parse(raw) : null;
  } catch {
    return null;
  }
};

export const setUsersToStorage = (users) => {
  localStorage.setItem(USERS_KEY, JSON.stringify(users));
};

export const getTasksFromStorage = () => {
  try {
    const raw = localStorage.getItem(TASKS_KEY);
    return raw ? JSON.parse(raw) : null;
  } catch {
    return null;
  }
};

export const setTasksToStorage = (tasks) => {
  localStorage.setItem(TASKS_KEY, JSON.stringify(tasks));
};
