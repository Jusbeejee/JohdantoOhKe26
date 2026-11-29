// funktio lisää tehtävä listaan
function addTask(title) {
  title = title.trim();

  if (title === "") {
    return;
  }

  const now = new Date();
  now.setSeconds(0, 0);

  const task = {
    title: title,
    status: "Not started",
    created: now,
    modified: null
  };

  tasks.push(task);
}
