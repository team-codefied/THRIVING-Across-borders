import { amazonUrl } from "@/lib/site";

/**
 * Where every "Get the book" button points. Visitors in South Africa see the "coming soon"
 * note on the book page; everyone else goes to Amazon. The country header is set by Vercel.
 */
export function GET(request: Request) {
  const southAfrica = request.headers.get("x-vercel-ip-country") === "ZA";
  return new Response(null, {
    status: 307,
    headers: { Location: southAfrica ? "/book#buy" : amazonUrl, "Cache-Control": "private, no-store" },
  });
}
