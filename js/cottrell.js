// Cottrell equation calculator: current after a potential step (chronoamperometry).
//
//   i(t) = n · F · A · C · √D / √(π · t)
//
// Fill in all values but one and the empty one is calculated (shown in green).
//
// Slope mode (Cottrell plot, i vs t^(−½)): slope = i · √t, which is i at t = 1 s,
//   slope = n · F · A · C · √(D / π)
// so the same formulas are used with t = 1 s and i = slope (A·s½).
// Internal units: A cm², C mol/cm³, D cm²/s, t s, i A.
// Each unit <select> has as value the factor to the internal unit
// (e.g. mM = 1e-6 mol/cm³, µA = 1e-6 A).

(function () {
  const form = document.getElementById("ct-form");
  if (!form) return;
  const f = form.elements;
  const errorEl = document.getElementById("ct-error");

  const F = 96485.33212; // Faraday constant, C/mol

  // s = √(D / (π·t)): the diffusion part of the equation
  const s = (x) => Math.sqrt(x.diffusion / (Math.PI * x.time));

  // how to calculate each value from all the others (internal units)
  const SOLVE = {
    current:       (x) => x.electrons * F * x.area * x.concentration * s(x),
    area:          (x) => x.current / (x.electrons * F * x.concentration * s(x)),
    concentration: (x) => x.current / (x.electrons * F * x.area * s(x)),
    electrons:     (x) => x.current / (F * x.area * x.concentration * s(x)),
    diffusion:     (x) => (x.current / (x.electrons * F * x.area * x.concentration)) ** 2 * Math.PI * x.time,
    time:          (x) => x.diffusion / (Math.PI * (x.current / (x.electrons * F * x.area * x.concentration)) ** 2),
  };
  const MODES = {
    single: ["area", "concentration", "electrons", "diffusion", "time", "current"],
    slope:  ["area", "concentration", "electrons", "diffusion", "slope"],
  };
  const EQUATIONS = {
    single: "i = n F A C<sup>0</sup> √D<sub>0</sub> ÷ √(π t)",
    slope:  "i · t<sup>½</sup> = n F A C<sup>0</sup> √(D<sub>0</sub> ÷ π)",
  };
  let mode = "single";
  let NAMES = MODES.single;

  let computed = null; // the field the calculator filled in

  // unit conversion: value shown in the box <-> internal unit
  // unit: the value of the unit <select> (the factor to the internal unit)
  const unitOf = (name) => (f[name + "_unit"] ? f[name + "_unit"].value : null);
  const toBase = (name, v, unit = unitOf(name)) => (unit ? v * Number(unit) : v);
  const fromBase = (name, v, unit = unitOf(name)) => (unit ? v / Number(unit) : v);
  const read = (name) => parseFloat(String(f[name].value).replace(",", "."));
  const clean = (v) => Number(v.toPrecision(6));

  function setComputed(name) {
    if (computed) f[computed].classList.remove("computed");
    computed = name;
    if (name) f[name].classList.add("computed");
  }

  function update() {
    errorEl.textContent = "";
    const typed = NAMES.filter((n) => n !== computed && f[n].value !== "");
    const empty = NAMES.filter((n) => !typed.includes(n));

    if (empty.length !== 1) {
      // not enough values (or all typed): nothing to calculate
      if (computed) f[computed].value = "";
      setComputed(null);
      return;
    }
    const target = empty[0];
    const x = {};
    for (const n of typed) {
      const v = read(n);
      x[n] = toBase(n, v);
      if (!Number.isFinite(v) || x[n] <= 0) {
        errorEl.textContent = "All values must be positive.";
        f[target].value = "";
        setComputed(target);
        return;
      }
    }
    if (mode === "slope") { x.time = 1; x.current = x.slope; }
    const result = SOLVE[target === "slope" ? "current" : target](x);
    setComputed(target);
    f[target].value = Number.isFinite(result) && result > 0 ? clean(fromBase(target, result)) : "";
  }

  function setMode(newMode) {
    if (computed) f[computed].value = "";
    setComputed(null);
    mode = newMode;
    NAMES = MODES[mode];
    for (const name of ["time", "current", "slope"]) f[name].closest(".row").hidden = !NAMES.includes(name);
    document.getElementById("ct-equation").innerHTML = EQUATIONS[mode];
    update();
  }
  for (const radio of form.querySelectorAll('input[name="mode"]')) radio.addEventListener("change", () => setMode(radio.value));

  for (const name of [...MODES.single, "slope"]) {
    f[name].addEventListener("input", () => {
      if (name === computed) setComputed(null); // typing in it makes it an input value
      update();
    });
    // changing a unit converts the value (e.g. 10 mM -> 0.01 M), like the other calculators;
    // the calculated field is then shown again in the new unit by update()
    const unit = f[name + "_unit"];
    if (unit) {
      unit.dataset.previous = unit.value;
      unit.addEventListener("change", () => {
        const v = read(name);
        if (name !== computed && f[name].value !== "" && Number.isFinite(v)) {
          f[name].value = Number(fromBase(name, toBase(name, v, unit.dataset.previous)).toPrecision(10));
        }
        unit.dataset.previous = unit.value;
        update();
      });
    }
  }
  form.addEventListener("submit", (e) => e.preventDefault());
})();
