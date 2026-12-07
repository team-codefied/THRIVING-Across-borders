import { socials } from "@/lib/site";

const paths = {
  linkedin:
    "M4.98 3.5a2.5 2.5 0 1 1 0 5 2.5 2.5 0 0 1 0-5ZM3 9.75h4V21H3V9.75Zm6.5 0h3.83v1.54h.05c.53-1 1.84-2.06 3.79-2.06C21.22 9.23 22 11.9 22 15.36V21h-4v-5c0-1.19-.02-2.73-1.66-2.73-1.67 0-1.92 1.3-1.92 2.64V21h-4V9.75h-.92Z",
  instagram:
    "M7.5 2h9A5.5 5.5 0 0 1 22 7.500v9a5.5 5.5 0 0 1-5.500 5.500h-9A5.500 5.500 0 0 1 2 16.500v-9A5.500 5.500 0 0 1 7.500 2Zm0 2A3.500 3.500 0 0 0 4 7.500v9A3.500 3.500 0 0 0 7.500 20h9a3.500 3.500 0 0 0 3.500-3.500v-9A3.500 3.500 0 0 0 16.500 4h-9ZM12 7a5 5 0 1 1 0 10 5 5 0 0 1 0-10Zm0 2a3 3 0 1 0 0 6 3 3 0 0 0 0-6Zm5.250-3.500a1.250 1.250 0 1 1 0 2.500 1.250 1.250 0 0 1 0-2.500Z",
  facebook:
    "M13.5 22v-8h2.7l.4-3.200h-3.100V8.750c0-.920.260-1.550 1.580-1.550h1.690V4.340c-.290-.040-1.300-.130-2.460-.130-2.440 0-4.110 1.490-4.110 4.220v2.370H7.450V14h2.750v8h3.300Z",
};

/** Renders only the profiles that have a confirmed URL (see lib/site.ts). */
export default function SocialLinks({ className = "" }: { className?: string }) {
  const live = socials.filter((s) => s.url);
  if (!live.length) return null;
  return (
    <ul className={`flex items-center gap-1 ${className}`}>
      {live.map((s) => (
        <li key={s.platform}>
          <a
            href={s.url}
            target="_blank"
            rel="noopener noreferrer me"
            aria-label={`Visit Jess on ${s.label}`}
            className="grid size-11 place-items-center transition-colors hover:text-coral"
          >
            <svg viewBox="0 0 24 24" className="size-[18px]" fill="currentColor" aria-hidden>
              <path d={paths[s.platform]} />
            </svg>
          </a>
        </li>
      ))}
    </ul>
  );
}
