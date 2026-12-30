import { Resend } from "resend";
import { isEmail } from "@/lib/enquiry";
import { fail, foreign, limited, readBody, text } from "@/lib/mail";
import { contactEmail, site } from "@/lib/site";

export async function POST(request: Request) {
  if (foreign(request)) return fail("Request not allowed.", 403);
  const body = await readBody(request);
  if (!body) return fail("Invalid request.");
  if (text(body.website, 200)) return Response.json({ ok: true });

  const email = text(body.email, 254).toLowerCase();
  if (!isEmail(email)) return fail("Please enter a valid email address.");
  if (!body.consent) return fail("Please tick the consent box.");
  if (limited(request, "subscribe")) return fail("Too many attempts. Please try again in a few minutes.", 429);

  const { RESEND_API_KEY, CONTACT_FROM_EMAIL, RESEND_AUDIENCE_ID } = process.env;
  if (!RESEND_API_KEY || !CONTACT_FROM_EMAIL) {
    console.error("Mailing list: Resend environment variables are not set.");
    return fail("The mailing list is not open yet. Please check back soon.", 503);
  }

  const resend = new Resend(RESEND_API_KEY);
  const audience = RESEND_AUDIENCE_ID ? { audienceId: RESEND_AUDIENCE_ID } : {};

  // Already on the list: answer the same way and do not send a second welcome.
  const existing = await resend.contacts.get({ email, ...audience });
  if (existing.data) return Response.json({ ok: true });

  // Saving to the Resend list needs a full-access key. With a sending-only key the
  // sign-up is still emailed to the site owner, so it is not lost.
  const created = await resend.contacts.create({ email, unsubscribed: false, ...audience });
  if (created.error) console.warn("Mailing list: not saved in Resend:", created.error);

  // Tell the site owner about the new subscriber.
  const notice = await resend.emails.send({
    from: CONTACT_FROM_EMAIL,
    to: process.env.CONTACT_TO_EMAIL || contactEmail,
    subject: "New newsletter sign-up",
    text: `${email} joined the ${site.book} mailing list.`,
  });
  if (notice.error) {
    console.error("Sign-up notice:", notice.error);
    // Neither saved nor sent to anyone: say so rather than pretend it worked.
    if (created.error) return fail("We could not add you just now. Please try again later.", 502);
  }

  const welcome = await resend.emails.send({
    from: CONTACT_FROM_EMAIL,
    to: email,
    subject: `Welcome to ${site.book}`,
    text: [
      "Thank you for joining.",
      "",
      `You will receive news about ${site.book}, the memoir by ${site.name}.`,
      "",
      `The book: ${site.url}/book`,
      "",
      "To leave the list, reply to this email with the word unsubscribe.",
    ].join("\n"),
    replyTo: process.env.CONTACT_TO_EMAIL || contactEmail,
  });
  if (welcome.error) console.error("Welcome email:", welcome.error);

  return Response.json({ ok: true });
}
