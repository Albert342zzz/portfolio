import { clsx } from "clsx";
import Link from "next/link";
import type { ComponentProps } from "react";

type Variant = "primary" | "dark" | "outline" | "secondary" | "ghost";
type Size = "md" | "lg" | "xl" | "icon";

interface StyleProps {
  variant?: Variant;
  size?: Size;
}

// Heights keep every button at or above the 44px touch target.
const base =
  "inline-flex items-center justify-center gap-2 rounded-full font-medium whitespace-nowrap transition duration-200 ease-out-expo disabled:cursor-not-allowed disabled:opacity-50 aria-disabled:cursor-not-allowed aria-disabled:opacity-40 [&_svg]:size-[1.125em] [&_svg]:shrink-0";

const variants: Record<Variant, string> = {
  primary: "bg-accent text-surface hover:bg-accent-strong",
  // The old site's hero button: near-black pill with a soft drop shadow, lifts on hover.
  dark: "bg-ink text-surface shadow-[0_13px_18px_-14px_rgb(0_0_0/0.45)] hover:-translate-y-0.5 hover:bg-ink/85",
  outline: "border border-ink text-ink hover:bg-ink hover:text-surface",
  secondary: "border border-line bg-surface text-ink hover:border-ink",
  ghost: "text-ink hover:bg-surface-alt",
};

const sizes: Record<Size, string> = {
  md: "h-11 px-5 text-sm",
  lg: "h-13 px-7 text-base",
  xl: "h-16 px-10 text-base",
  // Square, for icon-only buttons; text-lg sizes the svg (1.125em) to ~20px.
  // Icon-only buttons must carry an aria-label.
  icon: "size-11 text-lg",
};

// No tailwind-merge: `className` is for layout additions (margins, width),
// not for overriding the variant's own utilities.
function buttonClasses(
  { variant = "primary", size = "md" }: StyleProps,
  className?: string,
) {
  return clsx(base, variants[variant], sizes[size], className);
}

type ButtonProps = ComponentProps<"button"> & StyleProps;

/** A real <button> for in-page actions. Defaults to type="button" so it never submits by accident. */
export function Button({
  variant,
  size,
  className,
  type = "button",
  ...props
}: ButtonProps) {
  return (
    <button
      type={type}
      className={buttonClasses({ variant, size }, className)}
      {...props}
    />
  );
}

type ButtonLinkProps = ComponentProps<typeof Link> & StyleProps;

/** Route navigation styled as a button. Anything that changes the URL uses this, not <Button>. */
export function ButtonLink({
  variant,
  size,
  className,
  ...props
}: ButtonLinkProps) {
  return (
    <Link className={buttonClasses({ variant, size }, className)} {...props} />
  );
}

type ButtonAnchorProps = ComponentProps<"a"> & StyleProps & { href: string };

/**
 * A plain <a> styled as a button, for hrefs that are not app routes: mailto:,
 * tel:, and external sites. next/link is only for navigating between routes.
 */
export function ButtonAnchor({
  variant,
  size,
  className,
  children,
  ...props
}: ButtonAnchorProps) {
  return (
    <a className={buttonClasses({ variant, size }, className)} {...props}>
      {children}
    </a>
  );
}
