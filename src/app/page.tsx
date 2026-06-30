"use client";

import { useEffect, useMemo, useState } from "react";
import Header from "@/components/Header";
import JobCard from "@/components/JobCard";
import { getJobs } from "@/lib/store";
import { Job, JobType, Workplace } from "@/lib/types";

const TYPES: JobType[] = ["Full-time", "Part-time", "Contract", "Internship"];
const PLACES: Workplace[] = ["Onsite", "Remote", "Hybrid"];

export default function Home() {
  const [jobs, setJobs] = useState<Job[]>([]);
  const [query, setQuery] = useState("");
  const [type, setType] = useState<JobType | "All">("All");
  const [place, setPlace] = useState<Workplace | "All">("All");
  const [loaded, setLoaded] = useState(false);

  useEffect(() => {
    setJobs(getJobs());
    setLoaded(true);
  }, []);

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return jobs.filter((j) => {
      const matchesQuery =
        !q ||
        j.title.toLowerCase().includes(q) ||
        j.company.toLowerCase().includes(q) ||
        j.tags.some((t) => t.toLowerCase().includes(q));
      const matchesType = type === "All" || j.type === type;
      const matchesPlace = place === "All" || j.workplace === place;
      return matchesQuery && matchesType && matchesPlace;
    });
  }, [jobs, query, type, place]);

  return (
    <div className="min-h-screen">
      <Header />

      <main className="mx-auto max-w-5xl px-5 sm:px-8">
        <section className="py-12 sm:py-16 border-b border-rule">
          <p className="font-mono text-xs uppercase tracking-widest text-teal mb-3">
            Vol. 1 — Open Roles
          </p>
          <h1 className="font-display text-4xl sm:text-5xl leading-[1.1] max-w-2xl">
            A small, well-kept index of work worth doing.
          </h1>
          <p className="text-ink-soft mt-4 max-w-xl leading-relaxed">
            No noise, no algorithm deciding what you see first — just every
            listing, filed by number, searchable by hand.
          </p>
        </section>

        <section className="py-6 sticky top-0 bg-paper/95 backdrop-blur-sm z-10 border-b border-rule">
          <div className="flex flex-col sm:flex-row gap-3 sm:items-center">
            <input
              type="text"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Search by title, company, or tag…"
              className="flex-1 bg-transparent border border-rule px-4 py-2.5 text-sm placeholder:text-ink-soft/50 focus:outline-none focus:border-ink"
            />
            <div className="flex gap-2 overflow-x-auto">
              <select
                value={type}
                onChange={(e) => setType(e.target.value as JobType | "All")}
                className="font-mono text-xs uppercase border border-rule px-3 py-2.5 bg-paper focus:outline-none focus:border-ink"
              >
                <option value="All">All types</option>
                {TYPES.map((t) => (
                  <option key={t} value={t}>
                    {t}
                  </option>
                ))}
              </select>
              <select
                value={place}
                onChange={(e) => setPlace(e.target.value as Workplace | "All")}
                className="font-mono text-xs uppercase border border-rule px-3 py-2.5 bg-paper focus:outline-none focus:border-ink"
              >
                <option value="All">Anywhere</option>
                {PLACES.map((p) => (
                  <option key={p} value={p}>
                    {p}
                  </option>
                ))}
              </select>
            </div>
          </div>
          <p className="font-mono text-[11px] text-ink-soft/70 mt-3">
            {loaded ? `${filtered.length} listing${filtered.length === 1 ? "" : "s"} on file` : "Reading the index…"}
          </p>
        </section>

        <section className="py-8 sm:py-10">
          {loaded && filtered.length === 0 && (
            <div className="border border-dashed border-rule px-6 py-12 text-center">
              <p className="font-display italic text-xl text-ink-soft">
                Nothing matches that search.
              </p>
              <p className="text-sm text-ink-soft mt-2">
                Try a broader term, or{" "}
                <button
                  onClick={() => {
                    setQuery("");
                    setType("All");
                    setPlace("All");
                  }}
                  className="underline decoration-amber decoration-2 underline-offset-2"
                >
                  clear the filters
                </button>
                .
              </p>
            </div>
          )}
          <div className="grid grid-cols-1 gap-4">
            {filtered.map((job) => (
              <JobCard key={job.id} job={job} />
            ))}
          </div>
        </section>
      </main>

      <footer className="border-t border-rule mt-10">
        <div className="mx-auto max-w-5xl px-5 sm:px-8 py-8 font-mono text-[11px] text-ink-soft/70 flex justify-between">
          <span>Index — filed entirely in your browser</span>
          <span>{jobs.length} total entries</span>
        </div>
      </footer>
    </div>
  );
}
