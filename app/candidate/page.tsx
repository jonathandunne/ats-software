import Link from "next/link";

import { AppFrame } from "@/components/app-frame";
import { StageBadge } from "@/components/stage-badge";
import { getCandidateJobBoardData } from "@/lib/data";

const nav = [
  { href: "/", label: "Entry" },
  { href: "/candidate", label: "Job board" },
  { href: "/recruiter", label: "Recruiter workspace" },
];

export default async function CandidatePage() {
  const jobs = await getCandidateJobBoardData();

  return (
    <AppFrame
      eyebrow="Candidate portal"
      title="Browse open roles"
      description="Review live openings from the seeded demo workspace and apply through the local application form."
      nav={nav}
    >
      <section className="grid gap-5 lg:grid-cols-2">
        {jobs.map((job) => (
          <article key={job.id} className="panel p-6">
            <div className="flex items-center justify-between gap-4">
              <div>
                <p className="text-sm text-slate">{job.department}</p>
                <h2 className="mt-2 text-2xl font-semibold tracking-tight">{job.title}</h2>
              </div>
              <StageBadge value={job.status} />
            </div>
            <p className="mt-3 text-sm text-slate">
              {job.location} · {job.type} · {job.salaryRange}
            </p>
            <p className="mt-4 text-sm leading-6 text-slate">{job.summary}</p>
            <div className="mt-6 flex items-center justify-between gap-4">
              <p className="text-sm text-slate">{job._count.applications} applicants so far</p>
              <Link href={`/candidate/jobs/${job.id}`} className="rounded-full bg-ink px-4 py-2 text-sm font-medium text-white hover:bg-pine">
                View role
              </Link>
            </div>
          </article>
        ))}
      </section>
    </AppFrame>
  );
}
