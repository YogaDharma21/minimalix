export type ProjectItem = {
  id: "minifocus" | "minicheck" | "minisub" | "minimemo";
  name: string;
  whisper: string;
  href: string;
};

export type SocialLink = {
  label: string;
  href: string;
};

export const products: ProjectItem[] = [
  {
    id: "minifocus",
    name: "MiniFocus",
    whisper: "Focus timer",
    href: "https://github.com/YogaDharma21/minifocus",
  },
  {
    id: "minicheck",
    name: "MiniCheck",
    whisper: "Checklists",
    href: "https://github.com/YogaDharma21/minicheck",
  },
  {
    id: "minisub",
    name: "MiniSub",
    whisper: "Subscriptions",
    href: "https://github.com/YogaDharma21/minisub",
  },
  {
    id: "minimemo",
    name: "MiniMemo",
    whisper: "Quick notes",
    href: "https://github.com/YogaDharma21/minimemo",
  },
];

export const socialLinks: SocialLink[] = [
  {
    label: "GitHub",
    href: "https://github.com/yogaDharma21/",
  },
  {
    label: "LinkedIn",
    href: "https://www.linkedin.com/in/ida-bagus-yoga-dharma-putra/",
  },
  {
    label: "Instagram",
    href: "https://www.instagram.com/yogadharmaputra_/",
  },
];
