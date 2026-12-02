const TaskUI = {
  applyTheme(theme, toggleButton) {
    document.documentElement.dataset.theme = theme;
    if (toggleButton) {
      toggleButton.textContent = theme === 'dark' ? '☀️ Светлая' : '🌙 Тёмная';
    }
  },
 
  isTaskOverdue(task) {
    if (!task.dueDate && !task.dueTime) return false;
    if (task.completed || task.paused) return false;
 
    const now = new Date();
 
    if (task.dueDate && task.dueTime) {
      const deadline = new Date(`${task.dueDate}T${task.dueTime}`);
      return now > deadline;
    }
 
    if (task.dueDate) {
      const endOfDay = new Date(`${task.dueDate}T23:59:59`);
      return now > endOfDay;
    }
 
    if (task.dueTime) {
      const [hours, minutes] = task.dueTime.split(':').map(Number);
      const todayDeadline = new Date();
      todayDeadline.setHours(hours, minutes, 0, 0);
      return now > todayDeadline;
    }
 
    return false;
  },
 
  renderList(tasks, filter, listElement, counterElement) {
    listElement.innerHTML = '';
 
    const filteredTasks = tasks.filter((task) => {
      if (filter === 'favorite') return Boolean(task.favorite);
      if (filter === 'paused') return Boolean(task.paused);
      if (filter === 'completed') return Boolean(task.completed);
      return true;
    });
 
    const remainingCount = tasks.filter((t) => !t.completed && !t.paused).length;
    counterElement.textContent = `В работе: ${remainingCount}`;
 
    if (filteredTasks.length === 0) {
      const emptyMessage = document.createElement('li');
      emptyMessage.classList.add('empty-state');
      emptyMessage.textContent = 'Задач в этом разделе пока нет';
      listElement.appendChild(emptyMessage);
      return;
    }
 
    filteredTasks.forEach((task) => {
      const overdue = this.isTaskOverdue(task);
 
      const item = document.createElement('li');
      item.classList.add('task-item');
      item.dataset.id = task.id;
      if (task.completed) item.classList.add('completed');
      if (task.paused) item.classList.add('paused');
      if (overdue) item.classList.add('overdue');
 
      const mainBlock = document.createElement('div');
      mainBlock.classList.add('task-main');
 
      const checkbox = document.createElement('input');
      checkbox.type = 'checkbox';
      checkbox.classList.add('task-checkbox');
      checkbox.checked = Boolean(task.completed);
      checkbox.title = 'Отметить как выполненную';
 
      const contentBlock = document.createElement('div');
      contentBlock.classList.add('task-content');
 
      const textSpan = document.createElement('span');
      textSpan.classList.add('task-text');
      textSpan.textContent = task.text;
 
      contentBlock.appendChild(textSpan);
 
      const badgesRow = document.createElement('div');
      badgesRow.classList.add('task-badges');
 
      if (task.dueDate) {
        const dateBadge = document.createElement('span');
        dateBadge.classList.add('badge');
        dateBadge.textContent = `📅 ${task.dueDate}`;
        badgesRow.appendChild(dateBadge);
      }
 
      if (task.dueTime) {
        const timeBadge = document.createElement('span');
        timeBadge.classList.add('badge');
        timeBadge.textContent = `⏰ до ${task.dueTime}`;
        badgesRow.appendChild(timeBadge);
      }
 
      if (task.paused) {
        const pausedBadge = document.createElement('span');
        pausedBadge.classList.add('badge', 'badge-paused');
        pausedBadge.textContent = '⏸ На паузе';
        badgesRow.appendChild(pausedBadge);
      }
 
      if (overdue) {
        const overdueBadge = document.createElement('span');
        overdueBadge.classList.add('badge', 'badge-overdue');
        overdueBadge.textContent = 'Время вышло';
        badgesRow.appendChild(overdueBadge);
      }
 
      if (badgesRow.childNodes.length > 0) {
        contentBlock.appendChild(badgesRow);
      }
 
      mainBlock.appendChild(checkbox);
      mainBlock.appendChild(contentBlock);
 
      const actionsBlock = document.createElement('div');
      actionsBlock.classList.add('task-actions');
 
      const favBtn = document.createElement('button');
      favBtn.type = 'button';
      favBtn.classList.add('action-btn', 'btn-favorite');
      if (task.favorite) favBtn.classList.add('fav-active');
      favBtn.textContent = task.favorite ? '★' : '☆';
      favBtn.title = task.favorite ? 'Убрать из избранного' : 'В избранное';
 
      const pauseBtn = document.createElement('button');
      pauseBtn.type = 'button';
      pauseBtn.classList.add('action-btn', 'btn-pause');
      if (task.paused) pauseBtn.classList.add('pause-active');
      pauseBtn.textContent = task.paused ? '▶' : '⏸';
      pauseBtn.title = task.paused ? 'Возобновить задачу' : 'Поставить на паузу';
 
      const deleteBtn = document.createElement('button');
      deleteBtn.type = 'button';
      deleteBtn.classList.add('action-btn', 'btn-delete');
      deleteBtn.textContent = '✕';
      deleteBtn.title = 'Удалить задачу';
 
      actionsBlock.appendChild(favBtn);
      actionsBlock.appendChild(pauseBtn);
      actionsBlock.appendChild(deleteBtn);
 
      item.appendChild(mainBlock);
      item.appendChild(actionsBlock);
 
      listElement.appendChild(item);
    });
  }
};