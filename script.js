$(document).ready(function () {
    loadTasks();
});

// Load tasks from localStorage
function loadTasks() {
    let tasks = JSON.parse(localStorage.getItem("tasks")) || [];

    $("#taskList").empty();

    tasks.forEach(function (task, index) {
        $("#taskList").append(`
            <li>
                ${task}
                <button onclick="deleteTask(${index})">X</button>
            </li>
        `);
    });
}

// Add task
$("#addTask").click(function () {
    let task = $("#taskInput").val().trim();

    if (task === "") return;

    let tasks = JSON.parse(localStorage.getItem("tasks")) || [];
    tasks.push(task);

    localStorage.setItem("tasks", JSON.stringify(tasks));

    $("#taskInput").val("");
    loadTasks();
});

// Delete task
function deleteTask(index) {
    let tasks = JSON.parse(localStorage.getItem("tasks"));
    tasks.splice(index, 1);

    localStorage.setItem("tasks", JSON.stringify(tasks));
    loadTasks();
}
