// Laskee tehtävien määrät ja näyttää raportin sivulla.
function showSummary() {
  let notStarted = 0;
  let inProgress = 0;
  let done = 0;

  for (let i = 0; i < tasks.length; i++) {
    const status = tasks[i].status;

    if (status === "Not Started") {
      notStarted++;
    } else if (status === "In Progress") {
      inProgress++;
    } else if (status === "Done") {
      done++;
    }
  }

  let message = "Mukavasti menee";
  if (notStarted > tasks.length * 0.5) {
    message = "Sinulla on liikaa tekemättömiä tehtäviä";
  } else if (done > tasks.length * 0.8) {
    message = "Olet ollut ahkera";
  }

  document.getElementById("reportArea").innerText = "Not started: " + notStarted + "\n" +
    "In progress: " + inProgress + "\n" +
    "Done: " + done + "\n\n" + message;
}
