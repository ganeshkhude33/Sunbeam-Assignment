
const taskInput = document.getElementById("taskInput");
const addTask = document.getElementById("addTask");
const taskList = document.getElementById("taskList");

const totalTasks = document.getElementById("totalTasks");
const completedTasks = document.getElementById("completedTasks");

// Function to update task count
function updateCount() {

    let total = taskList.children.length;
    let completed = 0;

    const checkboxes = taskList.querySelectorAll(
        "input[type='checkbox']"
    );

    checkboxes.forEach(function(checkbox) {
        if (checkbox.checked) {
            completed++;
        }
    });

    totalTasks.innerText = total;
    completedTasks.innerText = completed;
}

// Function to add task
function addNewTask() {

    let taskValue = taskInput.value.trim();

    // Prevent empty task
    if (taskValue === "") {
        alert("Please enter a task!");
        return;
    }

    // Create list item
    const li = document.createElement("li");

    // Create left section
    const taskLeft = document.createElement("div");
    taskLeft.className = "task-left";

    // Create checkbox
    const checkbox = document.createElement("input");
    checkbox.type = "checkbox";

    // Create task text
    const span = document.createElement("span");
    span.className = "task-text";
    span.innerText = taskValue;

    // Checkbox event
    checkbox.addEventListener("change", function() {

        if (checkbox.checked) {
            span.classList.add("completed-task");
        }
        else {
            span.classList.remove("completed-task");
        }

        updateCount();
    });

    // Create delete button
    const deleteBtn = document.createElement("button");
    deleteBtn.innerText = "🗑";
    deleteBtn.className = "delete-btn";

    // Delete event
    deleteBtn.addEventListener("click", function() {
        li.remove();
        updateCount();
    });

    // Append elements
    taskLeft.appendChild(checkbox);
    taskLeft.appendChild(span);

    li.appendChild(taskLeft);
    li.appendChild(deleteBtn);

    taskList.appendChild(li);

    // Clear input
    taskInput.value = "";

    // Update task count
    updateCount();
}

// Add button event
addTask.addEventListener("click", addNewTask);

// Add task using Enter key
taskInput.addEventListener("keydown", function(event) {
    if (event.key === "Enter") {
        addNewTask();
    }
});
