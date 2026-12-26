// Adapted from Bipin’s Daily Tasks repository. State is local to the case study.
function mountTasks(host){
const root=host.attachShadow({mode:"open"});
root.innerHTML=`<style>:host{color:#17223c;border-radius:10px;white-space:normal;line-height:1.3;text-shadow:none}.task span{min-width:0;overflow-wrap:anywhere}input{min-width:0}.task{gap:9px}* {
  margin: 0;
  padding: 0;
  box-sizing: border-box;
  font-family: "Inter", system-ui, sans-serif;
}

:host {
  background: #f7f7f5;
  display: flex;
  justify-content: center;
  padding: 10px;
}

.app {
  background: #ffffff;
  width:min(100%,420px);
  padding: 15px;
  border-radius: 12px;
  box-shadow: 0 10px 30px rgba(0,0,0,0.05);
}

h1 {
  font-size: 22px;
  margin-bottom: 20px;
}

.todo-input input {
  width: 100%;
  padding: 12px;
  border-radius: 8px;
  border: 1px solid #e0e0e0;
  font-size: 14px;
}

.todo-input input:focus {
  outline: none;
  border-color: #a3a3a3;
}

.task-list {
  list-style: none;
  margin-top: 20px;
}

.task {
  display: flex;
  align-items: center;
  padding: 10px;
  border-radius: 8px;
  transition: background 0.2s;
}

.task:hover {
  background: #f1f1ef;
}

.task.completed span {
  text-decoration: line-through;
  color: #9b9b9b;
}

.task span {
  flex: 1;
  cursor: pointer;
}

.delete-btn {
  background: none;
  border: none;
  font-size: 16px;
  cursor: pointer;
  opacity: 0.5;
}

.delete-btn:hover {
  opacity: 1;
}</style><div class="app">
    <h1>📝 Daily Tasks</h1>

    <div class="todo-input">
      <input type="text" id="taskInput" aria-label="New task" maxlength="70" enterkeyhint="done" placeholder="Type a task & press Enter..." />
    </div>

    <ul id="taskList" class="task-list"></ul>
  </div>`;
const taskInput = root.getElementById("taskInput");
const taskList = root.getElementById("taskList");

let tasks = [{text: "Pack my football boots",completed:false},{text:"Edit a short video",completed:true}];

// Render tasks
function renderTasks() {
  taskList.innerHTML = "";

  tasks.forEach((task, index) => {
    const li = document.createElement("li");
    li.className = `task ${task.completed ? "completed" : ""}`;

    const span = document.createElement("span");
    span.textContent = task.text;
    span.contentEditable = "plaintext-only";
    const check=document.createElement("input");check.type="checkbox";check.checked=task.completed;check.setAttribute("aria-label",task.text);check.onchange=()=>toggleTask(index);

    span.onkeydown=e=>{if(e.key==="Enter"&&!e.isComposing){e.preventDefault();span.blur()}};
    span.addEventListener("blur", () => editTask(index, span.textContent));

    const deleteBtn = document.createElement("button");
    deleteBtn.setAttribute("aria-label", "Delete task");deleteBtn.innerHTML = "✕";
    deleteBtn.className = "delete-btn";
    deleteBtn.onclick = () => deleteTask(index);

    li.append(check,span,deleteBtn);
    taskList.appendChild(li);
  });


}

// Add task
taskInput.addEventListener("keydown", (e) => {
  if (!e.isComposing && e.key === "Enter" && taskInput.value.trim()) {
    tasks.unshift({ text: taskInput.value.trim(), completed: false });
    taskInput.value = "";
    renderTasks();
  }
});

// Toggle completion
function toggleTask(index) {
  tasks[index].completed = !tasks[index].completed;
  renderTasks();
}

// Edit task
function editTask(index, newText) {
  if(newText.trim())tasks[index].text = newText.trim();
  else taskList.children[index].querySelector("span").textContent=tasks[index].text;
}

// Delete task
function deleteTask(index) {
  tasks.splice(index, 1);
  renderTasks();
}

renderTasks();

}
