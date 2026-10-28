import { site } from "@/content/site";

// Placeholder until Phase 7 (Home). Exists so `npm run dev` and `npm run build`
// have a route to render and the design tokens can be eyeballed.
export default function Home() {
  return (
    <main className="mx-auto flex w-full max-w-3xl flex-1 flex-col justify-center gap-6 px-6 py-section">
      <p className="text-sm tracking-widest text-ink-muted uppercase">
        Work in progress
      </p>
      <h1 className="font-display text-5xl leading-tight sm:text-7xl">
        {site.name}, <em className="text-accent">{site.role}</em>
      </h1>
      <p className="max-w-prose text-lg text-ink-muted">{site.description}</p>
    </main>
  );
}
