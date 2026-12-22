import { countFaults, RULE_NAMES, simulate } from "./paging.js";

const $ = (selector) => document.querySelector(selector);
const calm = matchMedia("(prefers-reduced-motion: reduce)");

// Menu on small screens
const menu = $(".menu");
const nav = $("#nav");
menu.hidden = false;
const setMenu = (open) => {
  nav.classList.toggle("open", open);
  menu.setAttribute("aria-expanded", open);
};
menu.addEventListener("click", () => setMenu(menu.getAttribute("aria-expanded") !== "true"));
nav.addEventListener("click", (event) => event.target.closest("a") && setMenu(false));
document.addEventListener("keydown", (event) => {
  if (event.key === "Escape" && nav.classList.contains("open")) {
    setMenu(false);
    menu.focus();
  }
});

// Theme: follow the system until the visitor chooses
const systemDark = matchMedia("(prefers-color-scheme: dark)");
const themeButton = $(".theme");
const stats = $(".stats");
const lightStats = stats.src;
const isDark = () => (document.documentElement.dataset.theme ?? (systemDark.matches ? "dark" : "light")) === "dark";
function showTheme() {
  themeButton.textContent = isDark() ? "Light theme" : "Dark theme";
  stats.src = isDark() ? stats.dataset.dark : lightStats;
}
themeButton.hidden = false;
themeButton.addEventListener("click", () => {
  const next = isDark() ? "light" : "dark";
  document.documentElement.dataset.theme = next;
  try {
    localStorage.setItem("theme", next);
  } catch {
    // Not saved, but it still applies to this visit.
  }
  showTheme();
});
systemDark.addEventListener("change", showTheme);
showTheme();

// Page replacement demo
const NOTES = {
  FIFO: "First in, first out: remove the page that has been here longest, even if it is still in use.",
  LRU: "Least recently used: remove the page that has gone unused longest. Real systems use versions of this.",
  Optimal: "Remove the page needed furthest in the future. Nothing can do better, but you would have to know the future.",
};
const grid = $(".grid");
const result = $(".result");
let rule = "FIFO";
let timer;

const ruleButtons = RULE_NAMES.map((name) => {
  const button = document.createElement("button");
  button.type = "button";
  button.textContent = name;
  button.addEventListener("click", () => {
    rule = name;
    play();
  });
  $(".rules").append(button);
  return button;
});

function drawTable(steps) {
  const table = document.createElement("table");
  table.createCaption().textContent = "Requests, left to right. Solid squares are pages that had to be loaded.";
  const head = table.createTHead().insertRow();
  for (const step of steps) {
    const th = document.createElement("th");
    th.scope = "col";
    th.textContent = step.page;
    head.append(th);
  }
  const body = table.createTBody();
  steps[0].frames.forEach((_, frame) => {
    const row = body.insertRow();
    for (const step of steps) {
      const cell = row.insertCell();
      const page = step.frames[frame];
      if (page === null) continue;
      cell.dataset.page = page;
      cell.textContent = page;
      if (step.fault && step.slot === frame) cell.classList.add("new");
    }
  });
  return table;
}

function play() {
  clearInterval(timer);
  const steps = simulate(rule);
  const table = drawTable(steps);
  grid.replaceChildren(table);
  $(".rule-note").textContent = NOTES[rule];
  ruleButtons.forEach((button) => button.setAttribute("aria-pressed", button.textContent === rule));

  const finish = () => {
    clearInterval(timer);
    result.textContent = `${countFaults(steps)} of ${steps.length} requests had to load a page.`;
  };
  if (calm.matches) return finish();

  const rows = [...table.rows];
  rows.forEach((row) => [...row.cells].forEach((cell) => cell.classList.add("later")));
  result.textContent = "";
  let column = 0;
  timer = setInterval(() => {
    rows.forEach((row) => row.cells[column].classList.remove("later"));
    column += 1;
    if (column === steps.length) finish();
  }, 190);
}
$(".replay").addEventListener("click", play);
play();
