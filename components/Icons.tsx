type P = React.SVGProps<SVGSVGElement>;

export const Search = (p: P) => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" {...p}>
    <circle cx="11" cy="11" r="7" /><path d="M21 21l-4.3-4.3" />
  </svg>
);
export const Pin = (p: P) => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" {...p}>
    <path d="M12 21s7-6.4 7-11a7 7 0 1 0-14 0c0 4.6 7 11 7 11Z" /><circle cx="12" cy="10" r="2.6" />
  </svg>
);
export const Arrow = (p: P) => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" {...p}>
    <path d="M5 12h14M13 6l6 6-6 6" />
  </svg>
);
export const Globe = (p: P) => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" {...p}>
    <circle cx="12" cy="12" r="9" /><path d="M3 12h18M12 3c2.6 2.7 4 5.7 4 9s-1.4 6.3-4 9c-2.6-2.7-4-5.7-4-9s1.4-6.3 4-9Z" />
  </svg>
);
export const Instagram = (p: P) => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" {...p}>
    <rect x="3" y="3" width="18" height="18" rx="5" /><circle cx="12" cy="12" r="4" /><circle cx="17.4" cy="6.6" r="1.1" fill="currentColor" stroke="none" />
  </svg>
);
export const Facebook = (p: P) => (
  <svg viewBox="0 0 24 24" fill="currentColor" {...p}>
    <path d="M14 9V7c0-1 .3-1.5 1.6-1.5H17V2.2C16.5 2.1 15.4 2 14.5 2 12 2 10.4 3.5 10.4 6.3V9H8v3.3h2.4V22H14v-9.7h2.4L17 9h-3Z" />
  </svg>
);
export const XIcon = (p: P) => (
  <svg viewBox="0 0 24 24" fill="currentColor" {...p}>
    <path d="M17.5 3h3l-7 8 8.2 10h-6.4l-5-6.2L8 21H5l7.4-8.5L4.6 3H11l4.5 5.6L17.5 3Zm-1 16h1.6L8.1 4.6H6.4L16.5 19Z" />
  </svg>
);
export const YouTube = (p: P) => (
  <svg viewBox="0 0 24 24" fill="currentColor" {...p}>
    <path d="M22 12c0-2-.2-3.4-.4-4.2a2.7 2.7 0 0 0-1.9-1.9C18.4 5.5 12 5.5 12 5.5s-6.4 0-7.7.4a2.7 2.7 0 0 0-1.9 1.9C2.2 8.6 2 10 2 12s.2 3.4.4 4.2a2.7 2.7 0 0 0 1.9 1.9c1.3.4 7.7.4 7.7.4s6.4 0 7.7-.4a2.7 2.7 0 0 0 1.9-1.9c.2-.8.4-2.2.4-4.2ZM10 15V9l5.2 3L10 15Z" />
  </svg>
);
export const LinkedIn = (p: P) => (
  <svg viewBox="0 0 24 24" fill="currentColor" {...p}>
    <path d="M6.9 7.2A1.9 1.9 0 1 1 7 3.4a1.9 1.9 0 0 1-.1 3.8ZM5.2 8.6h3.4V21H5.2V8.6Zm5.4 0H14v1.7h.05c.5-.9 1.7-1.9 3.5-1.9 3.7 0 4.4 2.4 4.4 5.6V21h-3.4v-5.4c0-1.3 0-3-1.8-3s-2.1 1.4-2.1 2.9V21h-3.4V8.6Z" />
  </svg>
);
