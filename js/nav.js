(function () {
  // Яка сторінка відкрита
  var file = location.pathname.split("/").pop() || "index.html";
  if (file.indexOf(".") === -1) file += ".html"; // на випадок адрес без .html

  // До якого пункту меню належить сторінка
  var sections = {
    "index.html":    "index.html",
    "about.html":    "about.html",
    "works.html":    "works.html",
    "services.html": "services.html",

    // категорії портфоліо
    "brand.html":  "works.html",
    "logos.html":  "works.html",
    "print.html":  "works.html",
    "social.html": "works.html"
  };

  // Усі сторінки проєктів (project-prostir.html тощо) належать до «Портфоліо»
  var active = sections[file] || (file.indexOf("project-") === 0 ? "works.html" : null);
  if (!active) return;

  document
    .querySelectorAll("header nav a, .mobile-nav-link")
    .forEach(function (link) {
      if (link.getAttribute("href") === active) {
        link.setAttribute("aria-current", "page");
      }
    });
})();