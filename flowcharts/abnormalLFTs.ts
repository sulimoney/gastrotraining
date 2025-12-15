import type { Flowchart } from "./types";

export const abnormalLFTs: Flowchart = {
  title: "Abnormal LFTs",
  lastUpdated: "2025-12-15",
  sources: ["Local hospital guideline / NICE-aligned (update as needed)"],
  scope: "Adults – acute hospital setting",
  exclusions: ["Pregnancy-specific LFT derangements", "Paediatrics"],
  order: [
    "start",
    "redFlags",
    "escalateNow",
    "pattern",
    "cholestatic",
    "cholestaticUSS",
    "obstructionLikely",
    "obstructionAction",
    "noObstruction",
    "hepatitic",
    "paracetamol",
    "viralAutoimmune",
    "syntheticFailure",
    "severeLiver",
    "plan",
  ],
  steps: {
    start: {
      id: "start",
      type: "action",
      title: "Abnormal LFTs: first pass",
      details:
        "Review symptoms (pain, fever, pruritus, weight loss), meds/toxins (incl. antibiotics, statins, herbals), alcohol, travel/viral risks. Check FBC/U&E/LFT/INR/albumin/CRP +/- glucose and lactate if unwell.",
      next: "redFlags",
    },

    redFlags: {
      id: "redFlags",
      type: "decision",
      title: "Any red flags?",
      details:
        "Sepsis, hypotension, confusion/encephalopathy, jaundice + fever, GI bleed, very abnormal INR, or rapidly rising LFTs.",
      yes: "escalateNow",
      no: "pattern",
      tags: ["red-flag"],
    },

    escalateNow: {
      id: "escalateNow",
      type: "action",
      title: "Escalate early",
      details:
        "Senior review. Treat sepsis if suspected. If encephalopathy or worsening INR, manage as severe liver disease/acute liver failure pathway per local policy.",
      next: "pattern",
      tags: ["red-flag"],
    },

    pattern: {
      id: "pattern",
      type: "decision",
      title: "Predominantly cholestatic pattern?",
      details:
        "Cholestatic = ALP/GGT >> ALT/AST. Hepatitic = ALT/AST predominant. Mixed is common.",
      yes: "cholestatic",
      no: "hepatitic",
    },

    cholestatic: {
      id: "cholestatic",
      type: "action",
      title: "Cholestatic workup",
      details:
        "Think obstruction vs intrahepatic cholestasis. Review meds. Arrange RUQ ultrasound first-line.",
      next: "cholestaticUSS",
    },

    cholestaticUSS: {
      id: "cholestaticUSS",
      type: "decision",
      title: "Ultrasound suggests obstruction / duct dilatation?",
      details:
        "CBD dilatation, stones, mass, or obstructive features.",
      yes: "obstructionLikely",
      no: "noObstruction",
    },

    obstructionLikely: {
      id: "obstructionLikely",
      type: "decision",
      title: "Any features of cholangitis?",
      details:
        "Fever/rigors, jaundice + sepsis, hypotension, confusion, RUQ tenderness.",
      yes: "obstructionAction",
      no: "obstructionAction",
      tags: ["red-flag"],
    },

    obstructionAction: {
      id: "obstructionAction",
      type: "action",
      title: "Manage likely obstruction",
      details:
        "Discuss gastro/HPB. Consider MRCP/CT depending on suspicion. If cholangitis suspected: antibiotics + urgent biliary decompression pathway.",
      next: "plan",
      tags: ["red-flag"],
    },

    noObstruction: {
      id: "noObstruction",
      type: "action",
      title: "No obstruction on ultrasound",
      details:
        "Consider intrahepatic causes: drugs, alcohol, PBC/PSC, viral hepatitis, infiltrative disease. Add appropriate serology/autoimmune tests per local guidance.",
      next: "plan",
    },

    hepatitic: {
      id: "hepatitic",
      type: "action",
      title: "Hepatitic workup",
      details:
        "Review drugs/toxins (incl. paracetamol), alcohol, viral risks. Consider hepatitis screen +/- autoimmune screen as indicated.",
      next: "paracetamol",
    },

    paracetamol: {
      id: "paracetamol",
      type: "decision",
      title: "Any paracetamol risk / uncertainty?",
      details:
        "Overdose history, unclear history, high-risk patient, or significant transaminitis with no clear cause.",
      yes: "viralAutoimmune",
      no: "viralAutoimmune",
      tags: ["red-flag"],
    },

    viralAutoimmune: {
      id: "viralAutoimmune",
      type: "action",
      title: "Send targeted tests",
      details:
        "Viral hepatitis screen if risk. Autoimmune screen if indicated. Consider haemolysis screen if isolated bilirubin rise. Interpret in clinical context.",
      next: "syntheticFailure",
    },

    syntheticFailure: {
      id: "syntheticFailure",
      type: "decision",
      title: "Synthetic failure / encephalopathy present?",
      details:
        "Rising INR, hypoglycaemia, confusion/asterixis, worsening jaundice with systemic illness.",
      yes: "severeLiver",
      no: "plan",
      tags: ["red-flag"],
    },

    severeLiver: {
      id: "severeLiver",
      type: "action",
      title: "Treat as severe liver disease",
      details:
        "Urgent senior review. Manage as acute liver failure / decompensated liver disease per local policy with early specialist input.",
      next: "plan",
      tags: ["red-flag"],
    },

    plan: {
      id: "plan",
      type: "action",
      title: "Document plan + safety-net",
      details:
        "Document suspected pattern/cause, tests ordered, escalation triggers, and follow-up plan. Repeat LFT/INR as clinically indicated.",
    },
  },
};

