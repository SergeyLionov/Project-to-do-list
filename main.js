document.addEventListener('DOMContentLoaded', () => {
  const taskForm = document.getElementById('task-form');
  const taskInput = document.getElementById('task-input');
  const taskDateInput = document.getElementById('task-date');
  const taskTimeInput = document.getElementById('task-time');
  const newFavoriteBtn = document.getElementById('new-favorite-btn');
  const themeToggleBtn = document.getElementById('theme-toggle');
  const taskList = document.getElementById('task-list');
  const counterElement = document.getElementById('tasks-counter');
  const filterButtons = document.querySelectorAll('.filter-btn');
 
  let tasks = TaskStorage.getTasks();
  let currentFilter = 'all';
  let currentTheme = TaskStorage.getTheme();
  let newTaskFavorite = false;
 
  TaskUI.applyTheme(currentTheme, themeToggleBtn);
 
  function updateApp() {
    TaskStorage.saveTasks(tasks);
    TaskUI.renderList(tasks, currentFilter, taskList, counterElement);
  }
 
  // Переключение избранного ещё до отправки формы
  newFavoriteBtn.addEventListener('click', () => {
    newTaskFavorite = !newTaskFavorite;
    newFavoriteBtn.classList.toggle('active', newTaskFavorite);
    newFavoriteBtn.setAttribute('aria-pressed', String(newTaskFavorite));
    newFavoriteBtn.textContent = newTaskFavorite ? '★' : '☆';
  });
 
  // Переключение светлой и тёмной темы
  themeToggleBtn.addEventListener('click', () => {
    currentTheme = currentTheme === 'light' ? 'dark' : 'light';
    TaskStorage.saveTheme(currentTheme);
    TaskUI.applyTheme(currentTheme, themeToggleBtn);
  });
 
  // Добавление новой задачи с датой, временем и флагом избранного
  taskForm.addEventListener('submit', (event) => {
    event.preventDefault();
    const text = taskInput.value.trim();
    if (!text) return;
 
    const newTask = {
      id: Date.now().toString(),
      text,
      dueDate: taskDateInput.value || '',
      dueTime: taskTimeInput.value || '',
      favorite: newTaskFavorite,
      paused: false,
      completed: false
    };
 
    tasks.unshift(newTask);
 
    // Сбрасываем поля формы
    taskInput.value = '';
    taskDateInput.value = '';
    taskTimeInput.value = '';
    newTaskFavorite = false;
    newFavoriteBtn.classList.remove('active');
    newFavoriteBtn.setAttribute('aria-pressed', 'false');
    newFavoriteBtn.textContent = '☆';
 
    updateApp();
  });
 
  // Обработка кликов внутри списка через делегирование событий
  taskList.addEventListener('click', (event) => {
    const item = event.target.closest('.task-item');
    if (!item) return;
 
    const taskId = item.dataset.id;
 
    if (event.target.classList.contains('btn-delete')) {
      tasks = tasks.filter((task) => task.id !== taskId);
      updateApp();
      return;
    }
 
    if (event.target.classList.contains('btn-favorite')) {
      tasks = tasks.map((task) =>
        task.id === taskId ? { ...task, favorite: !task.favorite } : task
      );
      updateApp();
      return;
    }
 
    if (event.target.classList.contains('btn-pause')) {
      tasks = tasks.map((task) =>
        task.id === taskId
          ? { ...task, paused: !task.paused, completed: !task.paused ? false : task.completed }
          : task
      );
      updateApp();
      return;
    }
 
    if (event.target.classList.contains('task-checkbox')) {
      tasks = tasks.map((task) =>
        task.id === taskId
          ? { ...task, completed: !task.completed, paused: !task.completed ? false : task.paused }
          : task
      );
      updateApp();
    }
  });
 
  // Фильтрация задач
  filterButtons.forEach((btn) => {
    btn.addEventListener('click', () => {
      filterButtons.forEach((b) => b.classList.remove('active'));
      btn.classList.add('active');
      currentFilter = btn.dataset.filter;
      updateApp();
    });
  });
 
  // Периодическая проверка дедлайнов
  setInterval(() => {
    TaskUI.renderList(tasks, currentFilter, taskList, counterElement);
  }, 30000);
 
  updateApp();
});