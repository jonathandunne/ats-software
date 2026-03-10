import { ApplicationStage, JobStatus } from "@prisma/client";
import clsx from "clsx";

import { jobStatusLabels, stageLabels } from "@/lib/constants";

type BadgeProps = {
  value: ApplicationStage | JobStatus;
};

const styles: Record<string, string> = {
  OPEN: "bg-emerald-50 text-emerald-700",
  PAUSED: "bg-amber-50 text-amber-700",
  CLOSED: "bg-slate-100 text-slate-700",
  APPLIED: "bg-slate-100 text-slate-700",
  SCREEN: "bg-sky-50 text-sky-700",
  INTERVIEW: "bg-violet-50 text-violet-700",
  OFFER: "bg-amber-50 text-amber-700",
  HIRED: "bg-emerald-50 text-emerald-700",
  REJECTED: "bg-rose-50 text-rose-700",
};

export function StageBadge({ value }: BadgeProps) {
  const label = value in stageLabels ? stageLabels[value as ApplicationStage] : jobStatusLabels[value as JobStatus];

  return (
    <span className={clsx("inline-flex rounded-full px-3 py-1 text-xs font-semibold", styles[value])}>
      {label}
    </span>
  );
}
