import Link from "next/link";

export default function Header() {
  return (
    <header className="border-b border-rule">
      <div className="mx-auto max-w-5xl px-5 sm:px-8 py-6 flex items-center justify-between">
        <Link href="/" className="flex items-baseline gap-2 group">
          <span className="font-display italic text-2xl sm:text-3xl tracking-tight">
            Index
          </span>
          <span className="font-mono text-[11px] text-ink-soft/70 hidden sm:inline">
            — a job board
          </span>
        </Link>
        <Link
          href="/post"
          className="font-mono text-xs sm:text-sm uppercase tracking-wide border border-ink px-3.5 py-2 hover:bg-ink hover:text-paper transition-colors"
        >
          File a listing
        </Link>
      </div>
    </header>
  );
}
