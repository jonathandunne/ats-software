import { ApplicationStage, JobStatus } from "@prisma/client";

export const jobStatusOptions: JobStatus[] = [JobStatus.OPEN, JobStatus.PAUSED, JobStatus.CLOSED];

export const applicationStages: ApplicationStage[] = [
  ApplicationStage.APPLIED,
  ApplicationStage.SCREEN,
  ApplicationStage.INTERVIEW,
  ApplicationStage.OFFER,
  ApplicationStage.HIRED,
  ApplicationStage.REJECTED,
];

export const stageLabels: Record<ApplicationStage, string> = {
  APPLIED: "Applied",
  SCREEN: "Screen",
  INTERVIEW: "Interview",
  OFFER: "Offer",
  HIRED: "Hired",
  REJECTED: "Rejected",
};

export const jobStatusLabels: Record<JobStatus, string> = {
  OPEN: "Open",
  PAUSED: "Paused",
  CLOSED: "Closed",
};
