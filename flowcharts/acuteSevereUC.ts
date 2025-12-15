import type { Flowchart } from "./types";

export const acuteSevereUC: Flowchart = {
  title: "Acute severe ulcerative colitis",
  lastUpdated: "2025-12-15",
  sources: ["Local hospital IBD guideline / BSG-aligned (update as needed)"],
  scope: "Adults – acute hospital setting",
  exclusions: ["Crohn's colitis pathway", "Paediatrics", "Pregnancy (specialist input early)"],
  order: [
    "start",
    "meetsCriteria",
    "urgentActions",
    "baselineTests",
    "excludeInfection",
    "startIVSteroids",
    "supportiveCare",
    "deterioration",
    "day3Review",
    "rescueTherapy",
    "surgicalDiscuss",
    "escalationTriggers",
  ],
  steps: {
    start: {
      id: "start",
      type: "action",
      title: "Suspected acute severe UC (ASUC)",
      details:
        "Assess ABCDE, volume status, and stool frequency/blood. Check for abdominal tenderness/distension and systemic toxicity.",
      next: "meetsCriteria",
    },

    meetsCriteria: {
      id: "meetsCriteria",
      type: "decision",
      title: "Meets ASUC criteria?",
      details:
        "Use your local criteria (e.g., frequent bloody stools + systemic features). If unsure, treat as high risk and involve gastro early.",
      yes: "urgentActions",
      no: "urgentActions",
      tags: ["red-flag"],
    },

    urgentActions: {
      id: "urgentActions",
      type: "action",
      title: "Urgent actions (do early)",
      details:
        "Early gastro review. VTE prophylaxis unless contraindicated. Avoid NSAIDs and anti-motility agents. Keep a stool chart and daily review plan.",
      next: "baselineTests",
      tags: ["red-flag"],
    },

    baselineTests: {
      id: "baselineTests",
      type: "action",
      title: "Baseline tests",
      details:
        "Bloods: FBC/U&E/LFT/CRP, albumin, INR. Consider VBG/lactate if unwell. Daily labs often needed. Consider abdominal imaging if severe pain/distension.",
      next: "excludeInfection",
    },

    excludeInfection: {
      id: "excludeInfection",
      type: "action",
      title: "Exclude infection",
      details:
        "Send stool cultures incl. C. difficile per local policy before steroids if possible (do not delay urgent treatment if very unwell).",
      next: "startIVSteroids",
    },

    startIVSteroids: {
      id: "startIVSteroids",
      type: "action",
      title: "Start IV steroids (per local guideline)",
      details:
        "Start IV steroids once infection samples sent (or immediately if critically unwell). {{IV_STEROIDS_ASUC}} Document start time and planned day-3 review.",
      next: "supportiveCare",
      tags: ["red-flag"],
    },

    supportiveCare: {
      id: "supportiveCare",
      type: "action",
      title: "Supportive care",
      details:
        "Fluids/electrolytes, nutritional support, correct anaemia as indicated. Monitor stools, vitals, abdominal exam daily.",
      next: "deterioration",
    },

    deterioration: {
      id: "deterioration",
      type: "decision",
      title: "Any deterioration / toxic megacolon concern?",
      details:
        "Worsening pain/distension, tachycardia, fever, hypotension, rising lactate, peritonism, marked distension.",
      yes: "escalationTriggers",
      no: "day3Review",
      tags: ["red-flag"],
    },

    day3Review: {
      id: "day3Review",
      type: "action",
      title: "Day-3 review (critical decision point)",
      details:
        "Assess response to IV steroids using local criteria (stool frequency, CRP, clinical status). Decide continue vs escalate.",
      next: "rescueTherapy",
      tags: ["red-flag"],
    },

    rescueTherapy: {
      id: "rescueTherapy",
      type: "action",
      title: "If poor response: rescue therapy pathway",
      details:
        "Discuss with gastro urgently. Consider rescue therapy (e.g., biologic/calcineurin inhibitor) per local protocol and contraindications.",
      next: "surgicalDiscuss",
      tags: ["red-flag"],
    },

    surgicalDiscuss: {
      id: "surgicalDiscuss",
      type: "action",
      title: "Early surgical discussion if refractory / complications",
      details:
        "If not responding or if complications suspected, involve colorectal surgery early (do not wait until critically unwell).",
      next: "escalationTriggers",
      tags: ["red-flag"],
    },

    escalationTriggers: {
      id: "escalationTriggers",
      type: "action",
      title: "Escalate urgently if any of:",
      details:
        "Shock, peritonism, suspected toxic megacolon/perforation, rising lactate, or rapid clinical deterioration. Consider ICU and urgent surgical review.",
      tags: ["red-flag"],
    },
  },
};

