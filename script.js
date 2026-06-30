const taskInput = document.getElementById("taskInput");
const addTaskBtn = document.getElementById("addTask");
const taskList = document.getElementById("taskList");
const emptyState = document.getElementById("emptyState");

const totalTasks = document.getElementById("totalTasks");
const activeTasks = document.getElementById("activeTasks");
const completedTasks = document.getElementById("completedTasks");

const filterButtons = document.querySelectorAll(".filter");

let tasks = JSON.parse(localStorage.getItem("tasks")) || [];
let currentFilter = "all";

function saveTasks() {
    localStorage.setItem("tasks", JSON.stringify(tasks));
}

function updateStats() {
    totalTasks.textContent = tasks.length;

    activeTasks.textContent =
        tasks.filter(task => !task.completed).length;

    completedTasks.textContent =
        tasks.filter(task => task.completed).length;
}

function renderTasks() {

    taskList.innerHTML = "";

    let filtered = tasks.filter(task => {

        if (currentFilter === "active")
            return !task.completed;

        if (currentFilter === "completed")
            return task.completed;

        return true;

    });

    if (filtered.length === 0) {

        emptyState.style.display = "block";

    } else {

        emptyState.style.display = "none";

    }

    filtered.forEach(task => {

        const li = document.createElement("li");

        li.className = "task";

        if (task.completed) {
            li.classList.add("completed");
        }

        li.dataset.id = task.id;

        li.innerHTML = `
            <span>${task.text}</span>

            <div class="actions">

                <button class="complete">
                    ✓
                </button>

                <button class="edit">
                    ✏
                </button>

                <button class="delete">
                    🗑
                </button>

            </div>
        `;

        taskList.appendChild(li);

    });

    updateStats();

    saveTasks();
}

function addTask() {

    const text = taskInput.value.trim();

    if (text === "") {

        alert("Please enter a task.");

        return;

    }

    tasks.push({

        id: Date.now(),

        text: text,

        completed: false

    });

    taskInput.value = "";

    renderTasks();

}

addTaskBtn.addEventListener("click", addTask);

taskInput.addEventListener("keypress", function(e){

    if(e.key==="Enter"){

        addTask();

    }

});

taskList.addEventListener("click", function(e){

    const li = e.target.closest(".task");

    if(!li) return;

    const id = Number(li.dataset.id);

    const task = tasks.find(t => t.id === id);

    if(e.target.classList.contains("complete")){

        task.completed = !task.completed;

    }

    if(e.target.classList.contains("delete")){

        tasks = tasks.filter(t => t.id !== id);

    }

    if(e.target.classList.contains("edit")){

        const newText = prompt("Edit Task", task.text);

        if(newText && newText.trim() !== ""){

            task.text = newText.trim();

        }

    }

    renderTasks();

});

filterButtons.forEach(button => {

    button.addEventListener("click", function(){

        filterButtons.forEach(btn =>
            btn.classList.remove("active")
        );

        this.classList.add("active");

        currentFilter = this.dataset.filter;

        renderTasks();

    });

});

renderTasks();