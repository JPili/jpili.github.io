(function () {
  var filterButtons = document.querySelectorAll("[data-bay-filter]");
  var bays = document.querySelectorAll("[data-bay-group]");
  var statusEl = document.getElementById("bay-filter-status");

  if (filterButtons.length && bays.length) {
    filterButtons.forEach(function (btn) {
      btn.addEventListener("click", function () {
        var mode = btn.getAttribute("data-bay-filter");
        filterButtons.forEach(function (other) {
          other.setAttribute("aria-pressed", other === btn ? "true" : "false");
        });
        var visibleCount = 0;
        bays.forEach(function (bay) {
          var groups = (bay.getAttribute("data-bay-group") || "").split(" ");
          var show = mode === "all" || groups.indexOf(mode) !== -1;
          bay.classList.toggle("is-hidden", !show);
          if (show) visibleCount += 1;
        });
        if (statusEl) {
          statusEl.textContent = "Showing " + visibleCount + " of " + bays.length + " bays";
        }
      });
    });
  }

  var printBtns = document.querySelectorAll("[data-action='print']");
  printBtns.forEach(function (btn) {
    btn.addEventListener("click", function () {
      window.print();
    });
  });
})();
