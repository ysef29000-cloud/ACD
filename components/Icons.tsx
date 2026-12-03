export function ArrowIcon({ className = "" }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 24 24" width="18" height="18" fill="none" aria-hidden="true">
      <path d="M5 12h14M13 6l6 6-6 6" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

// The circular "restart" arrow, taken from the C in the ACD logo.
export function RestartIcon({ className = "" }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 40 40" width="40" height="40" fill="none" aria-hidden="true">
      <path
        d="M27 13V11a7 7 0 0 0-14 0v18a7 7 0 0 0 13.6 2.2"
        stroke="currentColor"
        strokeWidth="4.5"
        strokeLinecap="butt"
      />
      <path d="M22.5 29.5 27.2 23l4.6 6.5z" fill="currentColor" />
    </svg>
  );
}
