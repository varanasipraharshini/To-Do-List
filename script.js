const input = document.getElementById("taskInput");
const addBtn = document.getElementById("addBtn");
const taskList = document.getElementById("taskList");

let tasks = JSON.parse(localStorage.getItem("tasks")) || [];

displayTasks();

addBtn.onclick = addTask;

input.addEventListener("keypress",function(e){

if(e.key==="Enter"){
addTask();
}

});

function addTask(){

if(input.value.trim()==""){
alert("Enter a task!");
return;
}

tasks.push({
text:input.value,
completed:false,
priority:false
});

saveData();

input.value="";
}

function displayTasks(){

taskList.innerHTML="";

tasks.forEach((task,index)=>{

const li=document.createElement("li");

li.innerHTML=`

<span class="task ${task.completed?'completed':''} ${task.priority?'priority':''}">
${task.priority?'⭐ ':''}${task.text}
</span>

<div class="buttons">

<button onclick="togglePriority(${index})">⭐</button>

<button onclick="completeTask(${index})">✔️</button>

<button onclick="deleteTask(${index})">🗑️</button>

</div>

`;

taskList.appendChild(li);

});

}

function completeTask(index){

tasks[index].completed=!tasks[index].completed;

saveData();

}

function togglePriority(index){

tasks[index].priority=!tasks[index].priority;

saveData();

}

function deleteTask(index){

tasks.splice(index,1);

saveData();

}

function saveData(){

localStorage.setItem("tasks",JSON.stringify(tasks));

displayTasks();

}