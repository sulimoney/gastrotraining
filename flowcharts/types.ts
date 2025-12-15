export type Step =
  | {
      id: string;
      type: "action";
      title: string;
      details: string;
      next?: string;
      tags?: string[];
    }
  | {
      id: string;
      type: "decision";
      title: string;
      details: string;
      yes: string;
      no: string;
      tags?: string[];
    };

export type Steps = Record<string, Step>;

export type Flowchart = {
  title: string;
  lastUpdated: string; // e.g. "2025-12-15"
  sources?: string[];
  steps: Steps;
  order?: string[]; // optional display order for "Full view"
  scope?: string; // e.g. "Adults (non-pregnant) – acute hospital setting"
  exclusions?: string[]; // e.g. ["Pregnancy", "Paediatrics"]
};

