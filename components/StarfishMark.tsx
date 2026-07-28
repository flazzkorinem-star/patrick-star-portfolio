type StarfishMarkProps = {
  className?: string;
  labelled?: boolean;
};

export function StarfishMark({ className = "", labelled = false }: StarfishMarkProps) {
  return (
    <svg
      className={className}
      viewBox="0 0 320 320"
      role={labelled ? "img" : undefined}
      aria-label={labelled ? "原创粉色海星吉祥物" : undefined}
      aria-hidden={labelled ? undefined : true}
    >
      <path
        d="M158 20c18 0 25 69 37 77 13 8 78-21 87-5 9 16-52 54-54 69-2 15 53 63 41 77-12 14-70-32-85-27-15 5-36 78-54 75-18-3-12-79-22-88-11-10-85 12-91-5-6-17 64-43 72-56 8-13-9-86 9-91 18-5 42 67 55 71 14 4 64-54 80-46 16 8-28 70-24 84 4 14 77 33 75 51-2 18-77 9-88 20-11 11-3 87-21 89-18 2-33-73-46-80-13-7-83 24-92 8-9-16 57-54 55-69-2-15-64-54-55-70 9-16 75 13 88 5 12-8 19-77 37-77Z"
        fill="currentColor"
        stroke="var(--ink)"
        strokeWidth="6"
        strokeLinejoin="round"
      />
      <ellipse cx="139" cy="139" rx="11" ry="18" fill="var(--paper)" stroke="var(--ink)" strokeWidth="5" />
      <ellipse cx="181" cy="139" rx="11" ry="18" fill="var(--paper)" stroke="var(--ink)" strokeWidth="5" />
      <circle cx="142" cy="145" r="4" fill="var(--ink)" />
      <circle cx="178" cy="145" r="4" fill="var(--ink)" />
      <path d="M143 177c11 8 23 8 34 0" fill="none" stroke="var(--ink)" strokeWidth="6" strokeLinecap="round" />
      <g fill="var(--pink-deep)" opacity=".65">
        <circle cx="109" cy="118" r="5" />
        <circle cx="210" cy="176" r="6" />
        <circle cx="151" cy="226" r="4" />
        <circle cx="94" cy="179" r="4" />
      </g>
    </svg>
  );
}
