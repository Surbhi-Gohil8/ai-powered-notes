"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { formatDistanceToNow } from "date-fns";
import { motion } from "framer-motion";
import { ArrowRight, Sparkles } from "lucide-react";
import { StatsCards } from "@/components/dashboard/stats-cards";
import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { apiFetch } from "@/services/api";
import type { Note } from "@/types";

interface DashboardData {
  totalNotes: number;
  aiUsageTotal: number;
  weeklyActivity: { day: string; count: number }[];
  topTags: { tag: string; count: number }[];
  recentNotes: Note[];
  insights: string[];
}

export default function DashboardPage() {
  const [data, setData] = useState<DashboardData | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    apiFetch<DashboardData>("/api/dashboard/stats")
      .then(setData)
      .catch(console.error)
      .finally(() => setLoading(false));
  }, []);

  if (loading) {
    return (
      <div className="p-8">
        <div className="h-8 w-48 animate-pulse rounded bg-slate-200 dark:bg-slate-800" />
      </div>
    );
  }

  const maxActivity = Math.max(
    ...(data?.weeklyActivity.map((d) => d.count) || [1]),
    1
  );

  return (
    <div className="p-6 lg:p-8">
      <div className="mb-8">
        <h1 className="text-2xl font-bold text-slate-900 dark:text-white">
          Dashboard
        </h1>
        <p className="text-sm text-slate-500">
          Your productivity overview and AI insights
        </p>
      </div>

      {data && (
        <>
          <StatsCards
            totalNotes={data.totalNotes}
            aiUsageTotal={data.aiUsageTotal}
            topTags={data.topTags}
          />

          <div className="mt-8 grid gap-6 lg:grid-cols-2">
            <Card>
              <h2 className="mb-4 text-sm font-semibold text-slate-900 dark:text-white">
                Weekly Activity
              </h2>
              <div className="flex h-40 items-end gap-2">
                {data.weeklyActivity.map((d) => (
                  <div key={d.day} className="flex flex-1 flex-col items-center gap-2">
                    <div
                      className="w-full rounded-t-md bg-violet-500 transition-all"
                      style={{
                        height: `${Math.max((d.count / maxActivity) * 100, 4)}%`,
                      }}
                    />
                    <span className="text-xs text-slate-500">{d.day}</span>
                  </div>
                ))}
              </div>
            </Card>

            <Card>
              <h2 className="mb-4 flex items-center gap-2 text-sm font-semibold">
                <Sparkles className="h-4 w-4 text-violet-500" />
                AI Productivity Insights
              </h2>
              <ul className="space-y-3">
                {data.insights.map((insight, i) => (
                  <motion.li
                    key={i}
                    initial={{ opacity: 0, x: -8 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: i * 0.1 }}
                    className="rounded-lg bg-violet-50 px-3 py-2 text-sm text-slate-700 dark:bg-violet-900/20 dark:text-slate-300"
                  >
                    {insight}
                  </motion.li>
                ))}
              </ul>
            </Card>
          </div>

          <Card className="mt-6">
            <div className="mb-4 flex items-center justify-between">
              <h2 className="text-sm font-semibold">Recently edited</h2>
              <Link
                href="/notes"
                className="flex items-center gap-1 text-sm text-violet-600 hover:underline"
              >
                View all <ArrowRight className="h-4 w-4" />
              </Link>
            </div>
            {data.recentNotes.length === 0 ? (
              <p className="text-sm text-slate-500">No notes yet.</p>
            ) : (
              <div className="space-y-3">
                {data.recentNotes.map((note) => (
                  <Link
                    key={note._id}
                    href="/notes"
                    className="flex items-center justify-between rounded-lg border border-slate-100 px-4 py-3 transition-colors hover:bg-slate-50 dark:border-slate-800 dark:hover:bg-slate-800/50"
                  >
                    <div>
                      <p className="font-medium text-slate-900 dark:text-white">
                        {note.title}
                      </p>
                      <p className="text-xs text-slate-500">
                        {formatDistanceToNow(new Date(note.updatedAt), {
                          addSuffix: true,
                        })}
                      </p>
                    </div>
                    <div className="flex gap-1">
                      {note.tags.slice(0, 2).map((tag) => (
                        <Badge key={tag}>{tag}</Badge>
                      ))}
                    </div>
                  </Link>
                ))}
              </div>
            )}
          </Card>
        </>
      )}
    </div>
  );
}
