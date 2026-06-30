export type JobType = "Full-time" | "Part-time" | "Contract" | "Internship";
export type Workplace = "Onsite" | "Remote" | "Hybrid";

export interface Job {
  id: string;
  index: number; // catalog number, e.g. 014
  title: string;
  company: string;
  location: string;
  workplace: Workplace;
  type: JobType;
  salaryMin?: number;
  salaryMax?: number;
  currency?: string;
  tags: string[];
  description: string;
  postedAt: string; // ISO date
  applyUrl?: string;
}
