import { SecurityText } from "@/components/security-text";

export function CircledTerm({ text }: { text: string }) {
  return <span className="circled-term">
    <SecurityText text={text} />
    <svg aria-hidden="true" focusable="false" viewBox="0 0 260 50" preserveAspectRatio="none">
      <path d="M 177 5 C 135 1, 41 3, 13 15 C -16 32, 34 48, 119 47 C 195 47, 251 40, 255 27 C 260 14, 221 6, 164 4 C 147 3, 132 3, 119 4" pathLength="1" />
    </svg>
  </span>;
}
