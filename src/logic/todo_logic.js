
let editTask = document.getElementById("editTask")


// TASK -> OBJECT
export class Task {
    constructor(name, descript, duedate, priority, project) {
        this.name = name
        this.descript = descript
        this.duedate = duedate
        this.priority = priority
        this.project = project
    }
}


export let projects = ["default"]