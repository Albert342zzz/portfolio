import { AboutIntro } from "@/components/sections/AboutIntro";
import { ClientLogos } from "@/components/sections/ClientLogos";
import { PersonalInfo } from "@/components/sections/PersonalInfo";
import { ShowcaseBand } from "@/components/sections/ShowcaseBand";
import { SkillGroups } from "@/components/sections/SkillGroups";
import { StatsRow } from "@/components/sections/StatsRow";
import { WhatIDo } from "@/components/sections/WhatIDo";
import { aboutCopy } from "@/content/copy";
import { pageMetadata } from "@/lib/metadata";

export const metadata = pageMetadata({
  title: aboutCopy.title,
  description: aboutCopy.metaDescription,
  path: "/about",
});

export default function AboutPage() {
  return (
    <>
      <AboutIntro />
      <PersonalInfo />
      <SkillGroups />
      <ShowcaseBand />
      <StatsRow />
      <WhatIDo />
      <ClientLogos />
    </>
  );
}
