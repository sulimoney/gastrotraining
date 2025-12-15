import type { Flowchart } from "./types";
import { upperGiBleed } from "./upperGiBleed";
import { jaundice } from "./jaundice";
import { acutePancreatitis } from "./acutePancreatitis";
import { ascites } from "./ascites";
import { abnormalLFTs } from "./abnormalLFTs";
import { lowerGIBleed } from "./lowerGIBleed";
import { acuteSevereUC } from "./acuteSevereUC";

export type FlowchartEntry = {
  slug: string; // url path segment
  flowchart: Flowchart;
};

export const FLOWCHARTS: FlowchartEntry[] = [
  { slug: "upper-gi-bleed", flowchart: upperGiBleed },
  { slug: "jaundice", flowchart: jaundice },
  { slug: "acute-pancreatitis", flowchart: acutePancreatitis },
  { slug: "ascites", flowchart: ascites },
  { slug: "abnormal-lfts", flowchart: abnormalLFTs },
  { slug: "lower-gi-bleed", flowchart: lowerGIBleed },
  { slug: "acute-severe-uc", flowchart: acuteSevereUC },
];


