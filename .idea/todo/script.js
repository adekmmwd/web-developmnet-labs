
class Task {
    constructor(description) {
        this.description = description;
        this.isCompleted = false;
    }
}


let tasks = [];


const input = document.getElementById('newTaskInput');
const addButton = document.getElementById('addTaskButton');
const taskList = document.getElementById('taskList');


function renderTasks() {
    taskList.innerHTML = '';

    tasks.forEach((task, index) => {
        const listItem = document.createElement('li');

        if (task.isCompleted) {
            listItem.classList.add('completed');
        }


        listItem.innerHTML = `
            <span>${task.description}</span>
            <button onclick="deleteTask(${index})">Delete</button>
        `;


        listItem.querySelector('span').addEventListener('click', () => {
            toggleTaskCompletion(index);
        });

        taskList.appendChild(listItem);
    });
}


addButton.addEventListener('click', () => {
    const description = input.value.trim();
    if (description) {
        tasks.push(new Task(description));
        input.value = '';
        renderTasks();
    }
});


function toggleTaskCompletion(index) {
    tasks[index].isCompleted = !tasks[index].isCompleted;
    renderTasks();
}


function deleteTask(index) {
    tasks.splice(index, 1);
    renderTasks();
}