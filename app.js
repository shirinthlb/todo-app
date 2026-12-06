let tasks = [];

const taskForm = document.getElementById('task-form');
const taskInput = document.getElementById('task-input');
const taskList = document.querySelector('.task-list');

const addTask = () => {
    const text = taskInput.value.trim();

    if (text) {
        tasks.push({ text: text, completed: false });
        taskInput.value = "";
        updateTasksList();
    }
};

const toggleTaskComplete = (index) => {
    tasks[index].completed = !tasks[index].completed;
    updateTasksList();
};

const deleteTask = (index) => {
    tasks.splice(index, 1);
    updateTasksList();
};

const updateStats = () => {
    const done = tasks.filter((t) => t.completed).length;
    const total = tasks.length;
    document.getElementById('numbers').textContent = `${done} / ${total}`;
    document.getElementById('progress').style.width =
        total ? `${(done / total) * 100}%` : '0%';
};

const updateTasksList = () => {
    taskList.innerHTML = '';

    tasks.forEach((task, index) => {
        const listItem = document.createElement('li');
        if (task.completed) listItem.classList.add('completed');

        listItem.innerHTML = `
            <div class="task">
                <input type="checkbox" class="checkbox" ${task.completed ? 'checked' : ''}>
                <span>${task.text}</span>
            </div>
            <button class="delete-btn">✕</button>
        `;

        listItem.querySelector('.checkbox')
            .addEventListener('change', () => toggleTaskComplete(index));
        listItem.querySelector('.delete-btn')
            .addEventListener('click', () => deleteTask(index));

        taskList.append(listItem);
    });

    updateStats();
};

taskForm.addEventListener('submit', (e) => {
    e.preventDefault();
    addTask();
});
