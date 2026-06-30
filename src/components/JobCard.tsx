import Link from "next/link";
import { Job } from "@/lib/types";
import { formatSalary } from "@/lib/store";

export default function JobCard({ job }: { job: Job }) {
  const salary = formatSalary(job);
  return (
    <Link
      href={`/jobs/${job.id}`}
      className="catalog-card group block pl-9 pr-5 py-5 sm:pl-10 sm:pr-6 transition-shadow hover:shadow-[0_2px_0_0_var(--ink)]"
    >
      <div className="flex items-start justify-between gap-4">
        <div className="min-w-0">
          <div className="font-mono text-[11px] text-ink-soft/70 mb-1">
            No. {String(job.index).padStart(3, "0")} — filed {job.postedAt}
          </div>
          <h2 className="font-display text-xl sm:text-2xl leading-snug group-hover:underline decoration-amber decoration-2 underline-offset-4">
            {job.title}
          </h2>
          <p className="text-sm text-ink-soft mt-1">
            {job.company} · {job.location}
          </p>
        </div>
        <div className="text-right shrink-0">
          <span className="inline-block font-mono text-[11px] uppercase border border-teal text-teal px-2 py-1">
            {job.workplace}
          </span>
        </div>
      </div>

      <p className="text-sm leading-relaxed text-ink-soft mt-3 line-clamp-2">
        {job.description}
      </p>

      <div className="mt-4 flex flex-wrap items-center gap-x-4 gap-y-2 font-mono text-[11px] text-ink-soft">
        <span className="uppercase">{job.type}</span>
        {salary && (
          <>
            <span className="text-rule">·</span>
            <span>{salary}</span>
          </>
        )}
        {job.tags.length > 0 && <span className="text-rule">·</span>}
        {job.tags.map((tag) => (
          <span key={tag} className="text-ink/70">
            #{tag.toLowerCase().replace(/\s+/g, "")}
          </span>
        ))}
      </div>
    </Link>
  );
}
