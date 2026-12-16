// Calculators page: shows one calculator at a time.
//   calculators.html               -> the list of calculator names
//   calculators.html#cottrell      -> only the calculator with id="cottrell"
// The links in the list and in the menu's "Calculators ▼" use these #ids.

(function () {
  const index = document.getElementById("calc-home");
  const back = document.getElementById("calc-back");
  const sections = document.querySelectorAll("section.calc");
  const baseTitle = document.title;

  function show() {
    const id = decodeURIComponent(location.hash.slice(1));
    const target = id ? document.getElementById(id) : null;
    const chosen = target && target.matches("section.calc") ? target : null;

    for (const s of sections) s.hidden = s !== chosen;
    index.hidden = !!chosen;
    back.hidden = !chosen;
    document.title = chosen ? `${chosen.querySelector("h2").textContent} | ${baseTitle}` : baseTitle;

    // highlight the chosen calculator in the menu list
    for (const a of document.querySelectorAll('.submenu ul a')) {
      a.classList.toggle("active", !!chosen && a.hash === "#" + chosen.id);
    }
    // stay at the top of the page (the browser would scroll down to the #id)
    window.scrollTo(0, 0);
    setTimeout(() => window.scrollTo(0, 0));
  }

  window.addEventListener("hashchange", show);
  // on first load the browser jumps to the #id after the page has loaded
  window.addEventListener("load", () => setTimeout(() => window.scrollTo(0, 0), 50));
  show();
})();
