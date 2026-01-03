// =========================
// FILE: web/assets/js/router.js
// =========================
(function () {
  const routes = [
    "index",
    "food",
    "market",
    "service",
    "taxi",
    "job",
    "express",
    "order",
    "profile",
    "login"
  ];

  const page = location.pathname.split("/").pop().replace(".html", "");
  if (!routes.includes(page) && page !== "") {
    location.href = "index.html";
  }
})();
