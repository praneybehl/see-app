import { greeting } from "./hello";

const el = document.getElementById("status");
if (el) {
  el.textContent = greeting();
}
