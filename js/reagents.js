// =========================================================
//  REAGENTS for the solution preparation calculator.
//  To add one, copy a block { ... }, paste it in the list and edit it.
//
//  name:        full name shown in the list
//  formula:     chemical formula (optional)
//  molarMass:   g/mol, of the form you weigh (including water of hydration)
//  purity:      % (optional, default 100)
//  concentration, volume: default target, in mM and mL (optional)
//
//  Hydration was inferred from the molar masses of the original spreadsheet.
// =========================================================

const REAGENTS = [
  { name: "D-(+)-Glucose",                                         formula: "C₆H₁₂O₆",               molarMass: 180.156,  concentration: 10,   volume: 10 },
  { name: "D-(−)-Fructose",                                        formula: "C₆H₁₂O₆",               molarMass: 180.16,   concentration: 10,   volume: 10 },
  { name: "Maltose",                                               formula: "C₁₂H₂₂O₁₁",             molarMass: 342.3,    concentration: 10,   volume: 10 },
  { name: "Sucrose",                                               formula: "C₁₂H₂₂O₁₁",             molarMass: 342.2965, concentration: 10,   volume: 10 },
  { name: "Potassium hydroxide",                                   formula: "KOH",                   molarMass: 56.11,    concentration: 500,  volume: 1000 },
  { name: "Potassium hexacyanoferrate(II) trihydrate (potassium ferrocyanide)", formula: "K₄[Fe(CN)₆]·3H₂O", molarMass: 422.39, concentration: 3, volume: 25 },
  { name: "Potassium hexacyanoferrate(III) (potassium ferricyanide)", formula: "K₃[Fe(CN)₆]",        molarMass: 329.26,   concentration: 10,   volume: 25 },
  { name: "Hydrogen tetrachloroaurate(III) trihydrate (gold(III) chloride trihydrate)", formula: "HAuCl₄·3H₂O", molarMass: 393.83, concentration: 1, volume: 25 },
  { name: "Paraquat dichloride (1,1′-dimethyl-4,4′-bipyridinium dichloride)", formula: "C₁₂H₁₄Cl₂N₂", molarMass: 257.16, concentration: 20, volume: 5 },
  { name: "Hexaammineruthenium(III) chloride",                     formula: "[Ru(NH₃)₆]Cl₃",         molarMass: 309.61,   concentration: 1,    volume: 25 },
  { name: "Sodium thiosulfate (anhydrous)",                        formula: "Na₂S₂O₃",               molarMass: 158.11,   concentration: 10,   volume: 50 },
  { name: "Potassium nitrate",                                     formula: "KNO₃",                  molarMass: 101.1032, concentration: 100,  volume: 25 },
  { name: "Ferrocene (bis(cyclopentadienyl)iron(II))",             formula: "Fe(C₅H₅)₂",             molarMass: 186.04,   concentration: 1,    volume: 5 },
  { name: "Tris(2,2′-bipyridyl)ruthenium(II) chloride hexahydrate", formula: "[Ru(bpy)₃]Cl₂·6H₂O",   molarMass: 748.62,   concentration: 1,    volume: 25 },
  { name: "4-Nitrothiophenol (4-nitrobenzenethiol, technical grade)", formula: "C₆H₅NO₂S",           molarMass: 155.17,   purity: 80, concentration: 10, volume: 25 },
  { name: "Potassium chloride",                                    formula: "KCl",                   molarMass: 74.55,    concentration: 1000, volume: 25 },
];
