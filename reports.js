// Laskee tehtävien määrät ja näyttää raportin sivulla.
function showSummary() {
  let notStarted = 0;
  let inProgress = 0;
  let done = 0;

  for (let i = 0; i < tasks.length; i++) {
    // Hyväksyy esimerkiksi sekä "Not started" että "Not Started".
    const status = tasks[i].status.trim().toLowerCase();

    if (status === "not started") {
      notStarted++;
    } else if (status === "in progress") {
      inProgress++;
    } else if (status === "done") {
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
