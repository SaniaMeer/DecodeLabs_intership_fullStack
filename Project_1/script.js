let tasks = JSON.parse(localStorage.getItem('study_tasks')) || [
  {
    id: 1,
    title: 'Review Responsive Grid Concepts',
    subject: 'Web Development',
    priority: 'High',
    date: '2026-08-28',
    completed: false
  },
  {
    id: 2,
    title: 'Complete Linear Algebra Set',
    subject: 'Mathematics',
    priority: 'Medium',
    date: '2026-08-30',
    completed: true
  }
];

let currentFilter = 'all';

const taskForm = document.getElementById('taskForm');
const taskList = document.getElementById('taskList');
const menuToggle = document.getElementById('menuToggle');
const mainNav = document.getElementById('mainNav');
const filterBtns = document.querySelectorAll('.filter-btn');

const totalTasksCount = document.getElementById('totalTasksCount');
const completedTasksCount = document.getElementById('completedTasksCount');
const pendingTasksCount = document.getElementById('pendingTasksCount');
const progressBarFill = document.getElementById('progressBarFill');
const progressPercentage = document.getElementById('progressPercentage');

function saveTasks() {
  localStorage.setItem('study_tasks', JSON.stringify(tasks));
}

function updateMetrics() {
  const total = tasks.length;
  const completed = tasks.filter(task => task.completed).length;
  const pending = total - completed;
  const percentage = total === 0 ? 0 : Math.round((completed / total) * 100);

  totalTasksCount.textContent = total;
  completedTasksCount.textContent = completed;
  pendingTasksCount.textContent = pending;
  progressBarFill.style.width = percentage + '%';
  progressPercentage.textContent = percentage + '%';
}

function renderTasks() {
  taskList.innerHTML = '';

  const filteredTasks = tasks.filter(task => {
    if (currentFilter === 'pending') return !task.completed;
    if (currentFilter === 'completed') return task.completed;
    return true;
  });

  if (filteredTasks.length === 0) {
    taskList.innerHTML = '<p class="empty-message">No tasks found for this view.</p>';
    updateMetrics();
    return;
  }

  filteredTasks.forEach(task => {
    const taskArticle = document.createElement('article');
    taskArticle.className = `task-item ${task.completed ? 'completed' : ''}`;

    taskArticle.innerHTML = `
      <div class="task-left">
        <input 
          type="checkbox" 
          class="task-checkbox" 
          ${task.completed ? 'checked' : ''}
          onclick="toggleTask(${task.id})"
        >
        <div class="task-info">
          <span class="task-text-title">${task.title}</span>
          <div class="task-meta">
            <span class="badge">${task.subject}</span>
            <span>Priority: ${task.priority}</span>
            <span>Due: ${task.date}</span>
          </div>
        </div>
      </div>
      <button class="delete-btn" onclick="deleteTask(${task.id})" aria-label="Delete task">&times;</button>
    `;

    taskList.appendChild(taskArticle);
  });

  updateMetrics();
}

function addTask(e) {
  e.preventDefault();

  const titleInput = document.getElementById('taskTitle');
  const subjectInput = document.getElementById('taskSubject');
  const priorityInput = document.getElementById('taskPriority');
  const dateInput = document.getElementById('taskDate');

  const newTask = {
    id: Date.now(),
    title: titleInput.value.trim(),
    subject: subjectInput.value,
    priority: priorityInput.value,
    date: dateInput.value,
    completed: false
  };

  tasks.push(newTask);
  saveTasks();
  renderTasks();
  taskForm.reset();
}

function toggleTask(id) {
  tasks = tasks.map(task => {
    if (task.id === id) {
      return { ...task, completed: !task.completed };
    }
    return task;
  });
  saveTasks();
  renderTasks();
}

function deleteTask(id) {
  tasks = tasks.filter(task => task.id !== id);
  saveTasks();
  renderTasks();
}

taskForm.addEventListener('submit', addTask);

filterBtns.forEach(btn => {
  btn.addEventListener('click', () => {
    filterBtns.forEach(b => b.classList.remove('active'));
    btn.classList.add('active');
    currentFilter = btn.dataset.filter;
    renderTasks();
  });
});

menuToggle.addEventListener('click', () => {
  mainNav.classList.toggle('active');
});

renderTasks();