let searchInput = document.querySelector("#search-input");
let taskInput = document.querySelector("#task-input");
let taskDate = document.querySelector("#task-date");
let taskTime = document.querySelector("#task-time");
let addBtn = document.querySelector(".add-task-btn");
let emptyFieldMsg = document.querySelector("#message");
let taskList = document.querySelector(".task-list");
let noTaskMsg = document.querySelector("#empty-state");
let msgCloseBtn = document.querySelector("#message-close");

msgCloseBtn.addEventListener('click',()=>{
    emptyFieldMsg.classList.add("hidden");
});

addBtn.addEventListener('click',(e)=>{
    e.preventDefault();
    if(taskInput.value === "" || taskDate.value === "" || taskTime.value === ""){
        emptyFieldMsg.classList.remove("hidden");
        return;
    }
    let tasks = JSON.parse(localStorage.getItem("tasks")) || [];
    let newTask = {
        taskText : taskInput.value,
        date : taskDate.value,
        time : taskTime.value,
        id : Date.now()
    };
    tasks.push(newTask);
    localStorage.setItem("tasks",JSON.stringify(tasks));
    taskInput.value ="";
    taskDate.value ="";
    taskTime.value ="";
    searchInput.value = "";
    displayTasks();
});

let displayTasks = () => {
    taskList.innerHTML = "";
    let tasks = JSON.parse(localStorage.getItem("tasks")) || [];

    let date = new Date();
    let dd = String(date.getDate()).padStart(2,'0');
    let mm = String(date.getMonth()+1).padStart(2,'0');
    let yyyy = String(date.getFullYear());
    let today = `${yyyy}-${mm}-${dd}`;

    let query = searchInput.value.trim().toLowerCase();
    tasks = tasks.filter(t => t.taskText.toLowerCase().includes(query));

    if(tasks.length === 0){
        noTaskMsg.classList.remove("hidden");
        return;
    }
    else noTaskMsg.classList.add("hidden");

    let dueTasks = tasks.filter(task => task.date < today);
    if(dueTasks.length > 0) {
        let dueTasksHeader = document.createElement('h2');
        dueTasksHeader.textContent = "Due Tasks";
        taskList.appendChild(dueTasksHeader);
    }
    dueTasks.forEach(task => {
        let taskElt = createTaskElement(task);
        taskList.appendChild(taskElt);
    });
    
    let todayTasks = tasks.filter(task => task.date === today);
    if(todayTasks.length > 0) {
        let todayTasksHeader = document.createElement('h2');
        todayTasksHeader.textContent = "Today's Tasks";
        taskList.appendChild(todayTasksHeader);
    }
    todayTasks.forEach(task => {
        let taskElt = createTaskElement(task);
        taskList.appendChild(taskElt);
    })

    let upcomingTasks = tasks.filter(task => task.date > today);
    if(upcomingTasks.length > 0) {
        let upcomingTasksHeader = document.createElement('h2');
        upcomingTasksHeader.textContent = "Upcoming Tasks";
        taskList.appendChild(upcomingTasksHeader);
    }
    upcomingTasks.forEach(task => {
        let taskElt = createTaskElement(task);
        taskList.appendChild(taskElt);
    });
}

function formatTime(timeString) {
    let [hours, minutes] = timeString.split(":");
    hours = Number(hours);

    let period = hours >= 12 ? "pm" : "am";
    let hour12 = hours % 12 || 12;

    return `${String(hour12).padStart(2, "0")}:${minutes} ${period}`;
}

let createTaskElement = (task) => {
    let taskDay = document.createElement('div');
    taskDay.classList.add('task-day');
    let dateElt = document.createElement('h3');
    dateElt.textContent = task.date.split('-').reverse().join('/');
    taskDay.appendChild(dateElt);
    let list = document.createElement('ul');
    list.classList.add("task-items");
    let listItem = document.createElement('li');
    listItem.classList.add("task-item");
    listItem.dataset.id = task.id;
    let text = document.createElement('span');
    text.textContent = `${task.taskText} at `;
    let time = document.createElement('strong');
    time.textContent = ` ${formatTime(task.time)}`;
    text.append(time);
    text.classList.add("task-text");    
    time.classList.add("task-time");      
    listItem.appendChild(text);
    let actions = document.createElement('div');
    actions.classList.add("task-actions");
    let editBtn = document.createElement('button');
    editBtn.textContent = "Edit";
    editBtn.classList.add("edit-btn");
    let deleteBtn = document.createElement('button');
    deleteBtn.textContent = "Delete";
    deleteBtn.classList.add("delete-btn");
    actions.appendChild(editBtn);
    actions.appendChild(deleteBtn);
    listItem.appendChild(actions);
    list.appendChild(listItem);
    taskDay.appendChild(list);

    editBtn.addEventListener('click',()=>{
        let tasks = JSON.parse(localStorage.getItem('tasks')) || [];
        let editTask = tasks.find(t => t.id === task.id);
        let newText = prompt("Edit task", editTask.taskText);
        if(newText !== null && newText.trim()!== "") editTask.taskText = newText.trim();
        else return;
        localStorage.setItem("tasks",JSON.stringify(tasks));
        displayTasks();
    });
    deleteBtn.addEventListener('click',()=>{
        let tasks = JSON.parse(localStorage.getItem("tasks")) || [];
        tasks = tasks.filter(t => t.id !== task.id);
        localStorage.setItem("tasks",JSON.stringify(tasks));
        displayTasks();
    });
 
    return taskDay;
}

searchInput.addEventListener('input',()=>{
    displayTasks();
});

displayTasks();