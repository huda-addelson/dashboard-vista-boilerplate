import { cn } from "@/lib/utils";

interface VistaLogoProps {
  className?: string;
}

export function VistaLogo({ className }: VistaLogoProps) {
  return (
    <svg viewBox="0 0 32 32" fill="none" className={cn("size-6", className)} aria-hidden="true">
      <path d="M4.5 6.5h5.2L16 21.1l6.3-14.6h5.2L18.35 27h-4.7L4.5 6.5Z" fill="currentColor" />
      <path d="M11.65 15.1h8.7L16 25.2l-4.35-10.1Z" fill="#2DD4BF" />
      <path d="M20.6 13.4h7" stroke="#2DD4BF" strokeWidth="1.8" strokeLinecap="round" />
      <circle cx="24.7" cy="8.1" r="2.15" fill="#2DD4BF" />
    </svg>
  );
}
