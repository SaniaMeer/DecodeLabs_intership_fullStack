const API_URL = 'http://localhost:3000/api/tasks';

let tasks = [];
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

async function fetchTasks() {
  try {
    const res = await fetch(API_URL);
    const json = await res.json();
    tasks = json.data || [];
    renderTasks();
  } catch (err) {
    console.error('Fetch error:', err);
  }
}

async function addTask(e) {
  e.preventDefault();

  const newTask = {
    title: document.getElementById('taskTitle').value.trim(),
    subject: document.getElementById('taskSubject').value,
    priority: document.getElementById('taskPriority').value,
    date: document.getElementById('taskDate').value
  };

  try {
    const res = await fetch(API_URL, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(newTask)
    });

    const json = await res.json();
    if (json.success) {
      tasks.push(json.data);
      renderTasks();
      taskForm.reset();
    }
  } catch (err) {
    console.error('Add error:', err);
  }
}

async function toggleTask(id) {
  const task = tasks.find(t => String(t.id) === String(id));
  if (!task) return;

  const targetStatus = !task.completed;

  try {
    const res = await fetch(`${API_URL}/${id}`, {
      method: 'PUT',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ completed: targetStatus })
    });

    const json = await res.json();
    if (json.success) {
      task.completed = json.data.completed;
      renderTasks();
    }
  } catch (err) {
    console.error('Toggle error:', err);
  }
}

async function deleteTask(id) {
  try {
    const res = await fetch(`${API_URL}/${id}`, {
      method: 'DELETE'
    });

    const json = await res.json();
    if (json.success) {
      tasks = tasks.filter(t => String(t.id) !== String(id));
      renderTasks();
    }
  } catch (err) {
    console.error('Delete error:', err);
  }
}

function updateMetrics() {
  const total = tasks.length;
  const completed = tasks.filter(t => Boolean(t.completed)).length;
  const pending = total - completed;
  const percentage = total === 0 ? 0 : Math.round((completed / total) * 100);

  totalTasksCount.textContent = total;
  completedTasksCount.textContent = completed;
  pendingTasksCount.textContent = pending;
  progressBarFill.style.width = `${percentage}%`;
  progressPercentage.textContent = `${percentage}%`;
}

function renderTasks() {
  taskList.innerHTML = '';

  const filteredTasks = tasks.filter(t => {
    if (currentFilter === 'pending') return !t.completed;
    if (currentFilter === 'completed') return t.completed;
    return true;
  });

  if (filteredTasks.length === 0) {
    taskList.innerHTML = '<p class="empty-message">No tasks found for this view.</p>';
  } else {
    filteredTasks.forEach(task => {
      const item = document.createElement('article');
      item.className = `task-item ${task.completed ? 'completed' : ''}`;
      item.innerHTML = `
        <div class="task-left">
          <input 
            type="checkbox" 
            class="task-checkbox" 
            ${task.completed ? 'checked' : ''}
            data-id="${task.id}"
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
        <button class="delete-btn" data-id="${task.id}" aria-label="Delete task">&times;</button>
      `;
      taskList.appendChild(item);
    });

    // Clean event delegation for checkboxes and delete buttons
    taskList.querySelectorAll('.task-checkbox').forEach(box => {
      box.addEventListener('change', (e) => {
        toggleTask(e.target.dataset.id);
      });
    });

    taskList.querySelectorAll('.delete-btn').forEach(btn => {
      btn.addEventListener('click', (e) => {
        deleteTask(e.target.dataset.id);
      });
    });
  }

  updateMetrics();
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

// Window assignment to prevent any missing global references
window.toggleTask = toggleTask;
window.deleteTask = deleteTask;

fetchTasks();