import type { Flowchart } from "./types";

export const upperGiBleed: Flowchart = {
  title: "Upper GI bleed",
  lastUpdated: "2025-12-15",
  sources: ["Local hospital guideline / BSG-aligned (update as needed)"],
  scope: "Adults – acute hospital setting",
  exclusions: ["Pregnancy", "Paediatrics", "Known oesophageal/gastric surgery altering anatomy"],
  order: [
    "start",
    "unstable",
    "resus",
    "risk",
    "varicealSuspicion",
    "varicealBundle",
    "nonVaricealBundle",
    "anticoag",
    "anticoagAction",
    "scopePlan",
    "escalationTriggers",
  ],
  steps: {
    start: {
      id: "start",
      type: "action",
      title: "Suspected upper GI bleed",
      details:
        "ABCDE. Two large-bore IVs. Bloods: FBC/U&E/LFT/INR + lactate. G&S/crossmatch. Consider catheter + strict obs.",
      next: "unstable",
    },

    unstable: {
      id: "unstable",
      type: "decision",
      title: "Haemodynamically unstable or active bleeding?",
      details:
        "Hypotension/tachycardia, syncope, ongoing haematemesis, massive melaena, poor perfusion, rising lactate.",
      yes: "resus",
      no: "risk",
      tags: ["red-flag"],
    },

    resus: {
      id: "resus",
      type: "action",
      title: "Resuscitate + escalate early",
      details:
        "Senior review early. Consider major haemorrhage protocol if severe. Give blood products as clinically indicated. Keep NBM. Aim to stabilise for endoscopy.",
      next: "risk",
      tags: ["red-flag"],
    },

    risk: {
      id: "risk",
      type: "action",
      title: "Initial risk stratification + prep",
      details:
        "Review comorbidities, meds (anticoagulants/antiplatelets/NSAIDs), prior liver disease/varices. Ensure IV access, monitoring, and documentation of bleed severity.",
      next: "varicealSuspicion",
    },

    varicealSuspicion: {
      id: "varicealSuspicion",
      type: "decision",
      title: "Likely variceal bleed?",
      details:
        "Known cirrhosis/varices, portal HTN, stigmata of CLD, thrombocytopenia/splenomegaly, large-volume haematemesis.",
      yes: "varicealBundle",
      no: "nonVaricealBundle",
    },

    varicealBundle: {
      id: "varicealBundle",
      type: "action",
      title: "Variceal bundle (start immediately)",
      details:
        "Start vasoactive therapy + IV antibiotics per local guideline. Arrange urgent endoscopy with gastro. Escalate if ongoing haemodynamic instability.",
      next: "anticoag",
    },

    nonVaricealBundle: {
      id: "nonVaricealBundle",
      type: "action",
      title: "Non-variceal bundle",
      details:
        "Start PPI per local guideline. Plan endoscopy timing. Treat contributing factors (e.g. NSAIDs). Escalate if deterioration.",
      next: "anticoag",
    },

    anticoag: {
      id: "anticoag",
      type: "decision",
      title: "On anticoagulation / antiplatelet therapy?",
      details:
        "Warfarin, DOAC, heparin, dual antiplatelet therapy, etc.",
      yes: "anticoagAction",
      no: "scopePlan",
    },

    anticoagAction: {
      id: "anticoagAction",
      type: "action",
      title: "Anticoagulation plan (follow local reversal guidance)",
      details:
        "Hold/reverse when indicated based on severity and thrombotic risk. Involve seniors/haematology early if major bleed or high-risk indication.",
      next: "scopePlan",
    },

    scopePlan: {
      id: "scopePlan",
      type: "action",
      title: "Endoscopy plan + documentation",
      details:
        "Document suspected cause, haemodynamic status, blood products given, anticoag status, and escalation plan. Arrange appropriate endoscopy urgency with gastro.",
      next: "escalationTriggers",
    },

    escalationTriggers: {
      id: "escalationTriggers",
      type: "action",
      title: "Escalate urgently if any of:",
      details:
        "Persistent instability despite resus, ongoing large-volume bleeding, rising lactate, worsening mental status, or concern for airway protection/ICU need.",
      tags: ["red-flag"],
    },
  },
};
