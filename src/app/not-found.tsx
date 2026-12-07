import Link from "next/link";

export default function NotFound() {
  return (
    <section className="bg-charcoal py-32 text-paper">
      <div className="shell">
        <h1 className="display h-xl">
          This page is <span className="text-coral">off the map.</span>
        </h1>
        <Link href="/" className="btn mt-10">
          Back to home
        </Link>
      </div>
    </section>
  );
}
