//Funktio päivittää valitun tehtävän statustiedon sekä päivitysajankohdan
function updateTaskInformation() {
  let name = document.getElementById("updateTaskName").value.trim();
  let newStatus = document.getElementById("newStatus").value;
  let found = false;

  for (let i = 0; i < tasks.length; i++) {
    if (tasks[i].name === name) {
      tasks[i].status = newStatus;
      tasks[i].updated = new Date();
      found = true;
    }
  }

  if (found === false) {
    alert("Task not found: " + name);
    return;
  }

  refreshTaskList();
}
