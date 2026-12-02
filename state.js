import { loadTasks } from './storage.js';

const PRIORITY_ORDER = { high: 0, medium: 1, low: 2 };
let tasks = loadTasks();

export const getTasks = () => tasks;

export function addTask(text, priority, due) {
  tasks.push({ id: Date.now(), text, priority, due, done: false, createdAt: Date.now() });
}

export function toggleTask(id) {
  const task = tasks.find((t) => t.id === id);
  task.done = !task.done;
}

export function editTask(id, text) {
  tasks.find((t) => t.id === id).text = text;
}

export function deleteTask(id) {
  const index = tasks.findIndex((t) => t.id === id);
  const [task] = tasks.splice(index, 1);
  return { task, index };
}

export function restoreTask({ task, index }) {
  tasks.splice(index, 0, task);
}

export function clearDone() {
  tasks = tasks.filter((t) => !t.done);
}

export function moveTask(fromId, toId) {
  const from = tasks.findIndex((t) => t.id === fromId);
  const [task] = tasks.splice(from, 1);
  const to = tasks.findIndex((t) => t.id === toId);
  tasks.splice(to, 0, task);
}

const sorters = {
  manual: () => 0,
  priority: (a, b) => PRIORITY_ORDER[a.priority] - PRIORITY_ORDER[b.priority],
   due: (a, b) => (a.due || '9999').localeCompare(b.due || '9999'),
  created: (a, b) => b.createdAt - a.createdAt,
};

export function getVisibleTasks({ filter, search, sort }) {
  const query = search.trim().toLowerCase();
  return tasks
    .filter((t) => filter === 'all' || (filter === 'done') === t.done)
    .filter((t) => t.text.toLowerCase().includes(query))
    .sort(sorters[sort]);
}

export function getStats() {
  const done = tasks.filter((t) => t.done).length;
  return { total: tasks.length, done, percent: tasks.length ? Math.round((done / tasks.length) * 100) : 0 };
}