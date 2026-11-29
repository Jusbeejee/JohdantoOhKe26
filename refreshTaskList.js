//Funktio päivittää tehtävälistan (task list)
function refreshTaskList() {
  let list = document.getElementById("tasksList");
  let text = "";
for (let i = 0; i < tasks.length; i++) {
  let paiva = tasks[i].created.getDate();
  let kuukausi = tasks[i].created.getMonth() + 1;
  let vuosi = tasks[i].created.getFullYear();
  let luotu = paiva + "." + kuukausi + "." + vuosi;

  text = text + tasks[i].name + " - " + tasks[i].status + " (luotu " + luotu + ")<br>";
}
    list.innerHTML = text
    return;
}
