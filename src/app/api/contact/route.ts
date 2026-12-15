import { Resend } from "resend";
import { enquiryTypes, isEmail } from "@/lib/enquiry";
import { fail, foreign, limited, readBody, text } from "@/lib/mail";
import { contactEmail } from "@/lib/site";

export async function POST(request: Request) {
  if (foreign(request)) return fail("Request not allowed.", 403);
  const body = await readBody(request);
  if (!body) return fail("Invalid request.");

  // Spam traps: a hidden field people never fill, and forms completed implausibly fast.
  if (text(body.website, 200) || Number(body.elapsed) < 2500) return Response.json({ ok: true });

  const name = text(body.name, 100).replace(/[\r\n]+/g, " ");
  const email = text(body.email, 254);
  const organisation = text(body.organisation, 150);
  const subject = text(body.subject, 150).replace(/[\r\n]+/g, " ");
  const message = text(body.message, 5000);
  const type = enquiryTypes.find((t) => t.value === body.type)?.label ?? "General";

  if (!name || !message) return fail("Please add your name and a message.");
  if (!isEmail(email)) return fail("Please enter a valid email address.");
  if (!body.consent) return fail("Please confirm the privacy consent box.");
  if (limited(request, "contact")) return fail("Too many messages. Please try again in a few minutes.", 429);

  const { RESEND_API_KEY, CONTACT_FROM_EMAIL } = process.env;
  const to = process.env.CONTACT_TO_EMAIL || contactEmail;
  if (!RESEND_API_KEY || !CONTACT_FROM_EMAIL) {
    console.error("Contact form: Resend environment variables are not set.");
    return fail("The contact form is not set up yet, so your message was not sent.", 503);
  }

  const { error } = await new Resend(RESEND_API_KEY).emails.send({
    from: CONTACT_FROM_EMAIL,
    to,
    replyTo: email,
    subject: `[${type}] ${subject || `Website enquiry from ${name}`}`,
    text: [
      `Name: ${name}`,
      `Email: ${email}`,
      `Organisation: ${organisation || "-"}`,
      `Enquiry type: ${type}`,
      "",
      message,
    ].join("\n"),
  });

  if (error) {
    console.error("Contact form:", error);
    return fail("Your message could not be sent. Please try again later.", 502);
  }
  return Response.json({ ok: true });
}
