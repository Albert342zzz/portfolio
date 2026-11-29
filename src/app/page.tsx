import { ClientLogos } from "@/components/sections/ClientLogos";
import { FeaturedProjects } from "@/components/sections/FeaturedProjects";
import { Hero } from "@/components/sections/Hero";
import { Intro } from "@/components/sections/Intro";
import { ServicesGrid } from "@/components/sections/ServicesGrid";
import { ShowcaseBand } from "@/components/sections/ShowcaseBand";
import { StatsRow } from "@/components/sections/StatsRow";
import { Testimonials } from "@/components/sections/Testimonials";
import { site } from "@/content/site";
import { pageMetadata } from "@/lib/metadata";

// No title: the home page uses the root layout's default ("Albert David · Full Stack Developer").
export const metadata = pageMetadata({
  description: site.description,
  path: "/",
});

export default function HomePage() {
  return (
    <>
      <Hero />
      <Intro />
      <ShowcaseBand />
      <StatsRow />
      <Testimonials />
      <FeaturedProjects />
      <ServicesGrid />
      <ClientLogos />
    </>
  );
}
