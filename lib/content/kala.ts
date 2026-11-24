/**
 * Copy for the long-scroll layout.
 *
 * Facts still come from `site.ts` and `portfolio-data.ts`; this module only
 * holds the framing the new page leads with, plus the engagement cards,
 * which used to be local constants inside the Ops section component.
 *
 * NO EM OR EN DASHES anywhere in here. They were stripped from every
 * shipped string once already and the rule stands for new copy.
 */
import { CLIENT_LABELS } from "@/lib/content/site";

/** Single-page anchors. The order is the scroll order. */
export const NAV = [
  { label: "Engagements", href: "#engagements" },
  { label: "Disclosure", href: "#disclosure" },
  { label: "Capability", href: "#capability" },
  { label: "Builds", href: "#builds" },
  { label: "Contact", href: "#contact" },
] as const;

/**
 * A statement is plain text with one closing phrase carried by the accent.
 * Kept as two fields rather than markup so the word-reveal can split both
 * halves into spans without parsing HTML.
 */
export type Statement = { lead: string; mark: string };

export const HERO_SAY = "I am an offensive security engineer.";

export const HERO_LEFT: Statement = {
  lead: "Red team work that ends in",
  mark: "proof, not a scan report.",
};

export const HERO_RIGHT: Statement = {
  lead: "I find the way in, then build the tooling that",
  mark: "catches it next time.",
};

export const HERO_LINKS = [
  { label: "See the engagements", href: "#engagements" },
  { label: "Read the disclosure", href: "#disclosure" },
  { label: "Start a conversation", href: "#contact" },
  { label: "Writing", href: "#writing" },
] as const;

export type Engagement = {
  index: string;
  client: string;
  title: string;
  body: string;
  /** The one checkable line each card ends on. */
  anchor: string;
};

/**
 * Client labels are indexed from CLIENT_LABELS so this list and anything
 * else naming a client cannot disagree about who they are.
 */
export const ENGAGEMENTS: Engagement[] = [
  {
    index: "01",
    client: CLIENT_LABELS[0],
    title: "Internal red team, assumed breach.",
    body: "Mapped attack paths across the internal network. Custom payloads walked past CrowdStrike, then domain controller weaknesses gave complete access.",
    anchor: "Domain admin. No production service disrupted.",
  },
  {
    index: "02",
    client: CLIENT_LABELS[1],
    title: "State digital services, at scale.",
    body: "Security testing across 500+ web applications and mobile APKs. Found source code disclosure and PII exposure, then handed back a prioritised remediation path.",
    anchor: "500+ apps and APKs",
  },
  {
    index: "03",
    client: CLIENT_LABELS[2],
    title: "Full scope red team and phishing.",
    body: "Campaign grade phishing with custom AV evasion, alongside 10+ API and web tests.",
    anchor: "10+ API and web tests",
  },
  {
    index: "04",
    client: CLIENT_LABELS[3],
    title: "Enterprise security assessment.",
    body: "30+ web applications, three source code reviews with SonarQube, infrastructure VA.",
    anchor: "30+ apps, 3 source reviews",
  },
  {
    index: "05",
    client: CLIENT_LABELS[4],
    title: "Unsafe upload to RCE.",
    body: "Testing and configuration review surfaced remote code execution and IDOR, each with reproducible proof.",
    anchor: "RCE and IDOR, PoC backed",
  },
];

export const DISCLOSURE = {
  id: "CVE-2025-56459",
  lead: "An unsanitised tag field in a privileged Electron renderer escalates stored cross-site scripting to",
  mark: "native code execution.",
  writeup: "https://medium.com/@hackerjedi2812/cve-2025-56459-f814005f607a",
} as const;

export const BUILDS = [
  {
    name: "Overwatch Labs",
    host: "overwatchlabs.ai",
    href: "https://overwatchlabs.ai",
    image: "/brand/overwatchlabs.webp",
    body: "My offensive security practice. Red teaming, penetration testing and source code review that prove exactly how you would be breached.",
  },
  {
    name: "Forensia",
    host: "web3.forensia.ai",
    href: "https://forensia.ai",
    image: "/brand/web3-forensia.webp",
    body: "An evidence first workspace for tracing public on chain activity. Start from one identifier, follow the connections, verify the evidence.",
  },
] as const;

export const CONTACT_SAY: Statement = {
  lead: "Three questions, one at a time, and it lands in",
  mark: "my inbox.",
};
