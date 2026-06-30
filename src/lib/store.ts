import { Job } from "./types";

const STORAGE_KEY = "index.jobs.v1";

export const SEED_JOBS: Job[] = [
  {
    id: "j-001",
    index: 1,
    title: "Frontend Engineer",
    company: "Loomwork",
    location: "Hyderabad, IN",
    workplace: "Hybrid",
    type: "Full-time",
    salaryMin: 1200000,
    salaryMax: 1800000,
    currency: "INR",
    tags: ["React", "TypeScript", "CSS"],
    description:
      "Build and maintain the customer-facing dashboard. You'll work closely with design to ship accessible, fast interfaces, and pair with backend engineers on the APIs that feed them.",
    postedAt: "2026-06-24",
  },
  {
    id: "j-002",
    index: 2,
    title: "Backend Engineer, Payments",
    company: "Northbridge",
    location: "Bengaluru, IN",
    workplace: "Onsite",
    type: "Full-time",
    salaryMin: 1800000,
    salaryMax: 2600000,
    currency: "INR",
    tags: ["Node.js", "PostgreSQL", "Stripe"],
    description:
      "Own the ledger service that reconciles every transaction on the platform. Strong fundamentals in distributed systems and a healthy fear of double-counting money required.",
    postedAt: "2026-06-22",
  },
  {
    id: "j-003",
    index: 3,
    title: "Product Designer",
    company: "Studio Far",
    location: "Remote",
    workplace: "Remote",
    type: "Contract",
    salaryMin: 80000,
    salaryMax: 110000,
    currency: "USD",
    tags: ["Figma", "Design Systems", "Research"],
    description:
      "A six-month contract to rebuild our design system from the component up. You'll run a small number of user interviews each month and translate findings directly into shipped UI.",
    postedAt: "2026-06-20",
  },
  {
    id: "j-004",
    index: 4,
    title: "Data Analyst Intern",
    company: "Civic Metrics",
    location: "Pune, IN",
    workplace: "Hybrid",
    type: "Internship",
    salaryMin: 25000,
    salaryMax: 35000,
    currency: "INR",
    tags: ["SQL", "Python", "Dashboards"],
    description:
      "A three-month internship building public-facing dashboards from municipal open data. Comfort with SQL is required; comfort with ambiguous, messy datasets is a plus.",
    postedAt: "2026-06-18",
  },
  {
    id: "j-005",
    index: 5,
    title: "DevOps Engineer",
    company: "Northbridge",
    location: "Hyderabad, IN",
    workplace: "Onsite",
    type: "Full-time",
    salaryMin: 1500000,
    salaryMax: 2200000,
    currency: "INR",
    tags: ["AWS", "Terraform", "CI/CD"],
    description:
      "Maintain the pipelines that ship code to production a dozen times a day. You'll be the first call when a deploy goes sideways at 2am, so we keep the on-call rotation fair and well-paid.",
    postedAt: "2026-06-15",
  },
];

function readAll(): Job[] {
  if (typeof window === "undefined") return SEED_JOBS;
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (!raw) {
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(SEED_JOBS));
      return SEED_JOBS;
    }
    return JSON.parse(raw) as Job[];
  } catch {
    return SEED_JOBS;
  }
}

function writeAll(jobs: Job[]) {
  if (typeof window === "undefined") return;
  window.localStorage.setItem(STORAGE_KEY, JSON.stringify(jobs));
}

export function getJobs(): Job[] {
  return readAll().sort((a, b) => (a.postedAt < b.postedAt ? 1 : -1));
}

export function getJob(id: string): Job | undefined {
  return readAll().find((j) => j.id === id);
}

export function addJob(job: Omit<Job, "id" | "index" | "postedAt">): Job {
  const all = readAll();
  const nextIndex = all.reduce((m, j) => Math.max(m, j.index), 0) + 1;
  const newJob: Job = {
    ...job,
    id: `j-${String(nextIndex).padStart(3, "0")}-${Date.now().toString(36)}`,
    index: nextIndex,
    postedAt: new Date().toISOString().slice(0, 10),
  };
  writeAll([...all, newJob]);
  return newJob;
}

export function deleteJob(id: string) {
  writeAll(readAll().filter((j) => j.id !== id));
}

export function formatSalary(job: Job): string | null {
  if (!job.salaryMin && !job.salaryMax) return null;
  const sym = job.currency === "USD" ? "$" : job.currency === "INR" ? "₹" : "";
  const fmt = (n: number) =>
    job.currency === "INR" ? `${(n / 100000).toFixed(1)}L` : n.toLocaleString();
  if (job.salaryMin && job.salaryMax) return `${sym}${fmt(job.salaryMin)} – ${sym}${fmt(job.salaryMax)}`;
  return `${sym}${fmt(job.salaryMin ?? job.salaryMax ?? 0)}`;
}
