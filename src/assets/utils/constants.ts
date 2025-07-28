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
    href: "https://github.com/donaldjepheson",
    icon: Github,
    username: "donaldjepheson",
    highlighted: true,
  },
  {
    name: "X",
    href: "https://twitter.com/Ikram_Bagban",
    icon: Twitter,
    username: "@Donald_Jepheson",
    highlighted: true,
  },
  {
    name: "Email",
    href: "mailto:donaldjepheson@gmail.com",
    icon: Mail,
    username: "donaldjepheson@gmail.com",
    highlighted: false,
  },
  {
    name: "LinkedIn",
    href: "https://www.linkedin.com/in/ikram-bagban-254a57243/",
    icon: Linkedin,
    username: "donald-jepheson",
    highlighted: false,
  },
];
