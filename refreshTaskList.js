//Funktio päivittää tehtävälistan (task list)
function refreshTaskList() {
  let list = document.getElementById("tasksList");
  let text = "";
for (let i = 0; i < tasks.length; i++) {
    let luotu = tasks[i].created.toLocaleDateString("fi-FI") + " " +
      tasks[i].created.toLocaleTimeString("fi-FI", { hour: "2-digit", minute: "2-digit" });

    let paivitetty = "-";
    if (tasks[i].updated !== null) {
      paivitetty = tasks[i].updated.toLocaleDateString("fi-FI") + " " +
        tasks[i].updated.toLocaleTimeString("fi-FI", { hour: "2-digit", minute: "2-digit" });
        text = text + tasks[i].name + " - " + tasks[i].status +
      " (luotu " + luotu + ", päivitetty " + paivitetty + ")<br>";
    }
    else {
      text = text + tasks[i].name + " - " + tasks[i].status +
      " (luotu " + luotu + ")<br>";
    }
  }

  list.innerHTML = text;
}
