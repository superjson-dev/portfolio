import {
  Github,
  Linkedin,
  Twitter,
  Mail
} from "lucide-react";

export const NAV_ITEMS = [
  { id: "hero", label: "Home" },
  { id: "about", label: "About" },
  { id: "experience", label: "Experience" },
  { id: "projects", label: "Projects" },
  { id: "skills", label: "Skills" },
  { id: "contact", label: "Contact" },
];

export const SOCIAL_LINKS = [
  {
    name: "GitHub",
    href: "https://github.com/devcoder111",
    icon: Github,
    username: "jasonwei",
    highlighted: true,
  },
  {
    name: "Email",
    href: "rklp2023@gmail.com",
    icon: Mail,
    username: "rklp2023@gmail.com",
    highlighted: false,
  },
  // {
  //   name: "LinkedIn",
  //   href: "https://www.linkedin.com/in/ikram-bagban-254a57243/",
  //   icon: Linkedin,
  //   username: "jasonwei",
  //   highlighted: false,
  // },
];
