import { cn } from "@/lib/utils";

export default function CoffeeBeanIcon({ className }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 60 100"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={cn("h-10 w-6", className)}
    >
      <path
        d="M30 2C13 2 2 24 2 50C2 76 13 98 30 98C47 98 58 76 58 50C58 24 47 2 30 2Z"
        fill="currentColor"
      />
      <path
        d="M30 6C22 20 20 38 30 50C40 62 38 80 30 94"
        stroke="rgba(39,17,8,0.55)"
        strokeWidth="4"
        strokeLinecap="round"
      />
    </svg>
  );
}
