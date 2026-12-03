import { serializeJsonLd } from "@/lib/jsonld";

/** A schema.org block (lib/jsonld.ts builds the data). Server-rendered only. */
export function JsonLd({ data }: { data: object }) {
  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: serializeJsonLd(data) }}
    />
  );
}
