import type { Route } from "next";
import Link from "next/link";
import { Plus } from "lucide-react";

import { AppFrame } from "@/components/app-frame";
import { StageBadge } from "@/components/stage-badge";
import { formatDate } from "@/lib/format";
import { getRecruiterDashboardData } from "@/lib/data";

const nav = [
  { href: "/", label: "Entry" },
  { href: "/recruiter", label: "Dashboard" },
  { href: "/recruiter/jobs/new", label: "New job" },
  { href: "/candidate", label: "Candidate portal" },
] satisfies Array<{ href: Route; label: string }>;

export default async function RecruiterPage() {
  const { jobs, applications, metrics } = await getRecruiterDashboardData();

  return (
    <AppFrame
      eyebrow="Recruiter workspace"
      title="Hiring dashboard"
      description="Track active roles, scan seeded applicant pipelines, and jump into job management."
      nav={nav}
      actions={
        <Link
          href="/recruiter/jobs/new"
          className="inline-flex items-center gap-2 rounded-full bg-white px-5 py-3 text-sm font-semibold text-ink hover:bg-sand"
        >
          <Plus className="h-4 w-4" />
          Create job
        </Link>
      }
    >
      <section className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
        {[
          { label: "Total jobs", value: metrics.totalJobs },
          { label: "Open roles", value: metrics.openJobs },
          { label: "Applicants", value: metrics.totalApplicants },
          { label: "Active pipelines", value: metrics.activePipelines },
        ].map((metric) => (
          <div key={metric.label} className="panel p-6">
            <p className="text-sm text-slate">{metric.label}</p>
            <p className="mt-3 text-3xl font-semibold tracking-tight">{metric.value}</p>
          </div>
        ))}
      </section>

      <section className="grid gap-6 xl:grid-cols-[1.1fr,0.9fr]">
        <div className="panel p-6">
          <div className="flex items-center justify-between gap-4">
            <div>
              <h2 className="text-2xl font-semibold tracking-tight">Open roles</h2>
              <p className="mt-1 text-sm text-slate">Edit jobs, review applicant counts, or open the pipeline view.</p>
            </div>
          </div>
          <div className="mt-6 space-y-4">
            {jobs.length === 0 ? (
              <div className="rounded-3xl border border-dashed border-black/10 p-6 text-sm text-slate">
                No jobs yet. Create the first role to populate the recruiter dashboard and candidate board.
              </div>
            ) : null}
            {jobs.map((job) => (
              <div key={job.id} className="rounded-3xl border border-black/5 p-5">
                <div className="flex flex-col gap-4 sm:flex-row sm:items-start sm:justify-between">
                  <div>
                    <div className="flex flex-wrap items-center gap-3">
                      <h3 className="text-xl font-semibold">{job.title}</h3>
                      <StageBadge value={job.status} />
                    </div>
                    <p className="mt-2 text-sm text-slate">
                      {job.department} · {job.location} · {job.type}
                    </p>
                    <p className="mt-3 text-sm leading-6 text-slate">{job.summary}</p>
                  </div>
                  <div className="text-sm text-slate">
                    <p>{job.applications.length} applicants</p>
                    <p className="mt-1">Updated {formatDate(job.updatedAt)}</p>
                  </div>
                </div>
                <div className="mt-5 flex flex-wrap gap-3">
                  <Link href={`/recruiter/jobs/${job.id}`} className="rounded-full bg-ink px-4 py-2 text-sm font-medium text-white hover:bg-pine">
                    View applicants
                  </Link>
                  <Link href={`/recruiter/jobs/${job.id}/edit`} className="rounded-full border border-black/10 px-4 py-2 text-sm font-medium text-ink hover:border-pine hover:text-pine">
                    Edit role
                  </Link>
                </div>
              </div>
            ))}
          </div>
        </div>

        <div className="panel p-6">
          <h2 className="text-2xl font-semibold tracking-tight">Recent applicants</h2>
          <p className="mt-1 text-sm text-slate">Latest seeded candidates across every role.</p>
          <div className="mt-6 space-y-4">
            {applications.length === 0 ? (
              <div className="rounded-3xl border border-dashed border-black/10 p-6 text-sm text-slate">
                No applications yet. Candidate submissions will appear here and inside each role pipeline.
              </div>
            ) : null}
            {applications.map((application) => (
              <div key={application.id} className="rounded-3xl border border-black/5 p-5">
                <div className="flex items-start justify-between gap-4">
                  <div>
                    <h3 className="font-semibold">{application.name}</h3>
                    <p className="text-sm text-slate">{application.jobTitle}</p>
                  </div>
                  <StageBadge value={application.stage} />
                </div>
                <p className="mt-3 text-sm text-slate">{application.email}</p>
                <p className="mt-1 text-sm text-slate">Applied {formatDate(application.createdAt)}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </AppFrame>
  );
}
