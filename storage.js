const TASKS_STORAGE_KEY = 'todo_tasks_v2';
const THEME_STORAGE_KEY = 'todo_theme_v1';
 
const TaskStorage = {
  getTasks() {
    const rawData = localStorage.getItem(TASKS_STORAGE_KEY);
    return rawData ? JSON.parse(rawData) : [];
  },
 
  saveTasks(tasks) {
    localStorage.setItem(TASKS_STORAGE_KEY, JSON.stringify(tasks));
  },
 
  getTheme() {
    return localStorage.getItem(THEME_STORAGE_KEY) || 'light';
  },
 
  saveTheme(theme) {
    localStorage.setItem(THEME_STORAGE_KEY, theme);
  }
};