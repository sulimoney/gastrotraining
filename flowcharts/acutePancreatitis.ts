import type { Flowchart } from "./types";

export const acutePancreatitis: Flowchart = {
  title: "Acute pancreatitis",
  lastUpdated: "2025-12-15",
  sources: ["Local hospital guideline / NICE-aligned (update as needed)"],
  scope: "Adults – acute hospital setting",
  exclusions: ["Pregnancy", "Paediatrics"],
  order: [
    "start",
    "diagnosis",
    "severity",
    "initialManagement",
    "gallstoneSuspected",
    "biliarySepsis",
    "cholangitisAction",
    "imagingPlan",
    "nutrition",
    "escalationTriggers",
  ],
  steps: {
    start: {
      id: "start",
      type: "action",
      title: "Suspected acute pancreatitis",
      details:
        "Assess ABCDE + analgesia early. Bloods: FBC/U&E/LFT/CRP, calcium, glucose, triglycerides; consider VBG/lactate if unwell.",
      next: "diagnosis",
    },

    diagnosis: {
      id: "diagnosis",
      type: "decision",
      title: "Diagnosis met?",
      details:
        "Typically needs 2 of 3: characteristic epigastric pain, lipase/amylase elevated, imaging consistent.",
      yes: "severity",
      no: "initialManagement",
    },

    severity: {
      id: "severity",
      type: "action",
      title: "Assess severity early",
      details:
        "Look for organ failure, SIRS, hypotension, rising lactate, hypoxia. Use local severity scoring if your trust uses one. Plan higher level care if severe.",
      next: "initialManagement",
      tags: ["red-flag"],
    },

    initialManagement: {
      id: "initialManagement",
      type: "action",
      title: "Initial management",
      details:
        "IV fluids per local guidance, strong analgesia, antiemetics, monitor urine output and vitals. Avoid routine antibiotics unless infection suspected.",
      next: "gallstoneSuspected",
    },

    gallstoneSuspected: {
      id: "gallstoneSuspected",
      type: "decision",
      title: "Gallstone cause likely?",
      details:
        "RUQ pain, raised ALT early, cholestatic LFTs, known gallstones. Arrange RUQ ultrasound.",
      yes: "biliarySepsis",
      no: "imagingPlan",
    },

    biliarySepsis: {
      id: "biliarySepsis",
      type: "decision",
      title: "Any biliary sepsis / cholangitis features?",
      details:
        "Fever/rigors, jaundice + sepsis, hypotension, confusion, RUQ tenderness.",
      yes: "cholangitisAction",
      no: "imagingPlan",
      tags: ["red-flag"],
    },

    cholangitisAction: {
      id: "cholangitisAction",
      type: "action",
      title: "Treat as cholangitis and escalate",
      details:
        "IV antibiotics + sepsis care. Discuss urgent biliary decompression/ERCP pathway with seniors/gastro/HPB.",
      tags: ["red-flag"],
      next: "imagingPlan",
    },

    imagingPlan: {
      id: "imagingPlan",
      type: "action",
      title: "Imaging plan",
      details:
        "RUQ ultrasound early if gallstones suspected. Cross-sectional imaging (CT/MRCP) depends on severity, uncertainty of diagnosis, or complications — follow local policy.",
      next: "nutrition",
    },

    nutrition: {
      id: "nutrition",
      type: "action",
      title: "Nutrition + ongoing care",
      details:
        "Start oral intake when tolerated. Consider enteral feeding if not tolerating. Prevent complications (VTE prophylaxis, electrolyte correction).",
      next: "escalationTriggers",
    },

    escalationTriggers: {
      id: "escalationTriggers",
      type: "action",
      title: "Escalate urgently if any of:",
      details:
        "Persistent hypotension, hypoxia, rising lactate, oliguria, worsening pain despite analgesia, or clinical deterioration.",
      tags: ["red-flag"],
    },
  },
};

