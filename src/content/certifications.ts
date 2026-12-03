import type { Certification, ImageAsset } from "./types";

// From the owner's CV, in its order, with the CV's own links. Titles are as
// printed on each certificate (the Google course was taken in Indonesian).
// Icons are drawn for this site in the style of the skill icons.
const icon = (file: string, alt: string): ImageAsset => ({
  src: `/images/certifications/${file}`,
  alt,
  width: 64,
  height: 64,
});

export const certifications: Certification[] = [
  {
    title: "Data Analytics",
    kind: "certificate",
    issuer: "Professional Academy",
    icon: icon("data-analytics.svg", "Bar chart on a screen"),
    url: "https://bit.ly/DataAnalyticsADM",
  },
  {
    title: "Data Analyst: Dasar-dasar Analitik Data: Data, Data di Mana-mana",
    kind: "certificate",
    issuer: "Google",
    icon: icon("data-analyst.svg", "Magnifying glass over a line chart"),
    url: "https://bit.ly/SertDataAnalystADM",
  },
  {
    title: "Data Scientist",
    kind: "certificate",
    issuer: "Professional Academy",
    icon: icon("data-scientist.svg", "Lab flask"),
    url: "https://bit.ly/SertDataScientistADM",
  },
  {
    title: "TOEFL PBT",
    kind: "test",
    issuer: "English proficiency test",
    detail: "Score 577",
    icon: icon("toefl.svg", "Globe with a speech bubble"),
    url: "https://bit.ly/PBT2023ADM",
  },
];
