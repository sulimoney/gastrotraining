import type { Flowchart } from "./types";

export const ascites: Flowchart = {
  title: "Ascites",
  lastUpdated: "2025-12-15",
  sources: ["Local hospital guideline / BSG-aligned (update as needed)"],
  scope: "Adults – acute hospital setting",
  exclusions: ["Pregnancy", "Paediatrics"],
  order: [
    "start",
    "redFlags",
    "treatSepsis",
    "diagnosticTap",
    "sbpLikely",
    "sbpTreat",
    "diuretics",
    "largeVolume",
    "lvpPlan",
    "albuminNote",
    "escalationTriggers",
  ],
  steps: {
    start: {
      id: "start",
      type: "action",
      title: "Ascites assessment",
      details:
        "Vitals + fluid status. Focused history (known cirrhosis, malignancy, HF). Exam for peritonism, encephalopathy, oedema. Bloods: FBC/U&E/LFT/INR/CRP.",
      next: "redFlags",
    },

    redFlags: {
      id: "redFlags",
      type: "decision",
      title: "Any red flags suggesting infection or instability?",
      details:
        "Fever, abdominal pain/tenderness, confusion, hypotension, AKI, GI bleed, or marked leukocytosis/CRP rise.",
      yes: "treatSepsis",
      no: "diagnosticTap",
      tags: ["red-flag"],
    },

    treatSepsis: {
      id: "treatSepsis",
      type: "action",
      title: "Treat as sepsis + escalate",
      details:
        "Sepsis 6 / local pathway. Senior review early. Do not delay diagnostic paracentesis if possible.",
      next: "diagnosticTap",
      tags: ["red-flag"],
    },

    diagnosticTap: {
      id: "diagnosticTap",
      type: "action",
      title: "Diagnostic paracentesis (early)",
      details:
        "If new ascites or admitted with known ascites: diagnostic tap ASAP. Send cell count + differential, culture (inoculate bottles at bedside if local policy), albumin/protein as required.",
      next: "sbpLikely",
    },

    sbpLikely: {
      id: "sbpLikely",
      type: "decision",
      title: "SBP suspected / confirmed?",
      details:
        "Consider if fever/abdominal pain/encephalopathy/AKI. Confirm by ascitic neutrophils per local criteria.",
      yes: "sbpTreat",
      no: "diuretics",
    },

    sbpTreat: {
      id: "sbpTreat",
      type: "action",
      title: "Treat SBP (follow local antibiotic guidance)",
      details:
        "Start antibiotics promptly once suspected. Consider albumin per local cirrhosis/SBP protocol. Escalate if AKI/shock/encephalopathy.",
      next: "diuretics",
      tags: ["red-flag"],
    },

    diuretics: {
      id: "diuretics",
      type: "decision",
      title: "Suitable for diuretics and salt restriction?",
      details:
        "If stable and not in severe AKI/hypotension. Review U&Es frequently. Follow local spironolactone/furosemide guidance.",
      yes: "largeVolume",
      no: "largeVolume",
    },

    largeVolume: {
      id: "largeVolume",
      type: "decision",
      title: "Tense / symptomatic ascites needing large-volume paracentesis?",
      details:
        "Respiratory compromise, severe discomfort, poor mobility, or inadequate response to diuretics.",
      yes: "lvpPlan",
      no: "escalationTriggers",
    },

    lvpPlan: {
      id: "lvpPlan",
      type: "action",
      title: "Large-volume paracentesis plan",
      details:
        "Arrange drain per local policy. Monitor vitals, renal function, electrolytes. Consider ultrasound guidance if needed.",
      next: "albuminNote",
    },

    albuminNote: {
      id: "albuminNote",
      type: "action",
      title: "Albumin replacement",
      details:
        "If large-volume drainage, give albumin as per local guideline thresholds. Document volume removed and replacement given.",
      next: "escalationTriggers",
    },

    escalationTriggers: {
      id: "escalationTriggers",
      type: "action",
      title: "Escalate urgently if any of:",
      details:
        "Hypotension, worsening AKI/oliguria, encephalopathy, peritonism, rising lactate, or ongoing sepsis concern.",
      tags: ["red-flag"],
    },
  },
};

