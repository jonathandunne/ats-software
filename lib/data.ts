import { prisma } from "@/lib/prisma";

export async function getRecruiterDashboardData() {
  const jobs = await prisma.job.findMany({
    orderBy: { createdAt: "desc" },
    include: {
      applications: {
        orderBy: { createdAt: "desc" },
      },
    },
  });

  const applications = jobs.flatMap((job) =>
    job.applications.map((application) => ({
      ...application,
      jobTitle: job.title,
    })),
  );

  return {
    jobs,
    applications,
    metrics: {
      totalJobs: jobs.length,
      openJobs: jobs.filter((job) => job.status === "OPEN").length,
      totalApplicants: applications.length,
      activePipelines: jobs.filter((job) => job.applications.length > 0).length,
    },
  };
}

export async function getCandidateJobBoardData() {
  return prisma.job.findMany({
    where: { status: "OPEN" },
    orderBy: { createdAt: "desc" },
    include: {
      _count: {
        select: { applications: true },
      },
    },
  });
}
