const taskInput = document.getElementById("taskInput");
const dateInput = document.getElementById("dateInput");
const addButton = document.getElementById("addButton");
const todoList = document.getElementById("todoList");

function getFormattedDate(dateString) {
    const targetDate = dateString ? new Date(dateString) : new Date();
    const year = targetDate.getFullYear();
    const month = targetDate.getMonth() + 1;
    const day = targetDate.getDate();

    const hours = String(targetDate.getHours()).padStart(2, "0");
    const minutes = String(targetDate.getMinutes()).padStart(2, "0");

    return `${year}년 ${month}월 ${day}일 ${hours}:${minutes}`;
}

function addTask() {
    const text = taskInput.value.trim();
    if (text === "") return;

    const li = document.createElement("li");
    const uniqueId = "task_" + Date.now();

    const dateTime = getFormattedDate(dateInput.value);

    li.innerHTML = `
    <div class="task-content">
        <input type="checkbox" id="${uniqueId}">
        <div class="task-info">
            <label for="${uniqueId}" class="task-text">${text}</label>
            <span class="task-date">${dateTime}</span>
        </div>
    </div>
    <button class="delete-btn">삭제</button>
    `;

    li.querySelector(".delete-btn").addEventListener("click", function () {
        li.remove();
    });

    li.querySelector('input[type="checkbox"]').addEventListener("change", function (e) {
        if (e.target.checked) {
            li.classList.add("completed");
        } else {
            li.classList.remove("completed");
        }
    });

    todoList.appendChild(li);

    taskInput.value = "";
    dateInput.value = "";
}

addButton.addEventListener("click", addTask);

taskInput.addEventListener("keypress", function (e) {
    if (e.key === "Enter") {
        addTask();
    }
});
