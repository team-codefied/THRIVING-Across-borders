import { Arcs, JsonLd } from "@/components/Blocks";
import ContactForm from "@/components/ContactForm";
import SocialLinks from "@/components/SocialLinks";
import { enquiryTypes } from "@/lib/enquiry";
import { breadcrumbs, pageMeta } from "@/lib/seo";
import { contactEmail, socials } from "@/lib/site";

export const metadata = pageMeta({
  title: "Contact",
  description:
    "Get in touch with Jess Banuelos Nair about the book, media and press, speaking engagements, professional collaborations or general enquiries.",
  path: "/contact",
});

export default function Contact() {
  return (
    <>
      <JsonLd data={breadcrumbs("Contact", "/contact")} />

      <section className="relative overflow-hidden bg-charcoal text-paper">
        <Arcs className="absolute -right-32 -top-10 w-[36rem] opacity-70 max-lg:opacity-25" />
        <div className="shell relative py-16 lg:py-24">
          <h1 className="display h-xl max-w-5xl">
            <span className="mask">
              <span>Every meaningful journey</span>
            </span>
            <span className="mask text-coral">
              <span style={{ animationDelay: "0.15s" }}>begins with a conversation.</span>
            </span>
          </h1>
          <p className="lead rise mt-8 max-w-2xl text-paper/80" style={{ animationDelay: "0.45s" }}>
            Whether you are reaching out about the book, a media opportunity, a speaking invitation or a potential
            collaboration, please share a few details below. Your message will be directed to the appropriate contact.
          </p>
        </div>
      </section>

      <section className="section">
        <div className="shell grid gap-16 lg:grid-cols-[minmax(0,0.7fr)_minmax(0,1fr)] lg:gap-24">
          <div className="order-2 lg:order-1">
            <h2 className="display h-md mb-6">How can we help?</h2>
            <ul>
              {enquiryTypes.map((t) => (
                <li key={t.value} className="row py-5">
                  <h3 className="font-bold">{t.label}</h3>
                  <p className="text-slate">{t.help}</p>
                </li>
              ))}
            </ul>
            <p className="mt-10">
              Prefer email? Write to{" "}
              <a className="link font-bold" href={`mailto:${contactEmail}`}>
                {contactEmail}
              </a>
              .
            </p>
            {socials.some((s) => s.url) && (
              <div className="mt-10">
                <p>Follow Jess on her official social channels.</p>
                <SocialLinks className="-ml-3 mt-2" />
              </div>
            )}
          </div>
          <div className="order-1 lg:order-2">
            <h2 className="display h-md mb-6">Send an enquiry</h2>
            <ContactForm />
          </div>
        </div>
      </section>
    </>
  );
}
