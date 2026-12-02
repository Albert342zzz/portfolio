import { clsx } from "clsx";
import Image from "next/image";
import { clients } from "@/content/clients";
import { uiCopy } from "@/content/copy";
import { newTab } from "@/lib/links";

/**
 * The client logos in a row (home and about). Logos are exempt from the
 * text-contrast rule (WCAG 1.4.3 "logotypes"), and each carries its name as alt.
 * A linked logo opens the client's site in a new tab, so the portfolio stays
 * open; screen readers are told so, since nothing on screen says it.
 */
export function ClientLogoList({ className }: { className?: string }) {
  return (
    <ul
      className={clsx(
        "flex flex-wrap items-center justify-evenly gap-x-8 gap-y-10",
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
            sizes="256px"
            className="h-auto w-52 max-w-full sm:w-64"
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
