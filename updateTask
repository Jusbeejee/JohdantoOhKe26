//Funktio päivittää valitun tehtävän statustiedon sekä päivitysajankohdan

function updateTask() {
    if (
    newStatus !== "Not started" &&
    newStatus !== "In progress" &&
    newStatus !== "Done"
  ) {
    return;
  }

  const now = new Date();
  now.setSeconds(0, 0);

  task.status = newStatus;
  task.modified = now;
}
