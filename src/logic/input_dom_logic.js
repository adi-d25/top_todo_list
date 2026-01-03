// DOM Logic

import { Task, projects } from "./todo_logic.js";
import { renderTasks } from "./output_dom_logic.js";

// =============== PROJECT DIALOG ===============

const showDialogProject = document.querySelector("#show-dialog-project");
const projectDialog = document.getElementById("project-dialog");

// Open project dialog
showDialogProject.addEventListener("click", () => {
    projectDialog.showModal();
});

// Close project dialog
document.querySelector("#close-dialog-btn").addEventListener("click", () => {
    projectDialog.close();
});

const addProjectBtn = document.getElementById("add-project");

// Add new project
addProjectBtn.addEventListener("click", () => {
    const projectNameInput = document.getElementById("project-name");

    if (projectNameInput.value.trim() !== "") {
        const newProjectName = projectNameInput.value.trim();

        // Add project name to projects array
        projects.push(newProjectName);

        // Initialize empty task array for this project
        tasks[newProjectName] = [];

        // Update UI
        displayProjects();
        displayProjectsOptions();

        console.log("projects:", projects);

        // Clear input and close dialog
        projectNameInput.value = "";
        projectDialog.close();
    }
});

// Display projects in navigation sidebar
function displayProjects() {
    if (projects.length === 0) return;

    const latestProject = projects[projects.length - 1];

    const li = document.createElement("li");
    li.classList.add("nav-section-item");
    li.id = latestProject;
    li.textContent = latestProject;

    document.querySelector(".projects-list").appendChild(li);
}

// Add latest project as option in task dialog
function displayProjectsOptions() {
    if (projects.length === 0) return;

    const latestProject = projects[projects.length - 1];
    const select = document.getElementById("project-list");

    const option = document.createElement("option");
    option.value = latestProject;
    option.textContent = latestProject;

    select.appendChild(option);
}

// =============== TASK DIALOG ===============

// Module to get current values from task dialog inputs
export const getTaskItems = (function () {
    const taskName = document.getElementById("task-name");
    const taskDescript = document.getElementById("task-description");
    const taskDueDate = document.getElementById("due-date");
    const taskPriority = document.getElementById("task-priority");
    const projectName = document.getElementById("project-list");

    return {
        name: () => taskName.value.trim(),
        descript: () => taskDescript.value.trim(),
        duedate: () => taskDueDate.value,
        priority: () => taskPriority.value,
        project: () => projectName.value,
    };
})();

// Clear all inputs in task dialog
function clearTasks() {
    document.getElementById("task-name").value = "";
    document.getElementById("task-description").value = "";
    document.getElementById("due-date").value = "";
    document.getElementById("task-priority").value = "low";
    document.getElementById("project-list").value = "default";
}

// Global tasks storage: { projectName: [taskObj, ...] }
let tasks = { "default": [] };

// For editing existing tasks
export let taskToEdit = null;
export function setTaskToEdit(val) {
    taskToEdit = val;
}

// Task dialog elements
const taskDialog = document.getElementById("task-dialog");
const addTaskBtn = document.getElementById("add-task");

// Add or update task
export function addItems() {
    const projectValue = document.getElementById("project-list").value;
    const taskNameValue = document.getElementById("task-name").value.trim();

    if (taskToEdit) {
        // Edit existing task
        taskToEdit.name = taskNameValue;
        taskToEdit.descript = getTaskItems.descript();
        taskToEdit.duedate = getTaskItems.duedate();
        taskToEdit.priority = getTaskItems.priority();
        taskToEdit.project = projectValue;

        taskToEdit = null;
    } else if (taskNameValue !== "") {
        // Create new task
        const newTask = new Task(
            taskNameValue,
            getTaskItems.descript(),
            getTaskItems.duedate(),
            getTaskItems.priority(),
            getTaskItems.project()
        );

        // Ensure project array exists
        if (!tasks[newTask.project]) {
            tasks[newTask.project] = [];
        }

        tasks[newTask.project].push(newTask);
        console.log("tasks:", tasks);
    }

    clearTasks();
    taskDialog.close();

    // Re-render tasks for the currently selected project/view
    renderTasks(projectValue);
}

addTaskBtn.addEventListener("click", addItems);

// Export tasks object for use in other modules
export { tasks };