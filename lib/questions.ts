// PaperPilot question bank — 40 ORIGINAL multiple-choice questions written for
// this project, aligned to public Cambridge syllabus topics. No past-paper
// content is copied here; the app extracts text from the user's own PDF at
// runtime (see lib/pdf.ts).

export type SubjectId = "maths" | "physics" | "chemistry" | "biology";

export interface Question {
  id: string;
  subject: SubjectId;
  topic: string;
  question: string;
  options: string[];
  answer: number; // index into options
  explanation: string;
}

export const SUBJECTS: { id: SubjectId; code: string; name: string; tagline: string }[] = [
  { id: "maths", code: "9709", name: "Mathematics", tagline: "Pure Maths 1 & 2" },
  { id: "physics", code: "9702", name: "Physics", tagline: "Mechanics, waves & electricity" },
  { id: "chemistry", code: "9701", name: "Chemistry", tagline: "Physical, inorganic & organic" },
  { id: "biology", code: "9700", name: "Biology", tagline: "Cells, physiology & genetics" },
];

export const QUESTIONS: Question[] = [
  // ---------------- Mathematics 9709 ----------------
  { id: "m1", subject: "maths", topic: "Quadratics", question: "For which values of k does the equation x² + kx + 9 = 0 have two distinct real roots?", options: ["k > 6 only", "k < −6 only", "k > 6 or k < −6", "−6 < k < 6"], answer: 2, explanation: "Distinct real roots need b² − 4ac > 0. Here k² − 36 > 0, so k² > 36, giving k > 6 or k < −6." },
  { id: "m2", subject: "maths", topic: "Differentiation", question: "What is dy/dx when y = (2x + 1)³?", options: ["3(2x + 1)²", "6(2x + 1)²", "6(2x + 1)", "2(2x + 1)²"], answer: 1, explanation: "Chain rule: outer derivative 3(2x + 1)² times inner derivative 2, giving 6(2x + 1)²." },
  { id: "m3", subject: "maths", topic: "Integration", question: "Evaluate ∫ (3x² + 2x) dx.", options: ["x³ + x² + c", "6x + 2 + c", "x³ + 2x² + c", "3x³ + x² + c"], answer: 0, explanation: "Integrate term by term: ∫3x² dx = x³ and ∫2x dx = x², plus the constant c." },
  { id: "m4", subject: "maths", topic: "Trigonometry", question: "Solve sin x = 0.5 for 0° ≤ x ≤ 360°.", options: ["30° only", "30° and 150°", "30° and 330°", "150° and 210°"], answer: 1, explanation: "sin x = 0.5 gives x = 30°. Sine is also positive in the second quadrant: 180° − 30° = 150°." },
  { id: "m5", subject: "maths", topic: "Logarithms", question: "Simplify logₐ(x²) − logₐ(x).", options: ["logₐ(x)", "logₐ(x³)", "2 logₐ(x)", "logₐ(2x)"], answer: 0, explanation: "logₐ(x²) = 2 logₐ(x), so 2 logₐ(x) − logₐ(x) = logₐ(x)." },
  { id: "m6", subject: "maths", topic: "Binomial expansion", question: "What is the coefficient of x² in the expansion of (1 + 2x)⁵?", options: ["10", "20", "40", "80"], answer: 2, explanation: "The x² term is C(5,2)·1³·(2x)² = 10 · 4x² = 40x², so the coefficient is 40." },
  { id: "m7", subject: "maths", topic: "Sequences", question: "An arithmetic sequence has first term 5 and common difference 3. What is its 10th term?", options: ["29", "32", "35", "38"], answer: 1, explanation: "aₙ = a + (n − 1)d = 5 + 9 × 3 = 32." },
  { id: "m8", subject: "maths", topic: "Vectors", question: "If a = 3i − 4j, what is |a|?", options: ["1", "5", "7", "25"], answer: 1, explanation: "|a| = √(3² + (−4)²) = √(9 + 16) = √25 = 5." },
  { id: "m9", subject: "maths", topic: "Differentiation", question: "A curve has gradient function 6x − 2. At which x is the curve stationary?", options: ["x = −3", "x = 1/3", "x = 3", "x = −1/3"], answer: 1, explanation: "Stationary points have dy/dx = 0, so 6x − 2 = 0 gives x = 1/3." },
  { id: "m10", subject: "maths", topic: "Quadratics", question: "The roots of x² − 7x + 10 = 0 are:", options: ["2 and 5", "−2 and −5", "1 and 10", "−2 and 5"], answer: 0, explanation: "Factorise: (x − 2)(x − 5) = 0, so x = 2 or x = 5." },

  // ---------------- Physics 9702 ----------------
  { id: "p1", subject: "physics", topic: "Kinematics", question: "A car accelerates from rest at 2 m/s² for 5 s. How far does it travel?", options: ["10 m", "20 m", "25 m", "50 m"], answer: 2, explanation: "s = ut + ½at² = 0 + ½ × 2 × 25 = 25 m." },
  { id: "p2", subject: "physics", topic: "Forces", question: "A 4 kg object experiences a resultant force of 12 N. What is its acceleration?", options: ["0.33 m/s²", "3 m/s²", "16 m/s²", "48 m/s²"], answer: 1, explanation: "Newton's second law: a = F/m = 12/4 = 3 m/s²." },
  { id: "p3", subject: "physics", topic: "Energy", question: "A 2 kg ball is dropped from 10 m. What is its speed just before hitting the ground? (g = 10 m/s²)", options: ["10 m/s", "14 m/s", "20 m/s", "100 m/s"], answer: 1, explanation: "mgh = ½mv², so v = √(2gh) = √(2 × 10 × 10) ≈ 14 m/s." },
  { id: "p4", subject: "physics", topic: "Waves", question: "A wave has frequency 50 Hz and wavelength 6 m. What is its speed?", options: ["8.3 m/s", "56 m/s", "300 m/s", "0.12 m/s"], answer: 2, explanation: "v = fλ = 50 × 6 = 300 m/s." },
  { id: "p5", subject: "physics", topic: "Electricity", question: "A 6 Ω resistor carries a current of 2 A. What is the potential difference across it?", options: ["3 V", "8 V", "12 V", "18 V"], answer: 2, explanation: "V = IR = 2 × 6 = 12 V." },
  { id: "p6", subject: "physics", topic: "Electricity", question: "Two 4 Ω resistors in parallel have a combined resistance of:", options: ["8 Ω", "4 Ω", "2 Ω", "1 Ω"], answer: 2, explanation: "1/R = 1/4 + 1/4 = 1/2, so R = 2 Ω." },
  { id: "p7", subject: "physics", topic: "Kinematics", question: "Which quantity is a vector?", options: ["Speed", "Distance", "Velocity", "Time"], answer: 2, explanation: "Velocity has both magnitude and direction, so it is a vector. Speed, distance and time are scalars." },
  { id: "p8", subject: "physics", topic: "Waves", question: "In a stationary wave, the points of zero amplitude are called:", options: ["Antinodes", "Nodes", "Crests", "Troughs"], answer: 1, explanation: "Nodes are points of zero amplitude; antinodes are points of maximum amplitude." },
  { id: "p9", subject: "physics", topic: "Forces", question: "The moment of a 10 N force applied 0.5 m from a pivot is:", options: ["0.05 N m", "5 N m", "20 N m", "50 N m"], answer: 1, explanation: "Moment = force × perpendicular distance = 10 × 0.5 = 5 N m." },
  { id: "p10", subject: "physics", topic: "Energy", question: "Which of these is the unit of power?", options: ["Joule", "Newton", "Watt", "Pascal"], answer: 2, explanation: "Power is energy per second, measured in watts (W). The joule is energy, the newton is force, the pascal is pressure." },

  // ---------------- Chemistry 9701 ----------------
  { id: "c1", subject: "chemistry", topic: "Moles", question: "How many moles are in 8 g of methane, CH₄? (Mr = 16)", options: ["0.5 mol", "2 mol", "8 mol", "16 mol"], answer: 0, explanation: "Moles = mass / Mr = 8 / 16 = 0.5 mol." },
  { id: "c2", subject: "chemistry", topic: "Atomic structure", question: "How many neutrons are in an atom of ³⁵Cl?", options: ["17", "18", "35", "52"], answer: 1, explanation: "Chlorine has atomic number 17, so neutrons = mass number − proton number = 35 − 17 = 18." },
  { id: "c3", subject: "chemistry", topic: "Bonding", question: "Which substance has a giant covalent structure?", options: ["Sodium chloride", "Diamond", "Magnesium", "Carbon dioxide"], answer: 1, explanation: "Diamond is a giant covalent lattice of carbon atoms. NaCl is ionic, magnesium is metallic, CO₂ is simple molecular." },
  { id: "c4", subject: "chemistry", topic: "Energetics", question: "An exothermic reaction is one in which:", options: ["Heat is absorbed from the surroundings", "Heat is released to the surroundings", "No energy change occurs", "Light is always produced"], answer: 1, explanation: "Exothermic reactions release heat energy to the surroundings, so ΔH is negative." },
  { id: "c5", subject: "chemistry", topic: "Equilibria", question: "For N₂ + 3H₂ ⇌ 2NH₃, increasing the pressure shifts equilibrium to the:", options: ["Left, fewer moles", "Right, fewer moles", "Right, more moles", "No shift"], answer: 1, explanation: "Higher pressure favours the side with fewer moles of gas: 2 moles on the right vs 4 on the left, so the equilibrium shifts right." },
  { id: "c6", subject: "chemistry", topic: "Organic", question: "What is the general formula of alkanes?", options: ["CₙH₂ₙ", "CₙH₂ₙ₊₂", "CₙH₂ₙ₋₂", "CₙH₂ₙ₊₁"], answer: 1, explanation: "Alkanes are saturated hydrocarbons with general formula CₙH₂ₙ₊₂ (e.g. CH₄, C₂H₆)." },
  { id: "c7", subject: "chemistry", topic: "Bonding", question: "Which type of bond is formed by sharing a pair of electrons?", options: ["Ionic", "Metallic", "Covalent", "Hydrogen"], answer: 2, explanation: "A covalent bond is a shared pair of electrons between two atoms. Ionic bonds involve electron transfer." },
  { id: "c8", subject: "chemistry", topic: "Moles", question: "What is the concentration of a solution with 0.2 mol dissolved in 0.5 dm³?", options: ["0.1 mol/dm³", "0.4 mol/dm³", "0.7 mol/dm³", "2.5 mol/dm³"], answer: 1, explanation: "Concentration = moles / volume = 0.2 / 0.5 = 0.4 mol/dm³." },
  { id: "c9", subject: "chemistry", topic: "Atomic structure", question: "Which particle has a relative mass of 1/1840 and a charge of −1?", options: ["Proton", "Neutron", "Electron", "Nucleus"], answer: 2, explanation: "The electron has negligible mass (about 1/1840 of a proton) and a charge of −1." },
  { id: "c10", subject: "chemistry", topic: "Organic", question: "Ethanol is oxidised to ethanoic acid. What is the functional group in ethanoic acid?", options: ["−OH (alcohol)", "−COOH (carboxylic acid)", "−CHO (aldehyde)", "−CO− (ketone)"], answer: 1, explanation: "Ethanoic acid, CH₃COOH, contains the carboxylic acid group −COOH." },

  // ---------------- Biology 9700 ----------------
  { id: "b1", subject: "biology", topic: "Cells", question: "Which organelle is the site of aerobic respiration?", options: ["Nucleus", "Ribosome", "Mitochondrion", "Chloroplast"], answer: 2, explanation: "Aerobic respiration takes place in the mitochondria, releasing energy from glucose using oxygen." },
  { id: "b2", subject: "biology", topic: "Enzymes", question: "Raising the temperature above an enzyme's optimum causes:", options: ["Faster reaction forever", "Denaturation of the enzyme", "More substrate binding", "No change"], answer: 1, explanation: "Above the optimum, heat breaks the bonds holding the enzyme's shape, denaturing it and stopping the reaction." },
  { id: "b3", subject: "biology", topic: "Transport", question: "Which blood vessel carries blood AWAY from the heart?", options: ["Vein", "Capillary", "Artery", "Vena cava"], answer: 2, explanation: "Arteries carry blood away from the heart; veins return it. The vena cava is a vein." },
  { id: "b4", subject: "biology", topic: "Photosynthesis", question: "Which of these is a product of the light-dependent stage of photosynthesis?", options: ["Glucose", "Oxygen", "Carbon dioxide", "Starch"], answer: 1, explanation: "Photolysis of water in the light-dependent stage releases oxygen. Glucose is made later, in the light-independent stage." },
  { id: "b5", subject: "biology", topic: "Genetics", question: "In a cross between two heterozygous parents (Aa × Aa), what fraction of offspring are homozygous recessive (aa)?", options: ["1/4", "1/2", "3/4", "1/1"], answer: 0, explanation: "The Punnett square gives AA, Aa, Aa, aa — so 1 in 4 offspring are aa." },
  { id: "b6", subject: "biology", topic: "Cells", question: "Which structure controls what enters and leaves a cell?", options: ["Cell wall", "Cell surface membrane", "Cytoplasm", "Vacuole"], answer: 1, explanation: "The partially permeable cell surface membrane controls the movement of substances in and out of the cell." },
  { id: "b7", subject: "biology", topic: "Transport", question: "Water moves into a root hair cell by:", options: ["Active transport", "Osmosis", "Diffusion of ions", "Transpiration"], answer: 1, explanation: "Water moves by osmosis from the soil (higher water potential) into the root hair cell (lower water potential)." },
  { id: "b8", subject: "biology", topic: "Genetics", question: "DNA is made of two strands held together by:", options: ["Peptide bonds", "Hydrogen bonds between bases", "Ionic bonds", "Covalent bonds between bases"], answer: 1, explanation: "Complementary base pairs (A–T, C–G) are held together by hydrogen bonds, forming the double helix." },
  { id: "b9", subject: "biology", topic: "Enzymes", question: "A competitive inhibitor works by:", options: ["Binding to the active site", "Changing the pH only", "Destroying the substrate", "Binding to the product"], answer: 0, explanation: "A competitive inhibitor has a similar shape to the substrate and blocks the active site, competing for it." },
  { id: "b10", subject: "biology", topic: "Ecology", question: "In a food chain, the trophic level with the LEAST energy available is the:", options: ["Producer", "Primary consumer", "Secondary consumer", "Tertiary consumer"], answer: 3, explanation: "Only about 10% of energy passes to each next level, so the top trophic level — the tertiary consumer — has the least energy." },
];

export function questionsFor(subject: SubjectId): Question[] {
  return QUESTIONS.filter((q) => q.subject === subject);
}

export function shuffle<T>(arr: T[]): T[] {
  const a = [...arr];
  for (let i = a.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [a[i], a[j]] = [a[j], a[i]];
  }
  return a;
}
