import Link from "next/link";
import {
  Sparkles,
  FileText,
  Search,
  Globe,
  BarChart3,
  ArrowRight,
} from "lucide-react";

const features = [
  {
    icon: FileText,
    title: "Smart Notes",
    description: "Create, edit, and auto-save notes with tags and categories.",
  },
  {
    icon: Sparkles,
    title: "AI Powered",
    description: "Summaries, action items, and title suggestions in one click.",
  },
  {
    icon: Search,
    title: "Instant Search",
    description: "Find notes instantly with keyword and tag filtering.",
  },
  {
    icon: Globe,
    title: "Public Sharing",
    description: "Share read-only notes with a public link.",
  },
  {
    icon: BarChart3,
    title: "Analytics",
    description: "Track activity, AI usage, and productivity insights.",
  },
];

export default function HomePage() {
  return (
    <div className="min-h-screen bg-gradient-to-b from-violet-50 via-white to-white dark:from-slate-950 dark:via-slate-900 dark:to-slate-950">
      <nav className="mx-auto flex max-w-6xl items-center justify-between px-6 py-6">
        <div className="flex items-center gap-2">
          <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-violet-600 text-white">
            <Sparkles className="h-5 w-5" />
          </div>
          <span className="text-lg font-bold text-slate-900 dark:text-white">
            Peblo Notes
          </span>
        </div>
        <div className="flex items-center gap-3">
          <Link
            href="/login"
            className="text-sm font-medium text-slate-600 hover:text-slate-900 dark:text-slate-400"
          >
            Sign in
          </Link>
          <Link
            href="/signup"
            className="rounded-lg bg-violet-600 px-4 py-2 text-sm font-medium text-white hover:bg-violet-500"
          >
            Get started
          </Link>
        </div>
      </nav>

      <section className="mx-auto max-w-6xl px-6 py-20 text-center">
        <div className="mb-6 inline-flex items-center gap-2 rounded-full bg-violet-100 px-4 py-1.5 text-sm font-medium text-violet-700 dark:bg-violet-900/30 dark:text-violet-300">
          <Sparkles className="h-4 w-4" />
          AI-Powered Notes Workspace
        </div>
        <h1 className="mx-auto max-w-3xl text-4xl font-bold tracking-tight text-slate-900 sm:text-5xl lg:text-6xl dark:text-white">
          Organize ideas.{" "}
          <span className="text-violet-600">Let AI do the rest.</span>
        </h1>
        <p className="mx-auto mt-6 max-w-2xl text-lg text-slate-600 dark:text-slate-400">
          Peblo AI Notes Workspace helps you create, search, summarize, and
          share notes with modern SaaS-grade productivity workflows.
        </p>
        <div className="mt-10 flex flex-wrap items-center justify-center gap-4">
          <Link
            href="/signup"
            className="inline-flex items-center gap-2 rounded-lg bg-violet-600 px-6 py-3 font-medium text-white hover:bg-violet-500"
          >
            Start for free
            <ArrowRight className="h-4 w-4" />
          </Link>
          <Link
            href="/login"
            className="rounded-lg border border-slate-200 px-6 py-3 font-medium text-slate-700 hover:bg-slate-50 dark:border-slate-700 dark:text-slate-300"
          >
            Sign in
          </Link>
        </div>
      </section>

      <section className="mx-auto grid max-w-6xl gap-6 px-6 pb-24 sm:grid-cols-2 lg:grid-cols-3">
        {features.map((f) => (
          <div
            key={f.title}
            className="rounded-xl border border-slate-200 bg-white p-6 shadow-sm dark:border-slate-800 dark:bg-slate-900"
          >
            <div className="mb-4 flex h-10 w-10 items-center justify-center rounded-lg bg-violet-100 text-violet-600 dark:bg-violet-900/30">
              <f.icon className="h-5 w-5" />
            </div>
            <h3 className="font-semibold text-slate-900 dark:text-white">
              {f.title}
            </h3>
            <p className="mt-2 text-sm text-slate-500">{f.description}</p>
          </div>
        ))}
      </section>
    </div>
  );
}
