import Image from "next/image";
import logo from "@/app/assets/logo.png";
import { cn } from "@/lib/utils";
import { SITE_NAME } from "@/constants";

export default function Logo({ className }: { className?: string }) {
  return (
    <span className={cn("relative h-9 w-9 shrink-0", className)}>
      <Image
        src={logo}
        alt={`${SITE_NAME} logo`}
        fill
        sizes="36px"
        className="object-contain"
        priority
      />
    </span>
  );
}
