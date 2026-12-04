// PDF extraction with pdfjs-dist. Runs fully in the browser — the user's file
// never leaves their device. Extracted text is split into question-like
// chunks so any past paper becomes a timed practice list.
//
// pdfjs-dist is imported lazily inside extractPaper: it touches DOM APIs
// (DOMMatrix) at module load, which breaks Next.js static prerendering.

export interface ExtractedQuestion {
  id: string;
  number: string;
  text: string;
}

export interface PaperResult {
  pages: number;
  questions: ExtractedQuestion[];
  rawText: string;
}

export async function extractPaper(file: File): Promise<PaperResult> {
  const pdfjsLib = await import("pdfjs-dist");
  // Worker served from public/ (copied from pdfjs-dist at install; see prebuild).
  pdfjsLib.GlobalWorkerOptions.workerSrc = "/pdf.worker.min.mjs";
  const buf = await file.arrayBuffer();
  const pdf = await pdfjsLib.getDocument({ data: buf }).promise;
  let rawText = "";
  for (let p = 1; p <= pdf.numPages; p++) {
    const page = await pdf.getPage(p);
    const content = await page.getTextContent();
    const lines = content.items
      .map((it) => ("str" in it ? it.str : ""))
      .join("\n");
    rawText += lines + "\n";
  }
  return { pages: pdf.numPages, questions: splitQuestions(rawText), rawText };
}

/** Split past-paper text into question chunks. Matches numbered items such as
 *  "1.", "1)", "Q1", "Question 1" at the start of a line. */
export function splitQuestions(text: string): ExtractedQuestion[] {
  const lines = text.split("\n").map((l) => l.trim()).filter(Boolean);
  const chunks: { number: string; parts: string[] }[] = [];
  const startRe = /^(?:Q(?:uestion)?\s*)?(\d{1,2})\s*[.)]/i;
  for (const line of lines) {
    const m = line.match(startRe);
    if (m) {
      chunks.push({ number: m[1], parts: [line.replace(startRe, "").trim()] });
    } else if (chunks.length > 0) {
      chunks[chunks.length - 1].parts.push(line);
    }
  }
  return chunks
    .map((c, i) => ({
      id: `paper-q${i + 1}`,
      number: c.number,
      text: c.parts.join(" ").replace(/\s+/g, " ").trim(),
    }))
    .filter((q) => q.text.length > 12)
    .slice(0, 60);
}

/** Suggest related bank topics for an extracted question, by keyword match. */
const KEYWORDS: Record<string, string[]> = {
  Quadratics: ["quadratic", "roots", "discriminant", "factoris", "parabola"],
  Differentiation: ["differentiat", "gradient", "stationary", "dy/dx", "tangent", "rate of change"],
  Integration: ["integrat", "area under", "antiderivative"],
  Trigonometry: ["sin", "cos", "tan", "trigonometr", "angle"],
  Logarithms: ["log", "ln", "exponential"],
  "Binomial expansion": ["binomial", "expansion", "coefficient"],
  Sequences: ["sequence", "series", "arithmetic", "geometric", "nth term"],
  Vectors: ["vector", "magnitude", "i +", "i -"],
  Kinematics: ["velocity", "acceleration", "displacement", "projectile", "speed"],
  Forces: ["force", "newton", "friction", "moment", "torque", "equilibrium"],
  Energy: ["energy", "kinetic", "potential", "work done", "power"],
  Waves: ["wave", "frequency", "wavelength", "amplitude", "diffraction"],
  Electricity: ["resistance", "current", "voltage", "circuit", "ohm", "potential difference"],
  Moles: ["mole", "molar", "concentration", "mass"],
  "Atomic structure": ["atom", "proton", "neutron", "electron", "isotope"],
  Bonding: ["bond", "ionic", "covalent", "lattice", "intermolecular"],
  Energetics: ["enthalpy", "exothermic", "endothermic", "energy change"],
  Equilibria: ["equilibrium", "le chatelier", "reversible"],
  Organic: ["alkane", "alkene", "alcohol", "carboxylic", "ester", "hydrocarbon"],
  Cells: ["cell", "organelle", "membrane", "mitochondri", "nucleus"],
  Enzymes: ["enzyme", "substrate", "active site", "denatur"],
  Transport: ["heart", "blood", "artery", "vein", "xylem", "phloem"],
  Photosynthesis: ["photosynthesis", "chlorophyll", "light-dependent"],
  Genetics: ["gene", "allele", "genotype", "phenotype", "punnett", "dna"],
  Ecology: ["food chain", "trophic", "ecosystem", "population"],
};

export function suggestTopics(text: string): string[] {
  const lower = text.toLowerCase();
  const hits: string[] = [];
  for (const [topic, words] of Object.entries(KEYWORDS)) {
    // Short keywords (sin/cos/tan/log) need a word boundary, otherwise
    // "tan" matches inside "distance" and "sin" inside "business".
    const matched = words.some((w) =>
      w.length <= 3 ? new RegExp(`\\b${w}`).test(lower) : lower.includes(w)
    );
    if (matched) hits.push(topic);
  }
  return hits.slice(0, 3);
}
