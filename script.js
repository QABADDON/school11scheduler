let tasks = [];
let currentFilter = 'all';

let taskForm = document.getElementById('taskForm');
let taskInput = document.getElementById('taskInput');
let categorySelect = document.getElementById('categorySelect');
let taskList = document.getElementById('taskList');
let emptyMessage = document.getElementById('emptyMessage');
let filterButtons = document.querySelectorAll('.filter-btn');

// сохраняю в память браузера
function saveToStorage() {
    let data = JSON.stringify(tasks);
    localStorage.setItem('myTasks', data);
}

// достаю из памяти браузера
function loadFromStorage() {
    let data = localStorage.getItem('myTasks');
    if (data != null) {
        tasks = JSON.parse(data);
    }
}

// добавляю новую задачу
function addTask(text, category) {
    let newTask = {
        id: Date.now(),
        text: text,
        category: category,
        completed: false
    };

    tasks.push(newTask);
    saveToStorage();
    renderTasks();
}

// удаляю задачу
function removeTask(id) {
    tasks = tasks.filter(function(task) {
        return task.id != id;
    });
    saveToStorage();
    renderTasks();
}

// меняю галочку (сделано / не сделано)
function toggleTask(id) {
    for (let i = 0; i < tasks.length; i++) {
        if (tasks[i].id == id) {
            tasks[i].completed = !tasks[i].completed;
            break;
        }
    }
    saveToStorage();
    renderTasks();
}

// показываю только нужные задачи
function getFilteredTasks() {
    if (currentFilter == 'active') {
        return tasks.filter(function(task) {
            return task.completed == false;
        });
    }
    if (currentFilter == 'completed') {
        return tasks.filter(function(task) {
            return task.completed == true;
        });
    }
    return tasks;
}

// рисую задачи на экране
function renderTasks() {
    let filteredTasks = getFilteredTasks();

    taskList.innerHTML = '';

    if (filteredTasks.length == 0) {
        emptyMessage.style.display = 'block';
    } else {
        emptyMessage.style.display = 'none';

        for (let i = 0; i < filteredTasks.length; i++) {
            let task = filteredTasks[i];

            let li = document.createElement('li');
            li.className = 'task-item';

            let checkbox = document.createElement('input');
            checkbox.type = 'checkbox';
            checkbox.checked = task.completed;
            checkbox.onchange = function() {
                toggleTask(task.id);
            };

            let textSpan = document.createElement('span');
            textSpan.className = 'task-text';
            if (task.completed) {
                textSpan.className += ' done';
            }
            textSpan.textContent = task.text;

            let categorySpan = document.createElement('span');
            categorySpan.className = 'task-category';
            categorySpan.textContent = task.category;

            let contentDiv = document.createElement('div');
            contentDiv.style.flex = '1';
            contentDiv.appendChild(textSpan);
            contentDiv.appendChild(document.createElement('br'));
            contentDiv.appendChild(categorySpan);

            let deleteBtn = document.createElement('button');
            deleteBtn.className = 'delete-btn';
            deleteBtn.innerHTML = '✕';
            deleteBtn.onclick = function() {
                removeTask(task.id);
            };

            li.appendChild(checkbox);
            li.appendChild(contentDiv);
            li.appendChild(deleteBtn);

            taskList.appendChild(li);
        }
    }
}

// подсвечиваю активную кнопку
function updateFilterButtons() {
    for (let i = 0; i < filterButtons.length; i++) {
        let btn = filterButtons[i];
        if (btn.dataset.filter == currentFilter) {
            btn.classList.add('active');
        } else {
            btn.classList.remove('active');
        }
    }
}

// когда нажимаю "Добавить"
taskForm.onsubmit = function(event) {
    event.preventDefault();

    let text = taskInput.value.trim();
    let category = categorySelect.value;

    if (text == '') {
        alert('Введите текст задачи!');
        return;
    }

    addTask(text, category);

    taskInput.value = '';
    taskInput.focus();
};

// когда нажимаю на фильтры
for (let i = 0; i < filterButtons.length; i++) {
    filterButtons[i].onclick = function() {
        currentFilter = this.dataset.filter;
        updateFilterButtons();
        renderTasks();
    };
}

// запускаю всё при загрузке
loadFromStorage();
renderTasks();