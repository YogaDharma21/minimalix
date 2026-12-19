import { cn } from "@workspace/ui/lib/utils";

export const LogoMark = ({ className }: { className?: string }) => (
  <svg
    aria-hidden="true"
    className={cn("size-5 shrink-0", className)}
    fill="currentColor"
    viewBox="0 0 64 64"
    xmlns="http://www.w3.org/2000/svg"
  >
    <rect height="10.5" rx="2" width="44" x="10" y="12" />
    <rect height="23" rx="2" width="10" x="10" y="29" />
    <rect height="14" rx="2" width="10" x="27" y="29" />
    <rect height="23" rx="2" width="10" x="44" y="29" />
  </svg>
);

export const Logo = ({ className }: { className?: string }) => (
  <span
    className={cn(
      "inline-flex items-center gap-2 text-lg font-semibold tracking-tight",
      className
    )}
  >
    <LogoMark />
    <span>Minimalix</span>
  </span>
);
