// funktio lisää tehtävä listaan
function insertTask() {
  let name = document.getElementById("taskName").value.trim();
  if (name === "") {
    return;
  }

  const now = new Date();
  now.setSeconds(0, 0);

  let task = {
    name: name,
    status: "Not Started",
    created: now,
    updated: null
  };

  tasks.push(task);
  refreshTaskList();
  document.getElementById("taskName").value = "" //tyhjentää kentän
}
