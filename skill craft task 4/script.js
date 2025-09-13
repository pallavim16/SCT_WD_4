let tasks = [];

function addTask() {
  const nameInput = document.getElementById('task-name');
  const dateInput = document.getElementById('task-datetime');

  const name = nameInput.value.trim();
  const datetime = dateInput.value;

  if (!name || !datetime) {
    alert("Please enter both task name and date/time.");
    return;
  }

  const task = {
    id: Date.now(),
    name,
    datetime,
    completed: false,
  };

  tasks.push(task);
  renderTasks();

  // Clear inputs
  nameInput.value = '';
  dateInput.value = '';
}

function renderTasks() {
  const list = document.getElementById('task-list');
  list.innerHTML = '';

  tasks.forEach(task => {
    const li = document.createElement('li');
    li.className = 'task-item';

    const taskHeader = document.createElement('div');
    taskHeader.className = 'task-header';

    const taskName = document.createElement('span');
    taskName.textContent = task.name + " - " + new Date(task.datetime).toLocaleString();
    if (task.completed) taskName.classList.add('completed');

    const actions = document.createElement('div');
    actions.className = 'task-actions';

    // Complete button
    const completeBtn = document.createElement('button');
    completeBtn.textContent = task.completed ? 'Undo' : 'Complete';
    completeBtn.onclick = () => toggleComplete(task.id);

    // Edit button
    const editBtn = document.createElement('button');
    editBtn.textContent = 'Edit';
    editBtn.onclick = () => editTask(task.id);

    // Delete button
    const deleteBtn = document.createElement('button');
    deleteBtn.textContent = 'Delete';
    deleteBtn.onclick = () => deleteTask(task.id);

    actions.appendChild(completeBtn);
    actions.appendChild(editBtn);
    actions.appendChild(deleteBtn);

    taskHeader.appendChild(taskName);
    taskHeader.appendChild(actions);

    li.appendChild(taskHeader);
    list.appendChild(li);
  });
}

function toggleComplete(id) {
  tasks = tasks.map(task =>
    task.id === id ? { ...task, completed: !task.completed } : task
  );
  renderTasks();
}

function editTask(id) {
  const task = tasks.find(t => t.id === id);
  const newName = prompt("Edit task name:", task.name);
  const newDatetime = prompt("Edit date/time (YYYY-MM-DDTHH:MM):", task.datetime);

  if (newName && newDatetime) {
    task.name = newName;
    task.datetime = newDatetime;
    renderTasks();
  }
}

function deleteTask(id) {
  tasks = tasks.filter(task => task.id !== id);
  renderTasks();
}
