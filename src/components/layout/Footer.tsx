import { socialIcons } from "@/components/icons";
import { ButtonAnchor } from "@/components/ui/Button";
import { Container } from "@/components/ui/Container";
import { layoutCopy } from "@/content/copy";
import { site } from "@/content/site";
import { NavLink } from "./NavLink";

const labelClass =
  "text-sm font-medium tracking-widest text-ink-muted uppercase";

/**
 * Site footer and the `/#contact` target. Also repeats the main nav, which is
 * the mobile fallback when JS (and so the menu dialog) is unavailable.
 */
export function Footer() {
  const { footer } = layoutCopy;
  const [emailUser, emailDomain] = site.email.split("@");
  // Evaluated at build time for static pages, so server and client always agree.
  const year = new Date().getFullYear();

  return (
    <footer
      id="contact"
      aria-labelledby="contact-heading"
      className="border-t border-line bg-surface-alt"
    >
      <Container className="pt-section pb-10">
        <h2 id="contact-heading" className={labelClass}>
          {footer.heading}
        </h2>
        <a
          href={`mailto:${site.email}`}
          className="mt-4 inline-block text-2xl font-medium tracking-tight transition-colors hover:text-accent sm:text-title"
        >
          {/* <wbr> lets narrow screens break after the @ without copying a stray character. */}
          {emailUser}
          <wbr />@{emailDomain}
        </a>

        <div className="mt-16 grid gap-10 sm:grid-cols-3">
          <div>
            <h3 className={labelClass}>{footer.phone}</h3>
            <a
              href={`tel:+${site.phone.e164}`}
              className="mt-3 inline-block transition-colors hover:text-accent"
            >
              {site.phone.display}
            </a>
          </div>

          <div className="sm:col-span-2">
            <h3 className={labelClass}>{footer.socials}</h3>
            <ul className="mt-3 flex flex-wrap gap-2">
              {site.socials.map((social) => {
                const Icon = socialIcons[social.icon];
                return (
                  <li key={social.label}>
                    <ButtonAnchor href={social.href} variant="secondary">
                      <Icon aria-hidden />
                      {social.label}
                    </ButtonAnchor>
                  </li>
                );
              })}
            </ul>
          </div>
        </div>

        <div className="mt-16 flex flex-col-reverse gap-6 border-t border-line pt-8 text-sm text-ink-muted sm:flex-row sm:items-center sm:justify-between">
          <p>
            © {year} {site.name}. {footer.rights}
          </p>
          <nav aria-label={layoutCopy.footerNav}>
            <ul className="flex flex-wrap gap-x-6 gap-y-2">
              {site.nav.map((item) => (
                <li key={item.href}>
                  <NavLink
                    href={item.href}
                    className="transition-colors hover:text-ink aria-[current=page]:text-ink"
                  >
                    {item.label}
                  </NavLink>
                </li>
              ))}
            </ul>
          </nav>
        </div>
      </Container>
    </footer>
  );
}
