// Randles–Ševčík equation calculator: peak current of a reversible process in cyclic voltammetry.
//
//   iₚ = 0.4463 · n · F · A · C · √(n · F · v · D / (R · T))
//
// Fill in all values but one and the empty one is calculated (shown in green).
// Internal units: A cm², C mol/cm³, v V/s, D cm²/s, T K, iₚ A.
// Each unit <select> has as value the factor to the internal unit
// (e.g. mM = 1e-6 mol/cm³, µA = 1e-6 A); temperature uses "C" or "K".

(function () {
  const form = document.getElementById("rs-form");
  if (!form) return;
  const f = form.elements;
  const errorEl = document.getElementById("rs-error");

  const F = 96485.33212; // Faraday constant, C/mol
  const R = 8.314462618; // gas constant, J/(mol·K)
  const K = 0.4463;

  // g = √(F / (R·T)): the temperature part of the equation
  const g = (T) => Math.sqrt(F / (R * T));

  // how to calculate each value from all the others (internal units)
  const SOLVE = {
    current:       (x) => K * x.electrons ** 1.5 * F * g(x.temperature) * x.area * x.concentration * Math.sqrt(x.scan_rate * x.diffusion),
    area:          (x) => x.current / (K * x.electrons ** 1.5 * F * g(x.temperature) * x.concentration * Math.sqrt(x.scan_rate * x.diffusion)),
    concentration: (x) => x.current / (K * x.electrons ** 1.5 * F * g(x.temperature) * x.area * Math.sqrt(x.scan_rate * x.diffusion)),
    scan_rate:     (x) => (x.current / (K * x.electrons ** 1.5 * F * g(x.temperature) * x.area * x.concentration)) ** 2 / x.diffusion,
    diffusion:     (x) => (x.current / (K * x.electrons ** 1.5 * F * g(x.temperature) * x.area * x.concentration)) ** 2 / x.scan_rate,
    electrons:     (x) => (x.current / (K * F * g(x.temperature) * x.area * x.concentration * Math.sqrt(x.scan_rate * x.diffusion))) ** (2 / 3),
    temperature:   (x) => F / (R * (x.current / (K * x.electrons ** 1.5 * F * x.area * x.concentration * Math.sqrt(x.scan_rate * x.diffusion))) ** 2),
  };
  const NAMES = Object.keys(SOLVE);

  let computed = null; // the field the calculator filled in

  // unit conversion: value shown in the box <-> internal unit
  function toBase(name, v) {
    if (name === "temperature") return f.temperature_unit.value === "C" ? v + 273.15 : v;
    return f[name + "_unit"] ? v * Number(f[name + "_unit"].value) : v;
  }
  function fromBase(name, v) {
    if (name === "temperature") return f.temperature_unit.value === "C" ? v - 273.15 : v;
    return f[name + "_unit"] ? v / Number(f[name + "_unit"].value) : v;
  }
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
        errorEl.textContent = "All values must be positive (temperature above 0 K).";
        f[target].value = "";
        setComputed(target);
        return;
      }
    }
    const result = SOLVE[target](x);
    setComputed(target);
    f[target].value = Number.isFinite(result) && result > 0 ? clean(fromBase(target, result)) : "";
  }

  for (const name of NAMES) {
    f[name].addEventListener("input", () => {
      if (name === computed) setComputed(null); // typing in it makes it an input value
      update();
    });
    // changing a unit: the calculated field is converted, a typed field keeps its number
    if (f[name + "_unit"]) f[name + "_unit"].addEventListener("change", update);
  }
  form.addEventListener("submit", (e) => e.preventDefault());
})();
