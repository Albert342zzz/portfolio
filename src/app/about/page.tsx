import { AboutIntro } from "@/components/sections/AboutIntro";
import { Certifications } from "@/components/sections/Certifications";
import { ForThem } from "@/components/sections/ForThem";
import { PersonalInfo } from "@/components/sections/PersonalInfo";
import { ShowcaseBand } from "@/components/sections/ShowcaseBand";
import { SkillGroups } from "@/components/sections/SkillGroups";
import { StatsRow } from "@/components/sections/StatsRow";
import { WhatIDo } from "@/components/sections/WhatIDo";
import { JsonLd } from "@/components/ui/JsonLd";
import { aboutCopy } from "@/content/copy";
import { aboutJsonLd } from "@/lib/jsonld";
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
      <Certifications />
      <SkillGroups />
      <ShowcaseBand />
      <StatsRow />
      <WhatIDo />
      <ForThem />
      <JsonLd data={aboutJsonLd()} />
    </>
  );
}
