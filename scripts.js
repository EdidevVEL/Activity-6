let tasks = []; // { id, text, completed, priority, createdAt }
let currentFilter = 'all';

const els = {
  input: document.getElementById('taskInput'),
  addBtn: document.getElementById('addBtn'),
  priority: document.getElementById('prioritySelect'),
  list: document.getElementById('todo-list'),
  empty: document.getElementById('emptyState'),
  yourTasks: document.getElementById('yourTasks'),
  countBadge: document.getElementById('ytCount'),
  filterBtns: document.querySelectorAll('.filter-btn'),
  markAllDoneBtn: document.getElementById('markAllDoneBtn'),
  deleteCompletedBtn: document.getElementById('deleteCompletedBtn'),
  clearAllBtn: document.getElementById('clearAllBtn'),
};

const uid = () => `${Date.now()}-${Math.random().toString(36).slice(2, 8)}`;
const fmt = d => new Date(d).toLocaleString([], { month: 'short', day: 'numeric', hour: '2-digit', minute: '2-digit' });

function showSection() { els.yourTasks.classList.toggle('hidden', tasks.length === 0); }
function setEmptyState(visible) { els.empty.style.display = (tasks.length === 0 || visible === 0) ? 'block' : 'none'; }

/*  Required separated functions  */
function createTaskElement(task) {
  const li = document.createElement('li'); li.dataset.id = task.id;

  const pr = document.createElement('span');
  pr.className = `task-priority priority-${task.priority}`;

  const item = document.createElement('div');
  item.className = 'task-item' + (task.completed ? ' completed' : '');

  const txt = document.createElement('span');
  txt.className = 'task-text'; txt.textContent = task.text; txt.title = 'Double-click to edit';

  const tm = document.createElement('small');
  tm.className = 'task-time'; tm.textContent = `• ${fmt(task.createdAt)}`;

  const acts = document.createElement('div'); acts.className = 'task-actions';
  const toggle = document.createElement('button'); toggle.className = 'toggle-btn task-btn'; toggle.textContent = task.completed ? 'Undo' : 'Done';
  const del = document.createElement('button'); del.className = 'delete-btn task-btn'; del.textContent = 'Delete';

  acts.append(toggle, del); item.append(txt, tm); li.append(pr, item, acts);
  return li;
}

function addTask(taskText) {
  const text = (taskText ?? els.input.value).trim();
  const priority = els.priority?.value || 'medium';
  if (!text) { alert('Task cannot be empty.'); return; }

  tasks.push({ id: uid(), text, completed: false, priority, createdAt: Date.now() });
  renderTasks(); updateTaskStats();
  els.input.value = ''; els.input.focus();
}

function deleteTask(taskId) {
  const i = tasks.findIndex(t => t.id === taskId); if (i < 0) return;
  if (!confirm('Delete this task?')) return;
  tasks.splice(i, 1); renderTasks(); updateTaskStats();
}

function toggleTaskStatus(taskId) {
  const t = tasks.find(x => x.id === taskId); if (!t) return;
  t.completed = !t.completed; renderTasks(); updateTaskStats();
}

function updateTaskStats() {
  const total = tasks.length, completed = tasks.filter(t => t.completed).length;
  els.countBadge.textContent = total;
  els.countBadge.title = `Total: ${total} | Pending: ${total - completed} | Completed: ${completed}`;
  showSection();
}

function filterTasks(type) {
  currentFilter = type;
  els.filterBtns.forEach(b => b.classList.toggle('active', b.dataset.filter === type));
  renderTasks();
}

/* Rendering & Sorting  */
function getFilteredTasks() {
  if (currentFilter === 'pending') return tasks.filter(t => !t.completed);
  if (currentFilter === 'completed') return tasks.filter(t => t.completed);
  return tasks.slice();
}

function sortTasks(list) {
  const rank = { high: 0, medium: 1, low: 2 };
  return list.slice().sort((a, b) => (b.createdAt - a.createdAt) || (rank[a.priority] - rank[b.priority]));
}

function renderTasks() {
  els.list.innerHTML = '';
  const visible = sortTasks(getFilteredTasks());
  visible.forEach(t => els.list.appendChild(createTaskElement(t)));
  setEmptyState(visible.length);
}

/*  Editing Part E */
function enterEditMode(li, task) {
  const textEl = li.querySelector('.task-text'); if (!textEl || li.querySelector('.edit-input')) return;
  const val = textEl.textContent;
  const input = document.createElement('input'); input.type = 'text'; input.value = val; input.className = 'edit-input'; input.style.width = '100%';
  textEl.replaceWith(input); input.focus(); input.setSelectionRange(val.length, val.length);

  const commit = () => {
    const v = input.value.trim(); if (!v) { alert('Task text cannot be empty.'); input.focus(); return; }
    task.text = v; renderTasks(); updateTaskStats();
  };
  const cancel = () => { renderTasks(); };

  input.addEventListener('keydown', e => { if (e.key === 'Enter') commit(); if (e.key === 'Escape') cancel(); });
  input.addEventListener('blur', commit);
}

/*  Events  */
// Add
els.addBtn?.addEventListener('click', () => addTask());
els.input?.addEventListener('keydown', e => { if (e.key === 'Enter') addTask(); });

// Filters
els.filterBtns.forEach(b => b.addEventListener('click', () => filterTasks(b.dataset.filter)));

// Bulk ops
els.markAllDoneBtn?.addEventListener('click', () => { tasks.forEach(t => t.completed = true); renderTasks(); updateTaskStats(); });
els.deleteCompletedBtn?.addEventListener('click', () => {
  const n = tasks.filter(t => t.completed).length; if (!n) return alert('No completed tasks to delete.');
  if (!confirm(`Delete ${n} completed task(s)?`)) return;
  tasks = tasks.filter(t => !t.completed); renderTasks(); updateTaskStats();
});
els.clearAllBtn?.addEventListener('click', () => { if (!tasks.length) return; if (!confirm('Clear ALL tasks?')) return; tasks = []; renderTasks(); updateTaskStats(); });

// Delegation for toggle/delete/edit
els.list?.addEventListener('click', e => {
  const li = e.target.closest('li'); if (!li) return; const id = li.dataset.id;
  if (e.target.matches('.toggle-btn')) toggleTaskStatus(id);
  if (e.target.matches('.delete-btn')) deleteTask(id);
});
els.list?.addEventListener('dblclick', e => {
  const li = e.target.closest('li'); if (!li) return; const id = li.dataset.id;
  if (!e.target.matches('.task-text')) return;
  const task = tasks.find(t => t.id === id); if (task) enterEditMode(li, task);
});

/* Init  */
document.addEventListener('DOMContentLoaded', () => {
  renderTasks(); updateTaskStats();
  els.filterBtns.forEach(b => b.classList.toggle('active', b.dataset.filter === currentFilter));
});
