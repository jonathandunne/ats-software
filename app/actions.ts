"use server";

import { ApplicationStage, JobStatus } from "@prisma/client";
import { revalidatePath } from "next/cache";
import { redirect } from "next/navigation";

import { prisma } from "@/lib/prisma";

function requireString(value: FormDataEntryValue | null, field: string) {
  if (typeof value !== "string" || !value.trim()) {
    throw new Error(`${field} is required.`);
  }

  return value.trim();
}

export async function upsertJob(formData: FormData) {
  const jobId = formData.get("jobId");
  const data = {
    title: requireString(formData.get("title"), "Title"),
    department: requireString(formData.get("department"), "Department"),
    location: requireString(formData.get("location"), "Location"),
    type: requireString(formData.get("type"), "Employment type"),
    salaryRange: requireString(formData.get("salaryRange"), "Salary range"),
    summary: requireString(formData.get("summary"), "Summary"),
    description: requireString(formData.get("description"), "Description"),
    status: requireString(formData.get("status"), "Status") as JobStatus,
  };

  if (typeof jobId === "string" && jobId) {
    await prisma.job.update({
      where: { id: jobId },
      data,
    });
  } else {
    await prisma.job.create({ data });
  }

  revalidatePath("/recruiter");
  redirect("/recruiter");
}

export async function updateApplicationStage(formData: FormData) {
  const applicationId = requireString(formData.get("applicationId"), "Application");
  const stage = requireString(formData.get("stage"), "Stage") as ApplicationStage;
  const jobId = requireString(formData.get("jobId"), "Job");

  await prisma.application.update({
    where: { id: applicationId },
    data: { stage },
  });

  revalidatePath("/recruiter");
  revalidatePath(`/recruiter/jobs/${jobId}`);
}

export async function createApplication(formData: FormData) {
  const jobId = requireString(formData.get("jobId"), "Job");
  const job = await prisma.job.findUnique({
    where: { id: jobId },
    select: { status: true },
  });

  if (!job || job.status !== JobStatus.OPEN) {
    throw new Error("Applications are only allowed for open jobs.");
  }

  await prisma.application.create({
    data: {
      jobId,
      name: requireString(formData.get("name"), "Name"),
      email: requireString(formData.get("email"), "Email"),
      resumeUrl: requireString(formData.get("resumeUrl"), "Resume URL"),
      coverNote: requireString(formData.get("coverNote"), "Cover note"),
    },
  });

  revalidatePath("/candidate");
  revalidatePath(`/candidate/jobs/${jobId}`);
  redirect(`/candidate/jobs/${jobId}?applied=1`);
}
