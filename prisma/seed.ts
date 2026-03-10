import { PrismaClient, ApplicationStage, JobStatus } from "@prisma/client";

const prisma = new PrismaClient();

async function main() {
  await prisma.application.deleteMany();
  await prisma.job.deleteMany();

  const jobs = await prisma.$transaction([
    prisma.job.create({
      data: {
        title: "Senior Product Designer",
        department: "Design",
        location: "Remote - US",
        type: "Full-time",
        salaryRange: "$145k - $175k",
        status: JobStatus.OPEN,
        summary: "Lead product design for recruiter workflows and candidate experiences.",
        description:
          "Shape end-to-end UX across sourcing, pipeline review, and application flows. Partner closely with product and engineering.",
      },
    }),
    prisma.job.create({
      data: {
        title: "Founding Full-Stack Engineer",
        department: "Engineering",
        location: "New York, NY",
        type: "Full-time",
        salaryRange: "$160k - $195k",
        status: JobStatus.OPEN,
        summary: "Build the core ATS platform spanning backend systems and polished frontend delivery.",
        description:
          "Own product architecture, deliver customer-facing features, and improve hiring analytics and automation foundations.",
      },
    }),
    prisma.job.create({
      data: {
        title: "Technical Recruiter",
        department: "Talent",
        location: "Austin, TX",
        type: "Hybrid",
        salaryRange: "$95k - $120k",
        status: JobStatus.PAUSED,
        summary: "Run full-cycle recruiting for engineering and go-to-market teams.",
        description:
          "Source candidates, partner with hiring managers, and keep candidate experience quality high across each pipeline stage.",
      },
    }),
  ]);

  await prisma.application.createMany({
    data: [
      {
        jobId: jobs[0].id,
        name: "Maya Chen",
        email: "maya.chen@example.com",
        resumeUrl: "https://example.com/resumes/maya-chen",
        coverNote: "I build clear interfaces for high-volume operational workflows.",
        stage: ApplicationStage.INTERVIEW,
      },
      {
        jobId: jobs[0].id,
        name: "Avery Brooks",
        email: "avery.brooks@example.com",
        resumeUrl: "https://example.com/resumes/avery-brooks",
        coverNote: "I focus on systems thinking and product quality across teams.",
        stage: ApplicationStage.SCREEN,
      },
      {
        jobId: jobs[1].id,
        name: "Noah Patel",
        email: "noah.patel@example.com",
        resumeUrl: "https://example.com/resumes/noah-patel",
        coverNote: "I like shipping practical internal tools with strong DX.",
        stage: ApplicationStage.APPLIED,
      },
      {
        jobId: jobs[1].id,
        name: "Jordan Rivera",
        email: "jordan.rivera@example.com",
        resumeUrl: "https://example.com/resumes/jordan-rivera",
        coverNote: "I have built early-stage SaaS products with Prisma and Next.js.",
        stage: ApplicationStage.OFFER,
      },
    ],
  });
}

main()
  .then(async () => {
    await prisma.$disconnect();
  })
  .catch(async (error) => {
    console.error(error);
    await prisma.$disconnect();
    process.exit(1);
  });
