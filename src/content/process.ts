import type { ImageAsset, ProcessStep } from "./types";

// "How I Do" on the About page: how a feature usually goes, in order. Written
// from the owner's CV (requirements with clients and backend, designs into
// responsive screens, API integration with backend and vendors, testing with
// QA and improving after release). Icons drawn for this site, skills style.
const icon = (file: string, alt: string): ImageAsset => ({
  src: `/images/process/${file}`,
  alt,
  width: 64,
  height: 64,
});

export const processSteps: ProcessStep[] = [
  {
    title: "Understand",
    description:
      "I pin down what's needed with you and the backend team before any code gets written.",
    icon: icon("understand.svg", "Two speech bubbles"),
  },
  {
    title: "Build",
    description:
      "I turn the designs into responsive screens, in Flutter for mobile or Next.js for the web.",
    icon: icon("build.svg", "A web page and a phone screen"),
  },
  {
    title: "Connect",
    description:
      "I wire the screens to the APIs and agree on the details with backend engineers and vendors.",
    icon: icon("connect.svg", "A plug going into a socket"),
  },
  {
    title: "Test & ship",
    description:
      "I test with QA, fix what comes up, and keep improving it after it goes live.",
    icon: icon("test-ship.svg", "A rocket with a check mark"),
  },
];
