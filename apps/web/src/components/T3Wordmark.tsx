import type { SVGProps } from "react";

// fork(ch-iwi): draws the DV³ mark. TRADEMARK.md asks forks to replace T3's wordmark, and
// keeping upstream's name and file means every upstream use of it shows DV³.
export function T3Wordmark(props: SVGProps<SVGSVGElement>) {
  return (
    <svg
      {...props}
      viewBox="0 0 44 20"
      fill="none"
      stroke="currentColor"
      strokeWidth={3}
      strokeLinecap="round"
      strokeLinejoin="round"
      xmlns="http://www.w3.org/2000/svg"
    >
      <path d="M2 2v16h5a8 8 0 0 0 0-16zM19 2l6 16 6-16M36 2h5l-3 3.5a3 3 0 1 1-2.6 4.6" />
    </svg>
  );
}
