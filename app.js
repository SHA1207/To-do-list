const taskInput = document.getElementById("task");
const addBtn = document.getElementById("add");
const taskList = document.getElementById("tasklist");

addBtn.addEventListener("click", (event) => {
    event.preventDefault();
    const taskText = taskInput.value.trim();
    if (taskText !== "") {
        createTask(taskText);
        taskInput.value = "";
    }
});

function createTask(text) {
    const listItem = document.createElement("li");
    listItem.innerHTML = `
        <div class="task-content">
            <div class="checkbox"></div>
            <span>${text}</span>
        </div>
        <button class="delete">Delete</button>
    `;
    taskList.appendChild(listItem);
}

taskList.addEventListener("click", (event) => {
    const clickedElement = event.target;

    
    if (clickedElement.classList.contains("delete")) {
        const listItem = clickedElement.closest("li");
        if (listItem) {
            listItem.remove();
        }
    }

    else {
        const listItem = clickedElement.closest("li");
        if (listItem) {
            listItem.classList.toggle("completed");
        }
    }
});