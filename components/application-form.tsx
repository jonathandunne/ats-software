import { createApplication } from "@/app/actions";

export function ApplicationForm({ jobId }: { jobId: string }) {
  return (
    <form action={createApplication} className="panel grid gap-5 p-6 sm:p-8">
      <input type="hidden" name="jobId" value={jobId} />
      <div className="grid gap-5 sm:grid-cols-2">
        <label className="grid gap-2 text-sm font-medium text-ink">
          Full name
          <input name="name" className="rounded-2xl border border-black/10 px-4 py-3 outline-none" required />
        </label>
        <label className="grid gap-2 text-sm font-medium text-ink">
          Email
          <input
            name="email"
            type="email"
            className="rounded-2xl border border-black/10 px-4 py-3 outline-none"
            required
          />
        </label>
      </div>
      <label className="grid gap-2 text-sm font-medium text-ink">
        Resume URL
        <input
          name="resumeUrl"
          type="url"
          className="rounded-2xl border border-black/10 px-4 py-3 outline-none"
          placeholder="https://example.com/resume"
          required
        />
      </label>
      <label className="grid gap-2 text-sm font-medium text-ink">
        Cover note
        <textarea
          name="coverNote"
          className="min-h-32 rounded-2xl border border-black/10 px-4 py-3 outline-none"
          placeholder="Share relevant experience and what stands out about this role."
          required
        />
      </label>
      <div className="flex justify-end">
        <button className="rounded-full bg-ink px-5 py-3 text-sm font-semibold text-white hover:bg-pine">
          Submit application
        </button>
      </div>
    </form>
  );
}
