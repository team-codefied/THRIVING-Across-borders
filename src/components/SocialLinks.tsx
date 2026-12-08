import { socials } from "@/lib/site";

const paths = {
  instagram:
    "M7.5 2h9A5.5 5.5 0 0 1 22 7.500v9a5.5 5.5 0 0 1-5.500 5.500h-9A5.500 5.500 0 0 1 2 16.500v-9A5.500 5.500 0 0 1 7.500 2Zm0 2A3.500 3.500 0 0 0 4 7.500v9A3.500 3.500 0 0 0 7.500 20h9a3.500 3.500 0 0 0 3.500-3.500v-9A3.500 3.500 0 0 0 16.500 4h-9ZM12 7a5 5 0 1 1 0 10 5 5 0 0 1 0-10Zm0 2a3 3 0 1 0 0 6 3 3 0 0 0 0-6Zm5.250-3.500a1.250 1.250 0 1 1 0 2.500 1.250 1.250 0 0 1 0-2.500Z",
  facebook:
    "M13.5 22v-8h2.7l.4-3.200h-3.100V8.750c0-.920.260-1.550 1.580-1.550h1.690V4.340c-.290-.040-1.300-.130-2.460-.130-2.440 0-4.110 1.490-4.110 4.220v2.370H7.450V14h2.750v8h3.300Z",
  twitter:
    "M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231 5.45-6.231Zm-1.161 17.52h1.833L7.084 4.126H5.117L17.083 19.77Z",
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
