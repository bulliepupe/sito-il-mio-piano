/* Selettore della lingua: si chiude toccando fuori o con Esc. Senza JavaScript funziona lo stesso. */
(function () {
  var box = document.querySelector("details.lingua");
  if (!box) return;
  document.addEventListener("click", function (e) { if (!box.contains(e.target)) box.open = false; });
  box.addEventListener("click", function (e) {
    var a = e.target.closest("a[aria-current]");
    if (a) { e.preventDefault(); box.open = false; box.querySelector("summary").focus(); } // lingua già attiva
  });
  box.addEventListener("keydown", function (e) { if (e.key === "Escape" && box.open) { box.open = false; box.querySelector("summary").focus(); } });
})();
