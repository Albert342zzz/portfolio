import { clsx } from "clsx";
import Image from "next/image";
import type { CSSProperties } from "react";
import { clients } from "@/content/clients";
import { uiCopy } from "@/content/copy";
import { newTab } from "@/lib/links";

/**
 * The client logos in a row (home and about). Logos are exempt from the
 * text-contrast rule (WCAG 1.4.3 "logotypes"), and each carries its name as alt.
 * A linked logo opens the client's site in a new tab, so the portfolio stays
 * open; screen readers are told so, since nothing on screen says it.
 *
 * The logos run from a wide wordmark to a tall crest, so one shared width
 * would make the crest tower. Each gets the same area instead: width scales
 * with the square root of its aspect ratio (a square logo is 9rem, 11rem from
 * sm up, 10rem in the one-row layout so the row keeps room between logos).
 *
 * One column on phones and a 2x2 grid from sm, so four logos never leave one
 * alone on a row; from xl all of them in one row, each column as wide as its
 * logo, with wide gaps. Home and About share this exact layout and size.
 */
export function ClientLogoList({ className }: { className?: string }) {
  return (
    <ul
      className={clsx(
        "grid place-items-center gap-x-8 gap-y-10 sm:grid-cols-2",
        "xl:auto-cols-max xl:grid-flow-col xl:grid-cols-none xl:justify-evenly xl:gap-x-16",
        className,
      )}
    >
      {clients.map((client) => {
        const logo = (
          <Image
            src={client.logo.src}
            alt={client.logo.alt}
            width={client.logo.width}
            height={client.logo.height}
            sizes="320px"
            style={
              {
                "--logo-scale": Math.sqrt(
                  client.logo.width / client.logo.height,
                ).toFixed(3),
              } as CSSProperties
            }
            className="h-auto w-[calc(var(--logo-scale)*9rem)] max-w-full sm:w-[calc(var(--logo-scale)*11rem)] xl:w-[calc(var(--logo-scale)*10rem)]"
          />
        );
        return (
          <li key={client.name}>
            {client.url ? (
              <a href={client.url} {...newTab} className="block rounded-md">
                {logo}
                <span className="sr-only"> {uiCopy.opensInNewTab}</span>
              </a>
            ) : (
              logo
            )}
          </li>
        );
      })}
    </ul>
  );
}
