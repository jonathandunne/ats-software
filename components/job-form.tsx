import { Job, JobStatus } from "@prisma/client";

import { upsertJob } from "@/app/actions";
import { jobStatusOptions, jobStatusLabels } from "@/lib/constants";

type JobFormProps = {
  job?: Job;
};

export function JobForm({ job }: JobFormProps) {
  return (
    <form action={upsertJob} className="panel grid gap-6 p-8">
      {job ? <input type="hidden" name="jobId" value={job.id} /> : null}
      <div className="grid gap-6 md:grid-cols-2">
        <label className="grid gap-2 text-sm font-medium text-ink">
          Job title
          <input
            name="title"
            defaultValue={job?.title}
            className="rounded-2xl border border-black/10 px-4 py-3 outline-none ring-0 placeholder:text-slate"
            placeholder="Senior Product Designer"
            required
          />
        </label>
        <label className="grid gap-2 text-sm font-medium text-ink">
          Department
          <input
            name="department"
            defaultValue={job?.department}
            className="rounded-2xl border border-black/10 px-4 py-3 outline-none"
            placeholder="Design"
            required
          />
        </label>
        <label className="grid gap-2 text-sm font-medium text-ink">
          Location
          <input
            name="location"
            defaultValue={job?.location}
            className="rounded-2xl border border-black/10 px-4 py-3 outline-none"
            placeholder="Remote - US"
            required
          />
        </label>
        <label className="grid gap-2 text-sm font-medium text-ink">
          Employment type
          <input
            name="type"
            defaultValue={job?.type}
            className="rounded-2xl border border-black/10 px-4 py-3 outline-none"
            placeholder="Full-time"
            required
          />
        </label>
        <label className="grid gap-2 text-sm font-medium text-ink">
          Salary range
          <input
            name="salaryRange"
            defaultValue={job?.salaryRange}
            className="rounded-2xl border border-black/10 px-4 py-3 outline-none"
            placeholder="$150k - $180k"
            required
          />
        </label>
        <label className="grid gap-2 text-sm font-medium text-ink">
          Status
          <select
            name="status"
            defaultValue={job?.status ?? JobStatus.OPEN}
            className="rounded-2xl border border-black/10 px-4 py-3 outline-none"
          >
            {jobStatusOptions.map((status) => (
              <option key={status} value={status}>
                {jobStatusLabels[status]}
              </option>
            ))}
          </select>
        </label>
      </div>
      <label className="grid gap-2 text-sm font-medium text-ink">
        Summary
        <textarea
          name="summary"
          defaultValue={job?.summary}
          className="min-h-24 rounded-2xl border border-black/10 px-4 py-3 outline-none"
          placeholder="Lead product design for recruiter workflows."
          required
        />
      </label>
      <label className="grid gap-2 text-sm font-medium text-ink">
        Description
        <textarea
          name="description"
          defaultValue={job?.description}
          className="min-h-40 rounded-2xl border border-black/10 px-4 py-3 outline-none"
          placeholder="Detail responsibilities, impact, and candidate profile."
          required
        />
      </label>
      <div className="flex justify-end">
        <button className="rounded-full bg-ink px-5 py-3 text-sm font-semibold text-white hover:bg-pine">
          {job ? "Save changes" : "Create job"}
        </button>
      </div>
    </form>
  );
}
