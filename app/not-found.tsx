import Link from "next/link";

export default function NotFound() {
  return (
    <main className="app-shell flex items-center justify-center">
      <div className="panel max-w-lg p-10 text-center">
        <p className="text-sm uppercase tracking-[0.3em] text-slate">Not found</p>
        <h1 className="mt-3 text-3xl font-semibold tracking-tight">That page does not exist.</h1>
        <p className="mt-4 text-slate">Use the entry page to jump back into the recruiter workspace or candidate job board.</p>
        <Link href="/" className="mt-6 inline-flex rounded-full bg-ink px-5 py-3 text-sm font-semibold text-white hover:bg-pine">
          Return home
        </Link>
      </div>
    </main>
  );
}
