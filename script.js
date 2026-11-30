const YEAR = 2026;
const RECIPIENT = "Lasse";

const TEST_MODE = false;

const TITLES = [
  "Du dieses wunderschöne Lächeln hast, das mich immer wieder ansteckt.",
  "Du es schaffst, mir ein Kribbeln in den Bauch zu zaubern.",
  "Du eine ganz besondere Ausstrahlung hast.",
  "sich die Zeit mit Dir einfach immer schön anfühlt.",
  "ich mich jedes Mal freue, wenn ich weiß, dass ich Dich wiedersehe.",
  "Du mich mit Deinem Blick manchmal ganz schön aus dem Konzept bringst.",
  "wir schon jetzt so schöne gemeinsame Erinnerungen haben.",
  "sich selbst die kleinen Momente mit Dir besonders anfühlen.",
  "Du mich mit Deinem Humor immer wieder zum Lachen bringst.",
  "schon eine kleine Nachricht von Dir meinen Tag schöner machen kann.",
  "Du mich neugierig machst und ich immer mehr über Dich erfahren möchte.",
  "Du aus ganz gewöhnlichen Augenblicken etwas Besonderes machst.",
  "Deine Nähe einfach unglaublich schön ist.",
  "ich auch Deine kleinen Eigenheiten immer mehr zu schätzen weiß.",
  "ich mich in Deiner Gegenwart einfach wohlfühle.",
  "Du es schaffst, dass ich auch zwischendurch ganz oft an Dich denken muss.",
  "ich mich stundenlang mit Dir unterhalten oder auch stundenlang schweigen könnte.",
  "es immer wieder etwas Neues an Dir zu entdecken gibt.",
  "Du mir so oft ein Lächeln ins Gesicht zauberst.",
  "ich jedes Mal die Zeit vergesse, wenn wir zusammen sind.",
  "Deine Berührungen sich einfach richtig schön anfühlen.",
  "ich mich schon jetzt auf all die Momente freue, die noch vor uns liegen.",
  "Du meinen Alltag auf eine ganz besondere Weise bereicherst.",
  "ich unglaublich froh bin, dass sich unsere Wege gekreuzt haben."
];
function localToday() {
  const now = new Date();
  return { year: now.getFullYear(), month: now.getMonth() + 1, day: now.getDate() };
}
/*function isUnlocked(day) {
  const today = localToday();
  return today.year > YEAR || (today.year === YEAR && today.month === 12 && today.day >= day);
}*/
  
  function isUnlocked(day) {
  if (TEST_MODE) return true;
  const today = localToday();
  return today.year > YEAR || (today.year === YEAR && today.month === 12 && today.day >= day);

}
function getUnlockedCount() {
  if (TEST_MODE) return 24;

  const today = localToday();
  if (today.year > YEAR) return 24;
  if (today.year < YEAR || today.month < 12) return 0;
  if (today.month > 12) return 24;
  return Math.min(24, Math.max(0, today.day));
}
function setRecipient() {
  document.querySelectorAll("[data-recipient]").forEach(el => el.textContent = RECIPIENT);
}
function renderCalendar() {
  const calendar = document.getElementById("calendar");
  if (!calendar) return;
  setRecipient();
  const count = getUnlockedCount();
  const today = localToday();
  const label = document.getElementById("today-label");
  if (label) {
    label.textContent = today.year === YEAR && today.month === 12
      ? `Heute ist der ${today.day}. Dezember`
      : "Die Türchen öffnen sich am jeweiligen Dezembertag";
  }
  for (let day = 1; day <= 24; day++) {
    const unlocked = isUnlocked(day);
    const tile = document.createElement(unlocked ? "a" : "div");
    tile.className = `day-tile${unlocked ? " opened" : " locked"}`;
    if (unlocked) {
      tile.href = `tuerchen.html?tag=${day}`;
      tile.setAttribute("aria-label", `Türchen ${day} öffnen`);
} else {
  tile.setAttribute("aria-label", `Türchen ${day} ist noch verschlossen`);
  tile.setAttribute("aria-disabled", "true");
  tile.title = "Ein bisschen Geduld noch! Dieses Türchen öffnet sich erst am " + day + ". Dezember. ♡";

  tile.addEventListener("click", () => {
    alert("Na, bist Du neugierig? Ein kleines bisschen Geduld noch – dieses Türchen öffnet sich erst am " + day + ". Dezember. ♡");
  });
}
    const number = document.createElement("span");
    number.className = "number";
    number.textContent = String(day).padStart(2, "0");
    const status = document.createElement("span");
    status.className = "tile-label";
    status.textContent = unlocked ? "Für Dich" : "Noch zu";
    tile.append(number, status);
    calendar.appendChild(tile);
  }
  const note = document.getElementById("calendar-note");
  if (note) {
    note.textContent = count === 0
      ? "Pssst … am 1. Dezember geht es los. Bis dahin: nicht spicken. ♡"
      : count === 24
        ? "Alle 24 kleinen Nachrichten sind jetzt für Dich da. ♡"
        : `${count} von 24 Türchen sind schon geöffnet. Die nächsten warten auf ihren Tag. ♡`;
  }
}
function renderDoor() {
  const numberEl = document.getElementById("door-number");
  if (!numberEl) return;

  setRecipient();

  const params = new URLSearchParams(window.location.search);
  const day = Number(params.get("tag"));
  const validDay = Number.isInteger(day) && day >= 1 && day <= 24;
  const card = document.getElementById("door-content");
  const heading = document.getElementById("door-title");
  const message = document.getElementById("door-message");

  if (!validDay || !isUnlocked(day)) {
    card.classList.add("notice-card");
    numberEl.textContent = "♡";

    heading.textContent = validDay
      ? "Na, so neugierig?"
      : "Dieses Türchen gibt es nicht";

    message.hidden = false;
    message.textContent = validDay
      ? "Sei nicht zu neugierig. Alles zu seiner Zeit – dieses Türchen ist erst am "
        + day + ". Dezember 2026 für Dich bestimmt. ♡"
      : "Hier ist leider kein gültiges Türchen. Geh zurück zur Übersicht und such Dir ein geöffnetes aus.";

    const signature = card.querySelector(".signature");
    if (signature) signature.hidden = true;

    return;
  }

  numberEl.textContent = String(day).padStart(2, "0");
  heading.textContent = TITLES[day - 1];

  if (day === 24) {
    message.hidden = false;
    message.textContent =
      "Auch wenn wir uns noch gar nicht so lange kennen, bist Du mir schon jetzt auf eine ganz besondere Weise ans Herz gewachsen. Ich mag die Zeit mit Dir, freue mich auf jedes Wiedersehen und darauf, noch viele weitere Seiten an Dir kennenzulernen. Ich weiß nicht, was die Zukunft für uns bereithält, aber ich freue mich sehr darauf, es gemeinsam herauszufinden. Schön, dass es Dich gibt.";
  } else {
    message.hidden = true;
  }
}
document.addEventListener("DOMContentLoaded", () => {
  renderCalendar();
  renderDoor();
});
