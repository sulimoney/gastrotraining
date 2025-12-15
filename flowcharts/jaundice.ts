import type { Flowchart } from "./types";

export const jaundice: Flowchart = {
  title: "Jaundice",
  lastUpdated: "2025-12-15",
  sources: ["Local hospital guideline / NICE-aligned (update as needed)"],
  scope: "Adults – acute hospital setting",
  exclusions: ["Pregnancy-specific jaundice", "Paediatrics"],
  order: [
    "start",
    "redFlags",
    "escalateNow",
    "baselineTests",
    "pattern",
    "cholestaticBranch",
    "ductsDilated",
    "obstructionEscalate",
    "intrahepaticCholestasis",
    "hepatiticBranch",
    "syntheticFailure",
    "treatAsSevere",
    "supportivePlan",
  ],
  steps: {
    start: {
      id: "start",
      type: "action",
      title: "Jaundice: immediate assessment",
      details:
        "Vitals + sepsis screen. Focused history (pain, fever/rigors, weight loss, pruritus, pale stools/dark urine, alcohol, drugs incl. antibiotics/statins/herbals). Exam for RUQ tenderness, CLD signs, encephalopathy.",
      next: "redFlags",
    },

    redFlags: {
      id: "redFlags",
      type: "decision",
      title: "Any red flags?",
      details:
        "Sepsis/rigors, hypotension, confusion/encephalopathy, significant abdominal pain, GI bleed, or very abnormal INR.",
      yes: "escalateNow",
      no: "baselineTests",
      tags: ["red-flag"],
    },

    escalateNow: {
      id: "escalateNow",
      type: "action",
      title: "Escalate now",
      details:
        "Senior review early. Treat sepsis if suspected. If encephalopathy or poor synthetic function, manage as acute liver failure/acute decompensation per local pathway.",
      next: "baselineTests",
      tags: ["red-flag"],
    },

    baselineTests: {
      id: "baselineTests",
      type: "action",
      title: "Baseline investigations",
      details:
        "Bloods: FBC, U&E, LFTs, INR, albumin, CRP, +/- lipase. Consider hepatitis screen, autoimmune screen, and haemolysis screen depending on pattern/history. Urine dip if relevant.",
      next: "pattern",
    },

    pattern: {
      id: "pattern",
      type: "decision",
      title: "Pattern predominantly cholestatic?",
      details:
        "Cholestatic = ALP/GGT >> ALT/AST. Hepatitic = ALT/AST predominant. Mixed is common — use clinical context.",
      yes: "cholestaticBranch",
      no: "hepatiticBranch",
    },

    cholestaticBranch: {
      id: "cholestaticBranch",
      type: "action",
      title: "Cholestatic pathway",
      details:
        "Arrange RUQ ultrasound first-line. Review meds. If pruritus prominent, consider symptomatic relief per local guidance.",
      next: "ductsDilated",
    },

    ductsDilated: {
      id: "ductsDilated",
      type: "decision",
      title: "Ultrasound shows duct dilatation / obstruction?",
      details: "CBD dilatation, stones, mass, or obstructive features.",
      yes: "obstructionEscalate",
      no: "intrahepaticCholestasis",
    },

    obstructionEscalate: {
      id: "obstructionEscalate",
      type: "action",
      title: "Likely extrahepatic obstruction",
      details:
        "Discuss with gastro/HPB. Consider MRCP/CT depending on suspicion (stones vs malignancy). If cholangitis suspected, antibiotics + urgent biliary decompression pathway.",
    },

    intrahepaticCholestasis: {
      id: "intrahepaticCholestasis",
      type: "action",
      title: "No obstruction on ultrasound",
      details:
        "Consider intrahepatic cholestasis causes: drugs, alcoholic hepatitis, PBC/PSC, viral hepatitis, infiltrative disease. Add appropriate serology/autoimmune tests per local guideline and escalate if worsening synthetic function.",
    },

    hepatiticBranch: {
      id: "hepatiticBranch",
      type: "action",
      title: "Hepatitic pathway",
      details:
        "Review drugs/toxins (incl. paracetamol), alcohol, viral risk. Check INR/albumin and assess for encephalopathy. Send viral hepatitis screen +/- autoimmune screen as indicated.",
      next: "syntheticFailure",
    },

    syntheticFailure: {
      id: "syntheticFailure",
      type: "decision",
      title: "Synthetic failure or encephalopathy?",
      details:
        "INR rising, low albumin (context-dependent), hypoglycaemia, confusion/asterixis.",
      yes: "treatAsSevere",
      no: "supportivePlan",
    },

    treatAsSevere: {
      id: "treatAsSevere",
      type: "action",
      title: "Treat as severe liver disease",
      details:
        "Urgent senior review. Manage as acute liver failure / acute decompensation per local policy, including close monitoring and early specialist input.",
    },

    supportivePlan: {
      id: "supportivePlan",
      type: "action",
      title: "Supportive plan + follow-up",
      details:
        "Treat reversible causes, stop offending meds, safety-net deterioration. Document plan and ensure repeat LFT/INR if outpatient or if inpatient trend needed.",
    },
  },
};


