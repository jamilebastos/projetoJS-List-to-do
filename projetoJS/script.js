const taskInput = document.getElementById("task-input");
const addBtn = document.getElementById("add-bnt");
const filterTask = document.getElementById("filter-task");
const taskList = document.getElementById("task-list");

function loardTasks() {
    const tasks = JSON.parse(localStorage.getItem("tasks")) || [];
    return tasks;
}

function saveTasks(tasks) {
localStorage.setItem("tasks",
JSON.stringify(tasks));
}


function renderTasks(filter ="todos") {
    taskList.innerHTML ="";


    const task = loardTasks();

     task.forEach ((task,index) => {
       if( 
        filter === "completo" && ! task.completed ||
        filter === "pendente" && task.completed ) {
        return;
    }
    const li = document.createElement("li");
     li.classList.add("task-item");
     if (task.completed) {
     li.classList.add("completed");
}

    const span = document.createElement("span");
     span.textContent = task.text;

    const completBtn = document.createElement("button");
     completBtn.textContent = task.completed ? "Desmarcar" : "concluir";
     completBtn.onclick = () => toggleTask(index);


   const deleteBtn = document.createElement ("button");
     deleteBtn.textContent = "Remover"
     deleteBtn.onclick = () => deleteTask(index);
     li.appendChild(span);
     li.appendChild(completBtn);
     li.appendChild(deleteBtn);

    taskList.appendChild(li)
});
}

function addTask() {
    const text = taskInput.value.trim();

    if(text === "") { 
            alert("Digite uma tarefa antes de adicionar");
        return;
    }
    const tasks = loardTasks();
    tasks.push ({ text: text, completed: false})
    saveTasks(tasks);

    taskInput.value = "";
    renderTasks(filterTask.value);
}

function toggleTask(index) {
    const tasks = loardTasks();
    tasks[index].completed = ! tasks[index].completed;
    saveTasks(tasks); 
    renderTasks(filterTask.value);
}

function deleteTask(index) {
    const tasks = loardTasks();
    tasks.splice(index,1);
    saveTasks(tasks);
    renderTasks(filterTask.value);
}

addBtn.addEventListener("click", addTask);
filterTask.addEventListener("change", () => renderTasks(filterTask.value));

renderTasks();