"use client";

import { motion } from "framer-motion";
import { FileText, Sparkles, Tag, TrendingUp } from "lucide-react";
import { Card } from "@/components/ui/card";

interface StatsCardsProps {
  totalNotes: number;
  aiUsageTotal: number;
  topTags: { tag: string; count: number }[];
}

export function StatsCards({
  totalNotes,
  aiUsageTotal,
  topTags,
}: StatsCardsProps) {
  const cards = [
    {
      label: "Total Notes",
      value: totalNotes,
      icon: FileText,
      color: "text-violet-600 bg-violet-100 dark:bg-violet-900/30",
    },
    {
      label: "AI Usage",
      value: aiUsageTotal,
      icon: Sparkles,
      color: "text-amber-600 bg-amber-100 dark:bg-amber-900/30",
    },
    {
      label: "Top Tag",
      value: topTags[0]?.tag || "—",
      icon: Tag,
      color: "text-emerald-600 bg-emerald-100 dark:bg-emerald-900/30",
    },
    {
      label: "Tags Used",
      value: topTags.length,
      icon: TrendingUp,
      color: "text-sky-600 bg-sky-100 dark:bg-sky-900/30",
    },
  ];

  return (
    <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
      {cards.map((card, i) => (
        <motion.div
          key={card.label}
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: i * 0.05 }}
        >
          <Card className="flex items-center gap-4 p-5">
            <div
              className={`flex h-11 w-11 items-center justify-center rounded-xl ${card.color}`}
            >
              <card.icon className="h-5 w-5" />
            </div>
            <div>
              <p className="text-xs text-slate-500">{card.label}</p>
              <p className="text-2xl font-bold text-slate-900 dark:text-white">
                {card.value}
              </p>
            </div>
          </Card>
        </motion.div>
      ))}
    </div>
  );
}
