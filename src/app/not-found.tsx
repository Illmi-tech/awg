import Link from "next/link";

export default function NotFound() {
  return (
    <div className="mx-auto max-w-3xl px-6 py-28">
      <p className="text-[12px] font-medium uppercase tracking-[0.2em] text-gold">404</p>
      <h1 className="mt-3 font-serif text-5xl font-bold text-navy">This page is not on the site.</h1>
      <p className="mt-4 text-[17px] leading-8 text-slate">
        The address may be mistyped, or the page has not been published.
      </p>
      <Link href="/" className="mt-8 inline-flex h-12 items-center bg-gold px-5 font-medium text-navy">
        Back to home
      </Link>
    </div>
  );
}
