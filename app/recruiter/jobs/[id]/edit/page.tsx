import type { Route } from "next";
import { notFound } from "next/navigation";

import { AppFrame } from "@/components/app-frame";
import { JobForm } from "@/components/job-form";
import { prisma } from "@/lib/prisma";

type EditJobPageProps = {
  params: Promise<{ id: string }>;
};

const nav = [
  { href: "/", label: "Entry" },
  { href: "/recruiter", label: "Dashboard" },
  { href: "/recruiter/jobs/new", label: "New job" },
] satisfies Array<{ href: Route; label: string }>;

export default async function EditJobPage({ params }: EditJobPageProps) {
  const { id } = await params;
  const job = await prisma.job.findUnique({ where: { id } });

  if (!job) {
    notFound();
  }

  return (
    <AppFrame
      eyebrow="Recruiter workspace"
      title={`Edit ${job.title}`}
      description="Update role details, status, or positioning copy used on the candidate-facing job board."
      nav={nav}
    >
      <JobForm job={job} />
    </AppFrame>
  );
}
