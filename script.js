document.getElementById("add-task-button").addEventListener("click", addTask);

// Keeps track of number of completed tasks and tasks
let taskNum = 0;
let checkedCheckBox = 0;

function addTask(){
    // gets the task from input and stores it
    let taskList = document.getElementById("add-task").value;

    // if there is no task then nothing happens when clicking the add button
    if (taskList == ""){
        return;
    }

    // creates a new div that holds the task
    let taskDiv = document.createElement("div");
    taskDiv.className = "task";

    // creates a checkbox for each task
    let checkbox = document.createElement("input");
    checkbox.type = "checkbox";
    checkbox.className = "check";

    // if the checkbox is clicked/changed then it will run the update function
    checkbox.addEventListener("change", update)

    // creates a span to hold task text
    let taskText = document.createElement("span");
    taskText.textContent = taskList;

    // adds the checkbox and task to the div
    taskDiv.appendChild(checkbox);
    taskDiv.appendChild(taskText);

    // adds the new div to a current div where the tasks are stored
    document.getElementById("task-container").appendChild(taskDiv);
    taskNum += 1;

    // refreshes the task input
    document.getElementById("add-task").value = "";
}

// updates the total number of completed tasks
function update(){
    if (this.checked){
        checkedCheckBox += 1;
    } else {
        checkedCheckBox -= 1;
    }
    updateProgess();
}

// updates the total progress based on the total tasks completed
function updateProgess(){
    let progressPercent = (checkedCheckBox / taskNum) * 100;
    document.getElementById("progress-bar").style.width = progressPercent + "%";
}