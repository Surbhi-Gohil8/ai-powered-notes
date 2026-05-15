import { notFound } from "next/navigation";
import { Sparkles } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { connectDB } from "@/lib/mongodb";
import { Note } from "@/models/Note";

async function getPublicNote(slug: string) {
  await connectDB();
  const note = await Note.findOne({ publicSlug: slug, isPublic: true }).lean();
  if (!note) return null;
  return {
    title: note.title,
    content: note.content,
    tags: note.tags,
    category: note.category,
    summary: note.summary,
    actionItems: note.actionItems,
    updatedAt: note.updatedAt.toISOString(),
  };
}

export default async function PublicNotePage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const note = await getPublicNote(slug);
  if (!note) notFound();

  return (
    <div className="min-h-screen bg-gradient-to-b from-slate-50 to-white dark:from-slate-950 dark:to-slate-900">
      <header className="border-b border-slate-200 bg-white/80 backdrop-blur dark:border-slate-800 dark:bg-slate-950/80">
        <div className="mx-auto flex max-w-3xl items-center gap-2 px-6 py-4">
          <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-violet-600 text-white">
            <Sparkles className="h-4 w-4" />
          </div>
          <span className="text-sm font-semibold text-slate-600">
            Peblo — Shared Note
          </span>
        </div>
      </header>

      <article className="mx-auto max-w-3xl px-6 py-10">
        <div className="mb-4 flex flex-wrap gap-2">
          <Badge>{note.category}</Badge>
          {note.tags.map((tag) => (
            <Badge key={tag} className="bg-slate-100 text-slate-600 dark:bg-slate-800">
              {tag}
            </Badge>
          ))}
        </div>
        <h1 className="mb-6 text-3xl font-bold text-slate-900 dark:text-white">
          {note.title}
        </h1>

        {note.summary && (
          <div className="mb-8 rounded-xl border border-violet-200 bg-violet-50 p-5 dark:border-violet-800 dark:bg-violet-900/20">
            <h2 className="mb-2 flex items-center gap-2 text-sm font-semibold text-violet-700 dark:text-violet-300">
              <Sparkles className="h-4 w-4" />
              AI Summary
            </h2>
            <p className="text-sm text-slate-700 dark:text-slate-300">
              {note.summary}
            </p>
            {note.actionItems && note.actionItems.length > 0 && (
              <ul className="mt-4 space-y-2">
                {note.actionItems.map((item, i) => (
                  <li
                    key={i}
                    className="rounded-lg bg-white px-3 py-2 text-sm dark:bg-slate-800"
                  >
                    {item}
                  </li>
                ))}
              </ul>
            )}
          </div>
        )}

        <div className="prose prose-slate max-w-none dark:prose-invert">
          <p className="whitespace-pre-wrap text-slate-700 dark:text-slate-300">
            {note.content}
          </p>
        </div>

        <p className="mt-8 text-xs text-slate-400">
          Read-only · Last updated{" "}
          {new Date(note.updatedAt).toLocaleDateString()}
        </p>
      </article>
    </div>
  );
}
