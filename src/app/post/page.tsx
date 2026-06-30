"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import Header from "@/components/Header";
import { addJob } from "@/lib/store";
import { JobType, Workplace } from "@/lib/types";

const TYPES: JobType[] = ["Full-time", "Part-time", "Contract", "Internship"];
const PLACES: Workplace[] = ["Onsite", "Remote", "Hybrid"];

export default function PostJobPage() {
  const router = useRouter();
  const [submitted, setSubmitted] = useState(false);
  const [form, setForm] = useState({
    title: "",
    company: "",
    location: "",
    workplace: "Onsite" as Workplace,
    type: "Full-time" as JobType,
    salaryMin: "",
    salaryMax: "",
    currency: "INR",
    tags: "",
    description: "",
    applyUrl: "",
  });
  const [error, setError] = useState<string | null>(null);

  function update<K extends keyof typeof form>(key: K, value: (typeof form)[K]) {
    setForm((f) => ({ ...f, [key]: value }));
  }

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    if (!form.title.trim() || !form.company.trim() || !form.description.trim()) {
      setError("Title, company, and description are required.");
      return;
    }
    setError(null);
    const job = addJob({
      title: form.title.trim(),
      company: form.company.trim(),
      location: form.location.trim() || "Not specified",
      workplace: form.workplace,
      type: form.type,
      salaryMin: form.salaryMin ? Number(form.salaryMin) : undefined,
      salaryMax: form.salaryMax ? Number(form.salaryMax) : undefined,
      currency: form.currency,
      tags: form.tags
        .split(",")
        .map((t) => t.trim())
        .filter(Boolean),
      description: form.description.trim(),
      applyUrl: form.applyUrl.trim() || undefined,
    });
    setSubmitted(true);
    setTimeout(() => router.push(`/jobs/${job.id}`), 700);
  }

  return (
    <div className="min-h-screen">
      <Header />
      <main className="mx-auto max-w-2xl px-5 sm:px-8 py-10 sm:py-14">
        <p className="font-mono text-xs uppercase tracking-widest text-teal mb-3">
          New entry
        </p>
        <h1 className="font-display text-3xl sm:text-4xl">File a listing</h1>
        <p className="text-ink-soft mt-2 leading-relaxed">
          A few details, filed plainly. It will appear at the top of the index
          immediately.
        </p>

        <form onSubmit={handleSubmit} className="mt-8 space-y-6">
          <div className="grid sm:grid-cols-2 gap-5">
            <Field label="Job title *">
              <input
                value={form.title}
                onChange={(e) => update("title", e.target.value)}
                className="field"
                placeholder="Frontend Engineer"
              />
            </Field>
            <Field label="Company *">
              <input
                value={form.company}
                onChange={(e) => update("company", e.target.value)}
                className="field"
                placeholder="Loomwork"
              />
            </Field>
            <Field label="Location">
              <input
                value={form.location}
                onChange={(e) => update("location", e.target.value)}
                className="field"
                placeholder="Hyderabad, IN"
              />
            </Field>
            <Field label="Workplace">
              <select
                value={form.workplace}
                onChange={(e) => update("workplace", e.target.value as Workplace)}
                className="field"
              >
                {PLACES.map((p) => (
                  <option key={p} value={p}>
                    {p}
                  </option>
                ))}
              </select>
            </Field>
            <Field label="Type">
              <select
                value={form.type}
                onChange={(e) => update("type", e.target.value as JobType)}
                className="field"
              >
                {TYPES.map((t) => (
                  <option key={t} value={t}>
                    {t}
                  </option>
                ))}
              </select>
            </Field>
            <Field label="Currency">
              <select
                value={form.currency}
                onChange={(e) => update("currency", e.target.value)}
                className="field"
              >
                <option value="INR">INR</option>
                <option value="USD">USD</option>
                <option value="EUR">EUR</option>
              </select>
            </Field>
            <Field label="Salary min">
              <input
                type="number"
                value={form.salaryMin}
                onChange={(e) => update("salaryMin", e.target.value)}
                className="field"
                placeholder="1200000"
              />
            </Field>
            <Field label="Salary max">
              <input
                type="number"
                value={form.salaryMax}
                onChange={(e) => update("salaryMax", e.target.value)}
                className="field"
                placeholder="1800000"
              />
            </Field>
          </div>

          <Field label="Tags (comma separated)">
            <input
              value={form.tags}
              onChange={(e) => update("tags", e.target.value)}
              className="field"
              placeholder="React, TypeScript, CSS"
            />
          </Field>

          <Field label="Description *">
            <textarea
              value={form.description}
              onChange={(e) => update("description", e.target.value)}
              className="field min-h-32"
              placeholder="What the role involves, day to day…"
            />
          </Field>

          <Field label="Apply link">
            <input
              value={form.applyUrl}
              onChange={(e) => update("applyUrl", e.target.value)}
              className="field"
              placeholder="https://…"
            />
          </Field>

          {error && (
            <p className="font-mono text-xs text-stamp">{error}</p>
          )}

          <div className="flex items-center gap-4 pt-2">
            <button
              type="submit"
              className="font-mono text-xs uppercase tracking-wide bg-ink text-paper px-5 py-3 hover:bg-ink-soft transition-colors"
            >
              File this listing
            </button>
            {submitted && (
              <span className="stamp font-mono text-xs uppercase text-stamp border border-stamp px-2 py-1 -rotate-6 inline-block">
                Filed ✓
              </span>
            )}
          </div>
        </form>
      </main>
      <style>{`
        .field {
          width: 100%;
          background: transparent;
          border: 1px solid var(--rule);
          padding: 0.625rem 0.875rem;
          font-size: 0.875rem;
        }
        .field:focus {
          outline: none;
          border-color: var(--ink);
        }
      `}</style>
    </div>
  );
}

function Field({ label, children }: { label: string; children: React.ReactNode }) {
  return (
    <label className="block">
      <span className="font-mono text-[11px] uppercase tracking-wide text-ink-soft block mb-1.5">
        {label}
      </span>
      {children}
    </label>
  );
}
