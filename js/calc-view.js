// Calculators page: the list of calculators always stays on top.
//   calculators.html               -> only the list
//   calculators.html#cottrell      -> the list, and below it the calculator with id="cottrell"
// The links in the list use these #ids.

(function () {
  const index = document.getElementById("calc-home");
  const sections = document.querySelectorAll("section.calc");
  const baseTitle = document.title;

  function show() {
    const id = decodeURIComponent(location.hash.slice(1));
    const target = id ? document.getElementById(id) : null;
    const chosen = target && target.matches("section.calc") ? target : null;

    for (const s of sections) s.hidden = s !== chosen;
    // highlight the open calculator in the list
    for (const a of index.querySelectorAll(".calc-index a")) {
      if (chosen && a.getAttribute("href") === "#" + chosen.id) a.setAttribute("aria-current", "page");
      else a.removeAttribute("aria-current");
    }
    // trail: "Tools › Calculators" on the list, "Tools › Calculators › name" on a calculator
    document.getElementById("calc-crumb-list").innerHTML = chosen ? '<a href="#">Calculators</a>' : "Calculators";
    document.getElementById("calc-crumb").textContent = chosen ? " › " + chosen.querySelector("h2").textContent : "";
    document.title = chosen ? `${chosen.querySelector("h2").textContent} | ${baseTitle}` : baseTitle;

    // stay at the top of the page (the browser would scroll down to the #id)
    window.scrollTo(0, 0);
    setTimeout(() => window.scrollTo(0, 0));
  }

  window.addEventListener("hashchange", show);
  // on first load the browser jumps to the #id after the page has loaded
  window.addEventListener("load", () => setTimeout(() => window.scrollTo(0, 0), 50));
  show();
})();
