import type { Route } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";

import { updateApplicationStage } from "@/app/actions";
import { AppFrame } from "@/components/app-frame";
import { StageBadge } from "@/components/stage-badge";
import { applicationStages, stageLabels } from "@/lib/constants";
import { formatDate } from "@/lib/format";
import { prisma } from "@/lib/prisma";

type JobApplicantsPageProps = {
  params: Promise<{ id: string }>;
};

const nav = [
  { href: "/", label: "Entry" },
  { href: "/recruiter", label: "Dashboard" },
  { href: "/recruiter/jobs/new", label: "New job" },
  { href: "/candidate", label: "Candidate portal" },
] satisfies Array<{ href: Route; label: string }>;

export default async function JobApplicantsPage({ params }: JobApplicantsPageProps) {
  const { id } = await params;
  const job = await prisma.job.findUnique({
    where: { id },
    include: {
      applications: {
        orderBy: { createdAt: "desc" },
      },
    },
  });

  if (!job) {
    notFound();
  }

  const pipelineSummary = [
    {
      label: "Applicants",
      value: job.applications.length,
    },
    {
      label: "In interview loop",
      value: job.applications.filter((application) => application.stage === "INTERVIEW").length,
    },
    {
      label: "Offers out",
      value: job.applications.filter((application) => application.stage === "OFFER").length,
    },
  ];

  return (
    <AppFrame
      eyebrow="Recruiter workspace"
      title={job.title}
      description={`${job.department} · ${job.location} · ${job.type} · ${job.salaryRange}`}
      nav={nav}
      actions={
        <Link href={`/recruiter/jobs/${job.id}/edit`} className="rounded-full bg-white px-5 py-3 text-sm font-semibold text-ink hover:bg-sand">
          Edit role
        </Link>
      }
    >
      <section className="grid gap-4 sm:grid-cols-3">
        {pipelineSummary.map((item) => (
          <div key={item.label} className="panel p-5">
            <p className="text-sm text-slate">{item.label}</p>
            <p className="mt-3 text-3xl font-semibold tracking-tight">{item.value}</p>
          </div>
        ))}
      </section>

      <section className="grid gap-6 lg:grid-cols-3">
        {applicationStages.map((stage) => {
          const applicants = job.applications.filter((application) => application.stage === stage);

          return (
            <div key={stage} className="panel p-5">
              <div className="flex items-center justify-between gap-3">
                <h2 className="text-lg font-semibold">{stageLabels[stage]}</h2>
                <span className="rounded-full bg-sand px-3 py-1 text-xs font-semibold text-slate">{applicants.length}</span>
              </div>
              <div className="mt-5 space-y-4">
                {applicants.length === 0 ? (
                  <div className="rounded-3xl border border-dashed border-black/10 p-4 text-sm text-slate">No candidates in this stage.</div>
                ) : null}
                {applicants.map((application) => (
                  <div key={application.id} className="rounded-3xl border border-black/5 p-4">
                    <div className="flex items-center justify-between gap-3">
                      <h3 className="font-semibold">{application.name}</h3>
                      <StageBadge value={application.stage} />
                    </div>
                    <p className="mt-2 text-sm text-slate">{application.email}</p>
                    <a
                      href={application.resumeUrl}
                      target="_blank"
                      rel="noreferrer"
                      className="mt-1 inline-flex text-sm font-medium text-pine hover:text-accent"
                    >
                      Resume link
                    </a>
                    <p className="mt-3 text-sm leading-6 text-slate">{application.coverNote}</p>
                    <p className="mt-3 text-xs uppercase tracking-[0.2em] text-slate">Applied {formatDate(application.createdAt)}</p>
                    <form action={updateApplicationStage} className="mt-4 grid gap-3">
                      <input type="hidden" name="applicationId" value={application.id} />
                      <input type="hidden" name="jobId" value={job.id} />
                      <select
                        name="stage"
                        defaultValue={application.stage}
                        className="rounded-2xl border border-black/10 px-4 py-3 text-sm outline-none"
                      >
                        {applicationStages.map((option) => (
                          <option key={option} value={option}>
                            {stageLabels[option]}
                          </option>
                        ))}
                      </select>
                      <button className="rounded-full bg-ink px-4 py-2 text-sm font-medium text-white hover:bg-pine">
                        Move candidate
                      </button>
                    </form>
                  </div>
                ))}
              </div>
            </div>
          );
        })}
      </section>
    </AppFrame>
  );
}
