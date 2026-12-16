// Circle calculator: fill in any one of radius, diameter, circumference or area,
// and the others are calculated.
//
//   d = 2r        C = 2πr        A = πr²
//
// Each unit <select> has as value the factor to meters (or square meters for the area),
// e.g. cm = 0.01, in = 0.0254, cm² = 0.0001.

(function () {
  const form = document.getElementById("circle-form");
  if (!form) return;
  const f = form.elements;
  const errorEl = document.getElementById("circle-error");

  // how to get the radius (m) from each field (value already in m or m²), and back
  const FIELDS = {
    radius:        { toRadius: (v) => v,                           fromRadius: (r) => r },
    diameter:      { toRadius: (v) => v / 2,                       fromRadius: (r) => 2 * r },
    circumference: { toRadius: (v) => v / (2 * Math.PI),           fromRadius: (r) => 2 * Math.PI * r },
    area:          { toRadius: (v) => Math.sqrt(v / Math.PI),      fromRadius: (r) => Math.PI * r * r },
  };

  let radius = NaN; // meters; the single value all fields are shown from

  const factor = (name) => Number(f[name + "_unit"].value);
  const read = (name) => parseFloat(String(f[name].value).replace(",", "."));
  const clean = (v) => Number(v.toPrecision(8)); // 8 significant digits in the boxes

  // show every field except `skip` (the one being typed in) from the radius
  function fill(skip) {
    for (const name of Object.keys(FIELDS)) {
      if (name === skip) continue;
      f[name].value = Number.isFinite(radius) ? clean(FIELDS[name].fromRadius(radius) / factor(name)) : "";
    }
  }

  function onType(name) {
    const raw = f[name].value;
    const v = read(name);
    if (raw === "") {
      radius = NaN;
      errorEl.textContent = "";
    } else if (!(v >= 0)) {
      radius = NaN;
      errorEl.textContent = "Enter a positive number.";
    } else {
      radius = FIELDS[name].toRadius(v * factor(name));
      errorEl.textContent = "";
    }
    fill(name);
  }

  for (const name of Object.keys(FIELDS)) {
    f[name].addEventListener("input", () => onType(name));
    // changing a unit only changes how that value is shown
    f[name + "_unit"].addEventListener("change", () => fill());
  }
  form.addEventListener("submit", (e) => e.preventDefault());
})();
