import type { SVGProps } from 'react';

export function AiMark({ size = 40, ...props }: SVGProps<SVGSVGElement> & { size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 48 48" fill="none" role="img" aria-label="AI and ML mark" {...props}>
      <path d="M24 5.5 39.5 14.25v19.5L24 42.5 8.5 33.75v-19.5L24 5.5Z" stroke="currentColor" strokeWidth="1.5"/>
      <path d="M17 18.5h14M17 29.5h14M19.5 18.5v11m9-11v11" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round"/>
      <circle cx="13" cy="18.5" r="2" fill="currentColor"/><circle cx="35" cy="18.5" r="2" fill="currentColor"/>
      <circle cx="13" cy="29.5" r="2" fill="currentColor"/><circle cx="35" cy="29.5" r="2" fill="currentColor"/>
      <circle cx="24" cy="10.5" r="1.7" fill="currentColor"/><circle cx="24" cy="37.5" r="1.7" fill="currentColor"/>
    </svg>
  );
}
