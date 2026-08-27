// Highlight active nav link based on current page
(function () {
  const path = location.pathname.split("/").pop() || "index.html";
  document.querySelectorAll(".topbar nav a").forEach((a) => {
    if (a.getAttribute("data-page") === path) a.classList.add("active");
  });
})();
