import type { Metadata } from "next";
import { pageMeta } from "@/lib/seo";
import { legal, site } from "@/lib/site";

const complete = Boolean(legal.operator && legal.privacyEmail);

export const metadata: Metadata = {
  ...pageMeta({
    title: "Privacy Policy",
    description: "How information is collected and used when you visit this website or contact us through its forms.",
    path: "/privacy",
  }),
  // Kept out of search results until the legal details are filled in.
  ...(!complete && { robots: { index: false, follow: true } }),
};

const pending = "To be confirmed before launch";

const sections: [string, string][] = [
  ["Introduction", "This Privacy Policy explains how information may be collected and used when you visit this website or contact us through its forms. We aim to handle personal information responsibly and transparently. This policy should be read together with any notices displayed when you submit information."],
  ["Information we collect", "Depending on how you use the website, information may include your name, email address, organisation, enquiry type, subject and message. If you join the mailing list we collect your email address. Our hosting provider may process technical information such as browser type, device information and IP address to deliver and protect the website."],
  ["How we use information", "Information may be used to respond to enquiries, manage media or speaking requests, send news about the book to people who ask for it, maintain website security and meet applicable legal obligations."],
  ["Contact forms and communications", "If you submit a contact form, the information you provide will be used to review and respond to your message and, where relevant, direct it to the appropriate person. Please do not submit confidential or sensitive information through the website form. You can leave the mailing list at any time by contacting us."],
  ["Cookies and analytics", "This website does not use analytics, advertising or preference cookies. If this changes, this policy will be updated and consent will be requested where required."],
  ["Third-party services", "Contact form messages and mailing list sign-ups are processed by Resend, our email service provider. The website may also link to third-party services such as book retailers and social media platforms, and uses a website hosting provider. Those providers may process information under their own privacy terms."],
  ["Data storage and security", "Reasonable technical and organisational measures are used to protect information. No online transmission or storage method can be guaranteed to be completely secure."],
  ["Data retention", "Personal information is retained only for as long as necessary for the purpose for which it was collected, unless a longer period is required or permitted by law."],
  ["Your privacy rights", "Depending on your location and applicable law, you may have rights to request access, correction, deletion, restriction or portability of personal information, or to object to certain processing. Contact the website operator using the details above to make a request."],
  ["External links", "This website may contain links to external websites. We are not responsible for the privacy practices or content of those websites. Please review their privacy policies before providing personal information."],
  ["Changes to this policy", "This policy may be updated when the website, services or legal requirements change. The latest version will be published on this page with an updated revision date."],
];

export default function Privacy() {
  const details = [
    ["Last updated", legal.lastUpdated || pending],
    ["Website", site.url],
    ["Website operator", legal.operator || pending],
    ["Privacy contact", legal.privacyEmail || pending],
  ];
  return (
    <>
      <section className="bg-charcoal py-16 text-paper lg:py-24">
        <h1 className="display h-xl shell">
          Privacy <span className="text-coral">Policy</span>
        </h1>
      </section>
      <article className="section">
        <div className="shell max-w-3xl">
          <dl className="mb-14 grid gap-x-8 gap-y-2 border-y border-charcoal/20 py-6 sm:grid-cols-[max-content_1fr]">
            {details.map(([k, v]) => (
              <div key={k} className="contents">
                <dt className="font-bold">{k}</dt>
                <dd className="break-words">{v}</dd>
              </div>
            ))}
          </dl>
          {sections.map(([title, text], i) => (
            <section key={title} className="mb-10">
              <h2 className="mb-3 text-xl font-bold tracking-tight">
                {i + 1}. {title}
              </h2>
              <p className="text-slate">{text}</p>
            </section>
          ))}
          <h2 className="mb-3 text-xl font-bold tracking-tight">{sections.length + 1}. Contact</h2>
          <p className="text-slate">
            For privacy-related questions or requests, contact:{" "}
            {legal.privacyEmail ? (
              <a className="link" href={`mailto:${legal.privacyEmail}`}>
                {legal.privacyEmail}
              </a>
            ) : (
              "details to be confirmed before launch."
            )}
          </p>
        </div>
      </article>
    </>
  );
}
