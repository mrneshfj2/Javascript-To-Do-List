let Dropdown_menu = document.getElementById("Task_DropDown");
let Add_Tsk = document.getElementById("add_Task");
let task_description = document.getElementById("Task_input");
let remainig_num = document.getElementById("remainig_task");

let tasks = [];

Add_Tsk.addEventListener("click", () => {
  if (task_description.value) {
    addTask(task_description.value);
  } else {
    console.log("Error");
  }
});

function render_elements() {
  Dropdown_menu.innerHTML = "";
  tasks.forEach((task, index) => {
    Dropdown_menu.insertAdjacentHTML(
      "beforeend",
      `<li class="Task">
        <input type="checkbox" ${task.done ? "checked" : ""} 
               onchange="toggleTask(${index})"/>
        <p>${task.text}</p>
        <button onclick="deleteTask(${index})">
          <i class="fa-solid fa-x"></i>
        </button>
      </li>`,
    );
  });
  remainig_num.innerText = tasks.filter((t) => !t.done).length;
}
function addTask(text) {
  tasks.push({ text, done: false });
  render_elements();
}

function deleteTask(index) {
  tasks.splice(index, 1);
  render_elements();
}

function toggleTask(index) {
  tasks[index].done = !tasks[index].done;
  render_elements();
}
