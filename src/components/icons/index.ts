import { Mail, type LucideIcon } from "lucide-react";
import type { ComponentType, SVGProps } from "react";
import type { SocialIcon } from "@/content/types";
import { GitHubIcon } from "./GitHubIcon";
import { LinkedInIcon } from "./LinkedInIcon";
import { WhatsAppIcon } from "./WhatsAppIcon";

export { GitHubIcon, LinkedInIcon, WhatsAppIcon };

// Keyed by a content type, so adding a social fails to type-check until it has
// an icon.

// Lucide ships no brand marks, so the three logos are hand-inlined; `mail` is
// the lucide glyph.
export const socialIcons: Record<
  SocialIcon,
  ComponentType<SVGProps<SVGSVGElement>> | LucideIcon
> = {
  github: GitHubIcon,
  linkedin: LinkedInIcon,
  whatsapp: WhatsAppIcon,
  mail: Mail,
};
