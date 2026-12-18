
let tasks = [];

function addTask() {
    const input = document.getElementById("taskInput");
    const value = input.value.trim();

    if (value === "") {
        alert("Please enter a task!");
        return;
    }

    tasks.push({
        text: value,
        completed: false
    });

    input.value = "";
    displayTasks();
}

function displayTasks() {
    const list = document.getElementById("taskList");
    list.innerHTML = "";

    tasks.forEach((task, index) => {
        const li = document.createElement("li");

        const span = document.createElement("span");
        span.textContent = task.text;

        if (task.completed) {
            span.classList.add("done");
        }

        span.addEventListener("click", () => {
            task.completed = !task.completed;
            displayTasks();
        });

        const deleteBtn = document.createElement("button");
        deleteBtn.textContent = "Delete";

        deleteBtn.addEventListener("click", () => {
            tasks.splice(index, 1);
            displayTasks();
        });

        li.appendChild(span);
        li.appendChild(deleteBtn);
        list.appendChild(li);
    });

    document.getElementById("total").textContent =
        "Total: " + tasks.length;

    document.getElementById("completed").textContent =
        "Completed: " +
        tasks.filter(task => task.completed).length;
}

document.getElementById("taskInput")
    .addEventListener("keydown", event => {
        if (event.key === "Enter") {
            addTask();
        }
    });
