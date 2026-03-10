import type { Route } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";

import { ApplicationForm } from "@/components/application-form";
import { AppFrame } from "@/components/app-frame";
import { StageBadge } from "@/components/stage-badge";
import { prisma } from "@/lib/prisma";

type CandidateJobPageProps = {
  params: Promise<{ id: string }>;
  searchParams: Promise<{ applied?: string }>;
};

const nav = [
  { href: "/", label: "Entry" },
  { href: "/candidate", label: "Job board" },
  { href: "/recruiter", label: "Recruiter workspace" },
] satisfies Array<{ href: Route; label: string }>;

export default async function CandidateJobPage({ params, searchParams }: CandidateJobPageProps) {
  const { id } = await params;
  const { applied } = await searchParams;
  const job = await prisma.job.findUnique({
    where: { id },
    include: {
      _count: {
        select: { applications: true },
      },
    },
  });

  if (!job || job.status !== "OPEN") {
    notFound();
  }

  return (
    <AppFrame
      eyebrow="Candidate portal"
      title={job.title}
      description={`${job.department} · ${job.location} · ${job.type} · ${job.salaryRange}`}
      nav={nav}
      actions={
        <Link href="/candidate" className="rounded-full bg-white px-5 py-3 text-sm font-semibold text-ink hover:bg-sand">
          Back to jobs
        </Link>
      }
    >
      <section className="grid gap-6 lg:grid-cols-[1fr,0.9fr]">
        <div className="panel p-6 sm:p-8">
          <div className="flex flex-wrap items-center gap-3">
            <StageBadge value={job.status} />
            <p className="text-sm text-slate">{job._count.applications} applicants in pipeline</p>
          </div>
          <div className="mt-6 grid gap-4 sm:grid-cols-3">
            <div className="rounded-3xl bg-sand p-4">
              <p className="text-xs uppercase tracking-[0.2em] text-slate">Team</p>
              <p className="mt-2 font-semibold text-ink">{job.department}</p>
            </div>
            <div className="rounded-3xl bg-sand p-4">
              <p className="text-xs uppercase tracking-[0.2em] text-slate">Location</p>
              <p className="mt-2 font-semibold text-ink">{job.location}</p>
            </div>
            <div className="rounded-3xl bg-sand p-4">
              <p className="text-xs uppercase tracking-[0.2em] text-slate">Compensation</p>
              <p className="mt-2 font-semibold text-ink">{job.salaryRange}</p>
            </div>
          </div>
          <p className="mt-5 text-lg leading-8 text-slate">{job.summary}</p>
          <div className="mt-8">
            <h2 className="text-xl font-semibold">Role overview</h2>
            <p className="mt-3 whitespace-pre-line text-sm leading-7 text-slate">{job.description}</p>
          </div>
          <div className="mt-8 rounded-3xl bg-sand p-5">
            <h2 className="text-lg font-semibold">What happens next</h2>
            <p className="mt-2 text-sm leading-6 text-slate">
              Applications land in the recruiter dashboard immediately, where the team can move candidates through screen,
              interview, offer, hire, or rejection stages.
            </p>
          </div>
        </div>

        <div className="space-y-4">
          {applied === "1" ? (
            <div className="rounded-3xl border border-emerald-200 bg-emerald-50 p-4 text-sm text-emerald-800">
              Application submitted. The seeded recruiter dashboard now includes your application.
            </div>
          ) : null}
          <ApplicationForm jobId={job.id} />
        </div>
      </section>
    </AppFrame>
  );
}
