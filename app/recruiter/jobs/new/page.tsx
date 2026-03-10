import { AppFrame } from "@/components/app-frame";
import { JobForm } from "@/components/job-form";

const nav = [
  { href: "/", label: "Entry" },
  { href: "/recruiter", label: "Dashboard" },
  { href: "/candidate", label: "Candidate portal" },
];

export default function NewJobPage() {
  return (
    <AppFrame
      eyebrow="Recruiter workspace"
      title="Create a job"
      description="Add a new role to the seeded workspace. Jobs are stored in the local SQLite database."
      nav={nav}
    >
      <JobForm />
    </AppFrame>
  );
}
