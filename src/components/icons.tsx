import type { SVGProps } from 'react';

export const Icons = {
  logo: (props: SVGProps<SVGSVGElement>) => (
    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" {...props}>
      <path d="M12 2L2 7l10 5 10-5-10-5zM2 17l10 5 10-5M2 12l10 5 10-5"/>
    </svg>
  ),
  bamboo: (props: React.SVGProps<SVGSVGElement>) => (
    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" {...props}>
      <path d="M6 22h12" />
      <path d="M6 18h12" />
      <path d="M6 14h12" />
      <path d="M10 22V5.5C10 4 9 3 8 3c-1 0-2 1-2 2.5V22" />
      <path d="M14 3.5c0-1-1-1.5-2-1.5s-2 .5-2 1.5V22" />
      <path d="M18 3c-1 0-2 1-2 2.5V22" />
    </svg>
  ),
};
