import {
  RiGithubLine,
  RiLinkedinBoxLine,
  RiMailLine,
  RiTwitterXLine,
} from "react-icons/ri";

import type { SocialLink } from "../types/social-links";

export const SOCIAL_LINKS: SocialLink[] = [
  {
    icon: RiLinkedinBoxLine,
    title: "LinkedIn",
    description: "heyitsgautham",
    href: "https://www.linkedin.com/in/heyitsgautham",
  },
  {
    icon: RiGithubLine,
    title: "GitHub",
    description: "heyitsgautham",
    href: "https://github.com/heyitsgautham",
  },
  {
    icon: RiTwitterXLine,
    title: "X",
    description: "@heyitsgauthams",
    href: "https://x.com/heyitsgauthams",
  },
  {
    icon: RiMailLine,
    title: "Email",
    description: "heyitsgautham@gmail.com",
    href: "mailto:heyitsgautham@gmail.com",
  },
];
