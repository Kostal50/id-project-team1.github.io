"use strict";

// Der Kompass ist auf manchen Seiten eventuell nicht vorhanden; dann gibt es nichts zu steuern.
const compass = document.querySelector(".compass");

if (compass instanceof HTMLElement) {
  // Ein Listener am Kompass fängt Klicks auf alle Richtungs-Schaltflächen ab.
  compass.addEventListener("click", (event) => {
    const target = event.target;
    if (!(target instanceof HTMLButtonElement)) {
      return;
    }

    // Jede Schaltfläche enthält ihre Zielrichtung als data-angle in Grad.
    const direction = Number(target.dataset.angle);
    if (!Number.isFinite(direction)) {
      return;
    }

    // Winkel auf 0–359 normalisieren, damit auch mehrere Drehungen korrekt bleiben.
    const currentAngle = Number(compass.dataset.angle ?? "0");
    const currentDirection = ((currentAngle % 360) + 360) % 360;
    // Die Nadel dreht im Uhrzeigersinn bis zum gewählten Ziel und macht mindestens eine Umdrehung.
    const turnToDirection = (direction - currentDirection + 360) % 360;
    const nextAngle = currentAngle + 360 + turnToDirection;

    // Der neue Winkel wird gespeichert und als CSS-Variable für die Animation verwendet.
    compass.dataset.angle = String(nextAngle);
    compass.style.setProperty("--needle-angle", `${nextAngle}deg`);
  });
}
//Quest-Checkliste, sowie die Erfolgsleiste 0-3
const questChecklist = document.querySelector(".quest-checklist");
const questProgress = document.querySelector("#quest-progress");
const questProgressCount = document.querySelector("#quest-progress-count");

if (
  questChecklist instanceof HTMLElement &&
  questProgress instanceof HTMLProgressElement &&
  questProgressCount instanceof HTMLElement
) {
  const checkboxes = Array.from(questChecklist.querySelectorAll('input[type="checkbox"]'));

  const updateQuestProgress = () => {
    const completed = checkboxes.filter(
      (checkbox) => checkbox instanceof HTMLInputElement && checkbox.checked
    ).length;
    questProgress.value = completed;
    questProgressCount.textContent = `${completed} von ${checkboxes.length} erledigt`;
  };

  questChecklist.addEventListener("change", (event) => {
    if (event.target instanceof HTMLInputElement && event.target.type === "checkbox") {
      updateQuestProgress();
    }
  });
}
