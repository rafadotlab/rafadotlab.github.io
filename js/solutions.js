// Solution preparation calculator. Reagent list: js/reagents.js
//
//   required mass (mg)       = C (mM) × V (mL) × M (g/mol) / 1000 / (purity / 100)
//   real concentration (mM)  = m (mg) × (purity / 100) × 1000 / M (g/mol) / V (mL)

const SolutionCalc = {
  requiredMass(concentration_mM, volume_mL, molarMass, purityPct) {
    return (concentration_mM * volume_mL * molarMass) / 1000 / (purityPct / 100);
  },
  realConcentration(mass_mg, volume_mL, molarMass, purityPct) {
    return (mass_mg * (purityPct / 100) * 1000) / molarMass / volume_mL;
  },
};

(function () {
  const form = document.getElementById("solution-form");
  if (!form) return;
  const f = form.elements;
  const out = (id) => document.getElementById(id);
  const CUSTOM = "custom";

  // reagent list, alphabetical, with "Custom" at the end
  const sorted = REAGENTS.map((r, i) => ({ ...r, index: i })).sort((a, b) => a.name.localeCompare(b.name));
  for (const r of sorted) f.reagent.add(new Option(r.name, r.index));
  f.reagent.add(new Option("Custom (type name and molar mass)", CUSTOM));
  f.reagent.value = "0"; // start with the first reagent of reagents.js

  const num = (input) => {
    const v = parseFloat(String(input.value).replace(",", "."));
    return Number.isFinite(v) ? v : NaN;
  };
  const show = (id, value, digits) => {
    out(id).textContent = Number.isFinite(value) ? value.toLocaleString(undefined, { maximumFractionDigits: digits }) : "–";
  };

  function selectReagent() {
    const custom = f.reagent.value === CUSTOM;
    out("custom-name-row").hidden = !custom;
    if (custom) {
      out("reagent-formula").textContent = "";
      f.molar_mass.value = "";
      f.purity.value = 100;
    } else {
      const r = REAGENTS[Number(f.reagent.value)];
      out("reagent-formula").textContent = r.formula || "";
      f.molar_mass.value = r.molarMass;
      f.purity.value = r.purity || 100;
      if (r.concentration) f.concentration.value = r.concentration;
      if (r.volume) f.volume.value = r.volume;
    }
    f.weighed_mass.value = "";
    update();
  }

  function update() {
    const M = num(f.molar_mass), purity = num(f.purity);
    const C = num(f.concentration), V = num(f.volume), m = num(f.weighed_mass);
    const valid = M > 0 && purity > 0 && purity <= 100 && V > 0;

    const required = valid && C >= 0 ? SolutionCalc.requiredMass(C, V, M, purity) : NaN;
    show("required-mass", required, 4);
    out("required-mass-g").textContent = Number.isFinite(required) ? `= ${(required / 1000).toLocaleString(undefined, { minimumFractionDigits: 4, maximumFractionDigits: 4 })} g` : "";

    const real = valid && m >= 0 && f.weighed_mass.value !== "" ? SolutionCalc.realConcentration(m, V, M, purity) : NaN;
    show("real-concentration", real, 4);
    const deviation = Number.isFinite(real) && C > 0 ? ((real - C) / C) * 100 : NaN;
    out("deviation").textContent = Number.isFinite(deviation)
      ? `${deviation >= 0 ? "+" : ""}${deviation.toLocaleString(undefined, { minimumFractionDigits: 2, maximumFractionDigits: 2 })} %` : "–";
    out("deviation").className = Math.abs(deviation) > 5 ? "warn" : "";

    out("solution-error").textContent = valid || (f.molar_mass.value === "" && f.reagent.value === CUSTOM)
      ? "" : "Molar mass and volume must be positive, purity between 0 and 100 %.";
  }

  f.reagent.addEventListener("change", selectReagent);
  form.addEventListener("input", (e) => { if (e.target !== f.reagent) update(); });
  form.addEventListener("submit", (e) => e.preventDefault());
  selectReagent();
})();
