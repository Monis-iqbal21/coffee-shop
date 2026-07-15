import type { SVGProps } from "react";

type IconProps = SVGProps<SVGSVGElement>;

const base = {
  viewBox: "0 0 24 24",
  fill: "none",
  stroke: "currentColor",
  strokeWidth: 1.75,
  strokeLinecap: "round" as const,
  strokeLinejoin: "round" as const,
};

export function InstagramIcon(props: IconProps) {
  return (
    <svg {...base} {...props}>
      <rect x="3" y="3" width="18" height="18" rx="5" />
      <circle cx="12" cy="12" r="4" />
      <circle cx="17.2" cy="6.8" r="0.6" fill="currentColor" stroke="none" />
    </svg>
  );
}

export function TwitterIcon(props: IconProps) {
  return (
    <svg {...base} {...props}>
      <path d="M4 4l7.5 9.6L4.4 20H7l5.2-5.4L16.5 20H20l-7.9-10.1L19.6 4H17l-4.7 4.9L8 4H4z" />
    </svg>
  );
}

export function FacebookIcon(props: IconProps) {
  return (
    <svg {...base} {...props}>
      <path d="M14 8.5h2.5V5H14c-2 0-3.5 1.6-3.5 3.5V11H8.5v3.5H10.5V21H14v-6.5h2.3l.5-3.5H14V9c0-.3.2-1 1-1z" />
    </svg>
  );
}

export function PinterestIcon(props: IconProps) {
  return (
    <svg {...base} {...props}>
      <circle cx="12" cy="12" r="9" />
      <path d="M9.5 19.5c.6-1.8 1.4-4.7 1.9-6.7M12 12c-.6-1 .1-3 1.8-3 1.3 0 2.2 1 2.2 2.4 0 1.8-1 3.6-2.6 3.6-.8 0-1.4-.6-1.6-1.2" />
    </svg>
  );
}
