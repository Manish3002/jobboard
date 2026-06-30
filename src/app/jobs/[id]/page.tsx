"use client";

import { useEffect, useState } from "react";
import { useParams, useRouter } from "next/navigation";
import Link from "next/link";
import Header from "@/components/Header";
import { getJob, formatSalary, deleteJob } from "@/lib/store";
import { Job } from "@/lib/types";

export default function JobDetailPage() {
  const params = useParams<{ id: string }>();
  const router = useRouter();
  const [job, setJob] = useState<Job | null | undefined>(undefined);

  useEffect(() => {
    setJob(getJob(params.id) ?? null);
  }, [params.id]);

  if (job === undefined) {
    return (
      <div className="min-h-screen">
        <Header />
        <main className="mx-auto max-w-3xl px-5 sm:px-8 py-16 font-mono text-sm text-ink-soft">
          Reading the card…
        </main>
      </div>
    );
  }

  if (job === null) {
    return (
      <div className="min-h-screen">
        <Header />
        <main className="mx-auto max-w-3xl px-5 sm:px-8 py-16 text-center">
          <p className="font-display italic text-2xl text-ink-soft">
            No card filed under that number.
          </p>
          <Link href="/" className="inline-block mt-4 underline decoration-amber decoration-2 underline-offset-2 font-mono text-sm">
            Back to the index
          </Link>
        </main>
      </div>
    );
  }

  const salary = formatSalary(job);

  return (
    <div className="min-h-screen">
      <Header />
      <main className="mx-auto max-w-3xl px-5 sm:px-8 py-10 sm:py-14">
        <Link href="/" className="font-mono text-xs uppercase tracking-wide text-ink-soft hover:text-ink">
          ← Back to the index
        </Link>

        <div className="catalog-card mt-6 pl-9 pr-6 py-8 sm:pl-12 sm:pr-10 sm:py-10">
          <div className="flex items-start justify-between gap-4 flex-wrap">
            <div>
              <p className="font-mono text-[11px] text-ink-soft/70 mb-2">
                No. {String(job.index).padStart(3, "0")} — filed {job.postedAt}
              </p>
              <h1 className="font-display text-3xl sm:text-4xl leading-tight">
                {job.title}
              </h1>
              <p className="text-ink-soft mt-2">
                {job.company} · {job.location}
              </p>
            </div>
            <span className="inline-block font-mono text-[11px] uppercase border border-teal text-teal px-2 py-1 shrink-0">
              {job.workplace}
            </span>
          </div>

          <div className="flex flex-wrap gap-x-6 gap-y-2 font-mono text-xs text-ink-soft mt-6 pt-6 border-t border-rule">
            <div>
              <div className="text-ink-soft/60 uppercase text-[10px]">Type</div>
              <div className="text-ink mt-0.5">{job.type}</div>
            </div>
            {salary && (
              <div>
                <div className="text-ink-soft/60 uppercase text-[10px]">Salary</div>
                <div className="text-ink mt-0.5">{salary}</div>
              </div>
            )}
            <div>
              <div className="text-ink-soft/60 uppercase text-[10px]">Tags</div>
              <div className="text-ink mt-0.5">{job.tags.join(", ") || "—"}</div>
            </div>
          </div>

          <div className="mt-7 pt-7 border-t border-rule">
            <p className="text-sm leading-relaxed text-ink whitespace-pre-line">
              {job.description}
            </p>
          </div>

          <div className="mt-8 flex flex-wrap items-center gap-3">
            {job.applyUrl ? (
              <a
                href={job.applyUrl}
                target="_blank"
                rel="noreferrer"
                className="font-mono text-xs uppercase tracking-wide bg-ink text-paper px-4 py-2.5 hover:bg-ink-soft transition-colors"
              >
                Apply for this role
              </a>
            ) : (
              <span className="font-mono text-xs text-ink-soft">
                No application link provided — contact the company directly.
              </span>
            )}
            <button
              onClick={() => {
                if (confirm("Pull this card from the index? This can't be undone.")) {
                  deleteJob(job.id);
                  router.push("/");
                }
              }}
              className="font-mono text-xs uppercase tracking-wide text-stamp border border-stamp px-4 py-2.5 hover:bg-stamp hover:text-paper transition-colors"
            >
              Pull this listing
            </button>
          </div>
        </div>
      </main>
    </div>
  );
}
