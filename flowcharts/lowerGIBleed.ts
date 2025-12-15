import type { Flowchart } from "./types";

export const lowerGIBleed: Flowchart = {
  title: "Lower GI bleed",
  lastUpdated: "2025-12-15",
  sources: ["Local hospital guideline / BSG-aligned (update as needed)"],
  scope: "Adults – acute hospital setting",
  exclusions: ["Pregnancy", "Paediatrics"],
  order: [
    "start",
    "unstable",
    "resus",
    "upperSource",
    "upperManage",
    "risk",
    "anticoag",
    "anticoagAction",
    "investigation",
    "ctAngio",
    "colonoscopyPlan",
    "dischargeConsider",
    "escalationTriggers",
  ],
  steps: {
    start: {
      id: "start",
      type: "action",
      title: "Suspected lower GI bleed",
      details:
        "ABCDE. Assess haemodynamic status. IV access x2, bloods (FBC/U&E/LFT/INR), group & save/crossmatch. Document bleed severity.",
      next: "unstable",
    },

    unstable: {
      id: "unstable",
      type: "decision",
      title: "Haemodynamically unstable or ongoing large-volume bleeding?",
      details:
        "Hypotension, tachycardia, syncope, ongoing brisk PR bleed, rising lactate.",
      yes: "resus",
      no: "upperSource",
      tags: ["red-flag"],
    },

    resus: {
      id: "resus",
      type: "action",
      title: "Resuscitate + escalate early",
      details:
        "Senior review early. Blood products as indicated. Consider major haemorrhage protocol if severe. Keep NBM.",
      next: "upperSource",
      tags: ["red-flag"],
    },

    upperSource: {
      id: "upperSource",
      type: "decision",
      title: "Could this still be an upper GI bleed?",
      details:
        "Melaena, haemodynamic instability disproportionate to PR bleed, urea rise, haematemesis history.",
      yes: "upperManage",
      no: "risk",
    },

    upperManage: {
      id: "upperManage",
      type: "action",
      title: "Manage as possible upper GI bleed",
      details:
        "Start PPI ± variceal measures if indicated and discuss urgent OGD with gastro.",
      next: "risk",
    },

    risk: {
      id: "risk",
      type: "action",
      title: "Risk stratification",
      details:
        "Assess comorbidities, baseline Hb, ongoing bleeding, cardiovascular disease, and frailty. Document clearly.",
      next: "anticoag",
    },

    anticoag: {
      id: "anticoag",
      type: "decision",
      title: "On anticoagulant or antiplatelet therapy?",
      details:
        "Warfarin, DOACs, heparin, dual antiplatelet therapy.",
      yes: "anticoagAction",
      no: "investigation",
    },

    anticoagAction: {
      id: "anticoagAction",
      type: "action",
      title: "Anticoagulation plan",
      details:
        "Hold/reverse if indicated based on bleed severity and thrombotic risk. Involve seniors/haematology early for major bleeds.",
      next: "investigation",
    },

    investigation: {
      id: "investigation",
      type: "decision",
      title: "Ongoing bleeding or high-risk features?",
      details:
        "Recurrent bleeding, Hb drop, haemodynamic instability, significant comorbidity.",
      yes: "ctAngio",
      no: "colonoscopyPlan",
    },

    ctAngio: {
      id: "ctAngio",
      type: "action",
      title: "Urgent CT angiography",
      details:
        "Arrange CT angiography to localise active bleeding. Discuss with radiology and gastro/surgery depending on findings.",
      next: "escalationTriggers",
      tags: ["red-flag"],
    },

    colonoscopyPlan: {
      id: "colonoscopyPlan",
      type: "action",
      title: "Colonoscopy planning",
      details:
        "If stable, plan inpatient or urgent outpatient colonoscopy depending on severity and recurrence.",
      next: "dischargeConsider",
    },

    dischargeConsider: {
      id: "dischargeConsider",
      type: "action",
      title: "Consider discharge if low risk",
      details:
        "If bleeding settled, stable Hb, no significant comorbidities, and clear follow-up arranged.",
      next: "escalationTriggers",
    },

    escalationTriggers: {
      id: "escalationTriggers",
      type: "action",
      title: "Escalate urgently if any of:",
      details:
        "Recurrent haemodynamic instability, ongoing bleeding, rising lactate, or concern for ICU/surgical intervention.",
      tags: ["red-flag"],
    },
  },
};

