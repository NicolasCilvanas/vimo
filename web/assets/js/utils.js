// =========================
// FILE: web/assets/js/utils.js
// =========================
function qs(id) {
  return document.getElementById(id);
}

function qsa(selector) {
  return document.querySelectorAll(selector);
}

function formatTime(ts) {
  const d = new Date(ts);
  return d.getFullYear() + "-" +
    (d.getMonth() + 1) + "-" +
    d.getDate();
}
