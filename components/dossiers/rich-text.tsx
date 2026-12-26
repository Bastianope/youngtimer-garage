import Link from "next/link";
import { parseRichText } from "@/lib/dossiers/rich-text";

// Liens d'affiliation (réseaux Awin, Kwanko…) : rel="sponsored" comme le demande Google
const SPONSORED_HOSTS = /^https:\/\/(www\.)?(awin1\.com|kwanko\.com|tradedoubler\.com|clk\.tradedoubler\.com)\//;

export function RichText({ text }: { text: string }) {
  return (
    <>
      {parseRichText(text).map((segment, i) => {
        if (segment.kind === "bold") return <strong key={i}>{segment.text}</strong>;
        if (segment.kind === "link") {
          return segment.external ? (
            <a key={i} href={segment.href} target="_blank" rel={SPONSORED_HOSTS.test(segment.href) ? "sponsored noopener noreferrer" : "noopener noreferrer"} className="text-[#C81E1E] underline underline-offset-2">
              {segment.text}
            </a>
          ) : (
            <Link key={i} href={segment.href} className="text-[#C81E1E] underline underline-offset-2">
              {segment.text}
            </Link>
          );
        }
        return <span key={i}>{segment.text}</span>;
      })}
    </>
  );
}
