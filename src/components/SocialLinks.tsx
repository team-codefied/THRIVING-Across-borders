import { socials } from "@/lib/site";

const paths = {
  instagram:
    "M7.5 2h9A5.5 5.5 0 0 1 22 7.500v9a5.5 5.5 0 0 1-5.500 5.500h-9A5.500 5.500 0 0 1 2 16.500v-9A5.500 5.500 0 0 1 7.500 2Zm0 2A3.500 3.500 0 0 0 4 7.500v9A3.500 3.500 0 0 0 7.500 20h9a3.500 3.500 0 0 0 3.500-3.500v-9A3.500 3.500 0 0 0 16.500 4h-9ZM12 7a5 5 0 1 1 0 10 5 5 0 0 1 0-10Zm0 2a3 3 0 1 0 0 6 3 3 0 0 0 0-6Zm5.250-3.500a1.250 1.250 0 1 1 0 2.500 1.250 1.250 0 0 1 0-2.500Z",
  facebook:
    "M13.5 22v-8h2.7l.4-3.200h-3.100V8.750c0-.920.260-1.550 1.580-1.550h1.690V4.340c-.290-.040-1.300-.130-2.460-.130-2.440 0-4.110 1.490-4.110 4.220v2.370H7.450V14h2.750v8h3.300Z",
  linkedin:
    "M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286ZM5.337 7.433a2.062 2.062 0 1 1 0-4.125 2.062 2.062 0 0 1 0 4.125Zm1.782 13.019H3.555V9h3.564v11.452ZM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003Z",
};

/** Shows every icon; each becomes a link once its URL is set in lib/site.ts. */
export default function SocialLinks({ className = "" }: { className?: string }) {
  return (
    <ul className={`flex items-center gap-1 ${className}`}>
      {socials.map((s) => {
        const icon = (
          <svg viewBox="0 0 24 24" className="size-[18px]" fill="currentColor" aria-hidden>
            <path d={paths[s.platform]} />
          </svg>
        );
        return (
          <li key={s.platform}>
            {s.url ? (
              <a
                href={s.url}
                target="_blank"
                rel="noopener noreferrer me"
                aria-label={`Visit Jess on ${s.label}`}
                className="grid size-11 place-items-center transition-colors hover:text-coral"
              >
                {icon}
              </a>
            ) : (
              <span role="img" aria-label={s.label} className="grid size-11 place-items-center">
                {icon}
              </span>
            )}
          </li>
        );
      })}
    </ul>
  );
}
