import incotermsData from "./incoterms.json";
import rateData from "./rate.json";
import htsData from "./hts.json";

export interface IncotermRule {
  code: string;
  name: string;
  scope: "sea" | "any";
  mainBy: "Buyer" | "Seller";
  importBy: "Buyer" | "Seller";
  ins: string;
  risk: string;
  deliv: string;
  text: string;
  typical: string;
  fit: string;
  popularity: number;
}

export const incoterms = {
  ...incotermsData,
  rules: incotermsData.rules as IncotermRule[],
};
export const rate = rateData;
export const hts = htsData;
