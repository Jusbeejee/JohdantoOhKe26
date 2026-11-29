//Funktio päivittää tehtävälistan (task list)
function updateTaskInformation() {
  let list = document.getElementById("tasksList");
  let text = "";
  for (let i = 0; i <tasks.length; i++) {
    text = text + tasks[i].name + " - " + tasks[i].status + "<br>";
  }
    list.innerHTML = text
    return;
}
