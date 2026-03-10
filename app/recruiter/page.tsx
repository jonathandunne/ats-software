import Link from "next/link";

export default function RecruiterPage() {
  return (
    <main className="app-shell">
      <div className="panel p-8">
        <p className="text-sm uppercase tracking-[0.3em] text-slate">Recruiter</p>
        <h1 className="mt-3 text-3xl font-semibold tracking-tight">Workspace coming next</h1>
        <p className="mt-4 max-w-2xl text-slate">
          The recruiter dashboard, job editing tools, and applicant pipeline will be built on top of the Prisma seed data in the next milestone.
        </p>
        <Link href="/" className="mt-6 inline-flex text-sm font-medium text-pine hover:text-accent">
          Back to entry points
        </Link>
      </div>
    </main>
  );
}
