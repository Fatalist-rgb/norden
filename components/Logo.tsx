export default function Logo({ light = false }: { light?: boolean }) {
  return (
    <span className={"logo" + (light ? " logo--light" : "")}>
      <svg className="logo__mark" viewBox="0 0 38 44" fill="none" aria-hidden="true">
        {/* shield */}
        <path
          d="M19 1 L37 7 V23 C37 33 29 40 19 43 C9 40 1 33 1 23 V7 Z"
          fill="#c8102e"
        />
        <path
          d="M19 1 L37 7 V23 C37 33 29 40 19 43 C9 40 1 33 1 23 V7 Z"
          stroke="#00205b"
          strokeWidth="1.5"
        />
        {/* north chevron / compass */}
        <path d="M19 11 L28 25 H10 Z" fill="#fff" />
        <path d="M19 17 L19 35" stroke="#fff" strokeWidth="2.4" strokeLinecap="round" />
        <circle cx="19" cy="33.5" r="2.4" fill="#fff" />
      </svg>
      <span className="logo__word">NORDEN</span>
    </span>
  );
}
