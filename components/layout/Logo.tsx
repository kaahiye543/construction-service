import Image from "next/image";
import Link from "next/link";
import { company } from "@/lib/site";

type LogoProps = {
  className?: string;
  priority?: boolean;
  onNavigate?: () => void;
};

export function Logo({ className = "", priority = false, onNavigate }: LogoProps) {
  return (
    <Link
      href="/"
      onClick={onNavigate}
      aria-label={`${company.shortName} — home`}
      className={`inline-flex shrink-0 items-center rounded-md py-1 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand focus-visible:ring-offset-2 ${className}`}
    >
      <Image
        src={company.logo.src}
        alt={company.logo.alt}
        width={company.logo.width}
        height={company.logo.height}
        priority={priority}
        sizes="(max-width: 640px) 160px, 220px"
        className="h-8 w-auto max-w-[min(100%,200px)] object-contain object-left sm:h-10 sm:max-w-[220px]"
      />
    </Link>
  );
}