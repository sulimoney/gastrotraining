export const DEFAULT_LOCAL: Record<string, string> = {
  IV_STEROIDS_ASUC:
    "IV steroids per local guideline (e.g. hydrocortisone regimen used in your trust).",
  SBP_ANTIBIOTICS: "SBP antibiotics per local guideline.",
  VARICEAL_BUNDLE:
    "Variceal bundle per local guideline (vasoactive + antibiotics + endoscopy plan).",
  UGIB_PPI: "PPI regimen per local guideline.",
  ANTICOAG_REVERSAL: "Anticoagulation reversal per local guideline / haematology.",
};

export const LOCAL_KEYS = Object.keys(DEFAULT_LOCAL);

export const LOCAL_STORAGE_KEY = "gastro:local-guideline:v1";

