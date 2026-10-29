import { clsx } from "clsx";
import Link from "next/link";
import type { ComponentProps } from "react";

type Variant = "primary" | "secondary" | "ghost";
type Size = "md" | "lg";

interface StyleProps {
  variant?: Variant;
  size?: Size;
}

// Heights keep every button at or above the 44px touch target.
const base =
  "inline-flex items-center justify-center gap-2 rounded-full font-medium whitespace-nowrap transition-colors duration-200 ease-out-expo disabled:cursor-not-allowed disabled:opacity-50 [&_svg]:size-[1.125em] [&_svg]:shrink-0";

const variants: Record<Variant, string> = {
  primary: "bg-accent text-surface hover:bg-accent-strong",
  secondary: "border border-line bg-surface text-ink hover:border-ink",
  ghost: "text-ink hover:bg-surface-alt",
};

const sizes: Record<Size, string> = {
  md: "h-11 px-5 text-sm",
  lg: "h-13 px-7 text-base",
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

/** Navigation styled as a button. Anything that changes the URL uses this, not <Button>. */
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
