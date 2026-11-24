import resources from "@/lib/content/security-resources.json";
import { PORTFOLIO_DATA } from "@/lib/content/portfolio-data";

const entries = [
  ...resources,
  ...PORTFOLIO_DATA.articles.flatMap(article => {
    const terms = ({
      "formal-verification-how-to-prove": ["formal verification"],
      "malware-analysis-part2-why-file": ["malware analysis", "malware"],
    } as Record<string, string[]>)[article.id];
    return terms ? [{terms, url: article.url, title: article.title}] : [];
  }),
];
const dictionary = new Map(entries.flatMap(entry =>
  entry.terms.map(term => [term.toLowerCase(), entry] as const)));
const escaped = [...dictionary.keys()].sort((a,b) => b.length-a.length)
  .map(term => term.replace(/[.*+?^${}()|[\]\\]/g, "\\$&"));
const words = new RegExp("\\b(" + escaped.join("|") + ")\\b", "gi");

export function SecurityText({ text }: { text: string }) {
  return text.split(words).map((part,i) => {
    const entry = i % 2 ? dictionary.get(part.toLowerCase()) : undefined;
    return entry ? <a key={i} className="security-term" href={entry.url} data-reading={entry.title}>{part}</a> : part;
  });
}
