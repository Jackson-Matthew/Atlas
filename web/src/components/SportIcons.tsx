import type { ComponentProps } from "react";

export function RopeClimber(props: ComponentProps<"svg">) {
  return (
    <svg viewBox="0 0 24 24" fill="none" {...props}>
      <g stroke="currentColor" strokeLinecap="round" strokeLinejoin="round">
        <path
          strokeWidth="2.1"
          d="M12.6 7.8 L16.4 2.2 M10.4 7.6 L6.4 9 L4.2 5.8"
        />
        <path
          strokeWidth="2.3"
          d="M10.6 14.6 L7.2 21.6 M11 14.7 L16 12.6 L17.2 17"
        />
        <path
          strokeWidth="0.8"
          strokeLinecap="butt"
          d="M20.4 0.5 C19.4 5 17.4 9 14.6 10.8 M13.2 16.4 V23.6"
        />
      </g>
      <path fill="currentColor" d="M10.2 6.6 H12.8 L13.6 8 V12.3 H9.4 V7.2 Z" />
      <path fill="currentColor" d="M9.5 13.1 H13.4 L12.6 15.4 L9.6 15.4 Z" />
      <circle cx="11.1" cy="4.2" r="1.8" fill="currentColor" />
    </svg>
  );
}

export function TennisPlayer(props: ComponentProps<"svg">) {
  return (
    <svg viewBox="0 0 24 24" fill="none" {...props}>
      <g stroke="currentColor" strokeLinecap="round" strokeLinejoin="round">
        <ellipse
          cx="8.7"
          cy="2.9"
          rx="1.9"
          ry="2.4"
          strokeWidth="0.9"
          transform="rotate(25 8.7 2.9)"
        />
        <path strokeWidth="1.1" d="M7.6 5.1 L5.8 8.4" />
        <path
          strokeWidth="1.8"
          d="M5.8 8.5 L8.2 10.5 L12 9.7 M13.8 9.6 L17.2 8.1 L18.2 5.7"
        />
        <path
          strokeWidth="2"
          d="M12.3 16 L10.5 22.6 M14.7 16 L15.9 19.2 L15 22.6"
        />
        <path
          strokeWidth="1.2"
          fill="currentColor"
          d="M11.3 9.8 L14.4 9.4 L15.1 16.2 L11.9 16.2 Z"
        />
      </g>
      <circle cx="12.3" cy="6.4" r="1.9" fill="currentColor" />
      <circle cx="17.2" cy="2.8" r="0.9" fill="currentColor" />
    </svg>
  );
}