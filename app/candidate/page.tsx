import Link from "next/link";

export default function CandidatePage() {
  return (
    <main className="app-shell">
      <div className="panel p-8">
        <p className="text-sm uppercase tracking-[0.3em] text-slate">Candidate</p>
        <h1 className="mt-3 text-3xl font-semibold tracking-tight">Job board coming next</h1>
        <p className="mt-4 max-w-2xl text-slate">
          The candidate-facing job list, detail pages, and application form will be added in the next milestone.
        </p>
        <Link href="/" className="mt-6 inline-flex text-sm font-medium text-pine hover:text-accent">
          Back to entry points
        </Link>
      </div>
    </main>
  );
}
