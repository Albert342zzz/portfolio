import { Mail, Phone } from "lucide-react";
import { LinkedInIcon, socialIcons } from "@/components/icons";
import { Container } from "@/components/ui/Container";
import { layoutCopy, uiCopy } from "@/content/copy";
import { site } from "@/content/site";
import { newTab, opensInNewTab } from "@/lib/links";
import { navItems } from "@/lib/nav";
import { NavLink } from "./NavLink";

const linkClass = "transition-colors hover:text-surface";

/**
 * Site footer and the `/#contact` target, after the old dark copyright bar:
 * copyright left; social icons and an email · phone · LinkedIn line right. The
 * small nav under the copyright is new: it is the mobile fallback when JS (and
 * so the menu dialog) is unavailable. Focus rings switch to white here, since
 * the accent ring is too dark on this background.
 */
export function Footer() {
  const { footer } = layoutCopy;
  const [emailUser, emailDomain] = site.email.split("@");
  const linkedIn = site.socials.find((social) => social.icon === "linkedin");
  // Evaluated at build time for static pages, so server and client always agree.
  const year = new Date().getFullYear();

  return (
    <footer
      id="contact"
      aria-labelledby="contact-heading"
      className="border-t-[5px] border-surface/15 bg-night text-sm text-surface/65 [&_a:focus-visible]:outline-surface"
    >
      <h2 id="contact-heading" className="sr-only">
        {footer.heading}
      </h2>
      <Container className="flex flex-col items-center gap-8 py-10 text-center md:flex-row md:items-start md:justify-between md:text-left">
        <div>
          <p>
            © {year} {site.name}. {footer.rights}
          </p>
          <nav aria-label={layoutCopy.footerNav} className="mt-3">
            <ul className="flex flex-wrap justify-center gap-x-5 gap-y-2 md:justify-start">
              {navItems.map((item) => (
                <li key={item.href}>
                  <NavLink
                    href={item.href}
                    childPaths={item.childPaths}
                    className={`${linkClass} aria-[current]:text-surface`}
                  >
                    {item.label}
                  </NavLink>
                </li>
              ))}
            </ul>
          </nav>
        </div>

        <div className="flex flex-col items-center gap-3 md:items-end">
          <ul aria-label={footer.socials} className="-mr-2 flex">
            {site.socials.map((social) => {
              const Icon = socialIcons[social.icon];
              const external = opensInNewTab(social.href);
              return (
                <li key={social.label}>
                  <a
                    href={social.href}
                    {...(external && newTab)}
                    aria-label={
                      external
                        ? `${social.label} ${uiCopy.opensInNewTab}`
                        : social.label
                    }
                    className="grid size-10 place-items-center rounded-full transition-colors hover:bg-surface/10 hover:text-surface"
                  >
                    <Icon aria-hidden className="size-4" />
                  </a>
                </li>
              );
            })}
          </ul>
          <address className="flex flex-wrap items-center justify-center gap-x-3 gap-y-1 not-italic md:justify-end">
            <a
              href={`mailto:${site.email}`}
              className={`${linkClass} inline-flex items-center gap-1.5`}
            >
              <Mail aria-hidden className="size-4 shrink-0" />
              {/* <wbr> lets narrow screens break after the @ without copying a stray character. */}
              <span>
                {emailUser}
                <wbr />@{emailDomain}
              </span>
            </a>
            <span aria-hidden className="hidden lg:inline">
              ·
            </span>
            <a
              href={`tel:+${site.phone.e164}`}
              className={`${linkClass} inline-flex items-center gap-1.5`}
            >
              <Phone aria-hidden className="size-4 shrink-0" />
              {site.phone.international}
            </a>
            {linkedIn && (
              <>
                <span aria-hidden className="hidden lg:inline">
                  ·
                </span>
                <a
                  href={linkedIn.href}
                  {...newTab}
                  className={`${linkClass} inline-flex items-center gap-1.5`}
                >
                  <LinkedInIcon aria-hidden className="size-4 shrink-0" />
                  {/* Visible text is just the name; the network goes to screen readers. */}
                  <span className="sr-only">{linkedIn.label}: </span>
                  {site.name}
                  <span className="sr-only"> {uiCopy.opensInNewTab}</span>
                </a>
              </>
            )}
          </address>
        </div>
      </Container>
    </footer>
  );
}
