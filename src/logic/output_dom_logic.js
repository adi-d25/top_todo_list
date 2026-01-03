// Output DOM Logic – Rendering and Managing Tasks in the UI

import { tasks } from "./input_dom_logic.js";
import { setTaskToEdit } from "./input_dom_logic.js";

const displayTasksContainer = document.querySelector(".display-tasks");
const taskDialog = document.getElementById("task-dialog");

// Determine background color based on task priority
function getPriorityColor(priority) {
    if (priority === "high") return "red";
    if (priority === "medium") return "orange";
    return "whitesmoke";
}

// Handle checkbox toggle for task completion
function handleTaskCompletion(checkbox, taskNameElement) {
    checkbox.addEventListener("change", () => {
        if (checkbox.checked) {
            taskNameElement.style.textDecoration = "line-through";
            taskNameElement.style.color = "gray";
        } else {
            taskNameElement.style.textDecoration = "none";
            taskNameElement.style.color = ""; // Reset to default
        }
    });
}

// Create the full UI element for a single task
function createTaskUI(task) {
    // Task name
    const name = document.createElement("p");
    name.classList.add("task-name-display");
    name.textContent = task.name;

    // Completion checkbox
    const checkbox = document.createElement("input");
    checkbox.type = "checkbox";
    checkbox.id = "complete-task"; // Note: multiple tasks will share this ID (not ideal, but works if no label uses for="")

    handleTaskCompletion(checkbox, name);

    // First line (name + checkbox)
    const firstLine = document.createElement("div");
    firstLine.classList.add("first-line");
    firstLine.append(name, checkbox);

    // Due date
    const date = document.createElement("p");
    date.classList.add("second-line-item");
    date.textContent = task.duedate || "No due date";

    const actionsLeft = document.createElement("div");
    actionsLeft.classList.add("task-actions1");
    actionsLeft.append(date);

    // Project name
    const projectDisplay = document.createElement("p");
    projectDisplay.classList.add("second-line-item");
    projectDisplay.textContent = task.project;

    // Edit button
    const editBtn = document.createElement("button");
    editBtn.textContent = "E";
    editBtn.addEventListener("click", () => {
        setTaskToEdit(task);

        // Pre-fill the task dialog with current values
        document.getElementById("task-name").value = task.name;
        document.getElementById("task-description").value = task.descript;
        document.getElementById("due-date").value = task.duedate;
        document.getElementById("task-priority").value = task.priority;
        document.getElementById("project-list").value = task.project;

        taskDialog.showModal();
    });

    // Delete button
    const deleteBtn = document.createElement("button");
    deleteBtn.textContent = "D";
    deleteBtn.addEventListener("click", () => {
        const projectTasks = tasks[task.project];
        const index = projectTasks.indexOf(task);

        if (index > -1) {
            projectTasks.splice(index, 1);
        }

        // Remove the UI element
        singleTask.remove();
    });

    const actionsRight = document.createElement("div");
    actionsRight.classList.add("task-actions2");
    actionsRight.append(projectDisplay, editBtn, deleteBtn);

    // Second line (date + actions)
    const secondLine = document.createElement("div");
    secondLine.classList.add("second-line");
    secondLine.append(actionsLeft, actionsRight);

    // Full task card
    const singleTask = document.createElement("div");
    singleTask.classList.add("single-task-display");
    singleTask.style.backgroundColor = getPriorityColor(task.priority);

    singleTask.append(firstLine, secondLine);

    return singleTask;
}

// Main function to render all tasks for a given project (or default)
export function renderTasks(projectName = "default") {
    displayTasksContainer.innerHTML = ""; // Clear previous tasks

    const taskList = tasks[projectName];

    if (taskList) {
        taskList.forEach(task => {
            const taskUI = createTaskUI(task);
            displayTasksContainer.appendChild(taskUI);
        });
    }
}

// Handle clicks on project items in the sidebar
const projectListContainer = document.querySelector(".projects-list");

projectListContainer.addEventListener("click", (e) => {
    const projectItem = e.target.closest(".nav-section-item");
    if (!projectItem) return;

    const projectId = projectItem.id;
    renderTasks(projectId);
});

// Handle clicks on sorting options (All, Today, This Week, Priority)
const sortingSection = document.querySelector(".nav-section-sorting");

sortingSection.addEventListener("click", (e) => {
    const sortItem = e.target.closest(".nav-section-item");
    if (!sortItem) return;

    const selected = sortItem.textContent.trim();

    displayTasksContainer.innerHTML = ""; // Clear current view

    if (selected === "All") {
        // Show every task from every project
        Object.values(tasks).forEach(projectTasks => {
            projectTasks.forEach(task => {
                const taskUI = createTaskUI(task);
                displayTasksContainer.appendChild(taskUI);
            });
        });
    }
    // Future: Add logic for "Today", "This Week", "Priority" when implemented
});