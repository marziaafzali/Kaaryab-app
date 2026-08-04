"use client";

import Link from "next/link";
import { MapPin, CalendarDays, Building2, Heart } from "lucide-react";
import { useSaved } from "@/context/SavedContext";
import CategoryBadge from "@/components/shared/CategoryBadge";
import DeadlineBadge from "@/components/shared/DeadlineBadge";
import NewBadge from "@/components/shared/NewBadge";
import { motion } from "framer-motion";

export default function OpportunityCard({ opportunity }) {
  const { toggleSaved, isSaved } = useSaved();
  return (
    <motion.div
  initial={{ opacity: 0, y: 30 }}
  animate={{ opacity: 1, y: 0 }}
  transition={{ duration: 0.4 }}
  whileHover={{
    scale: 1.02,
    y: -6,
  }}
  className="overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-md dark:border-slate-700 dark:bg-slate-900"
>
      
      {/* Category Badge */}
      <div className="flex flex-wrap items-center justify-between gap-2 p-4">
      <div className="flex items-center gap-2 flex-wrap">
  <CategoryBadge category={opportunity.category} />

  {opportunity.featured && (
    <span className="rounded-full bg-yellow-100 px-3 py-1 text-sm font-semibold text-yellow-700 dark:bg-yellow-900 dark:text-yellow-300">
      ⭐ Featured
    </span>
  )}

  <NewBadge id={opportunity.id} />
</div>

<DeadlineBadge deadline={opportunity.deadline} />
      </div>

      {/* Card Content */}
      <div className="px-6 pb-6">

        <h2 className="mb-2 text-2xl font-bold">
          {opportunity.title}
        </h2>

        <div className="mb-2 flex items-center gap-2 text-slate-600 dark:text-slate-400">
          <Building2 size={18} />
          {opportunity.organization}
        </div>

        <div className="mb-2 flex items-center gap-2 text-slate-600 dark:text-slate-400">
          <MapPin size={18} />
          {opportunity.location}
        </div>

        <div className="mb-4 flex items-center gap-2 text-slate-600 dark:text-slate-400">
          <CalendarDays size={18} />
          Deadline: {opportunity.deadline}
        </div>

        <p className="mb-5 text-slate-600 dark:text-slate-400">
          {opportunity.description}
        </p>

        {/* Tags */}
        <div className="mb-5 flex flex-wrap gap-2">
          {opportunity.tags.map((tag) => (
            <span
              key={tag}
              className="rounded-full bg-slate-100 px-3 py-1 text-xs dark:bg-slate-800"
            >
              {tag}
            </span>
          ))}
        </div>

        {/* Button */}
        <div className="flex items-center gap-3">

  <motion.div whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }}>
  <Link

    href={`/opportunities/${opportunity.id}`}
    className="rounded-xl bg-blue-600 px-5 py-3 font-semibold text-white transition hover:bg-blue-700"
  >
    View Details
  </Link>
</motion.div>


 <button
  onClick={() => toggleSaved(opportunity)}
  title={isSaved(opportunity.id) ? "Remove from Saved" : "Save Opportunity"}
  className="rounded-xl border p-3 transition hover:bg-slate-100 dark:hover:bg-slate-800"
>
  <Heart
    size={20}
    className={`transition ${
      isSaved(opportunity.id)
        ? "fill-red-500 text-red-500"
        : "text-slate-500 hover:text-red-500"
    }`}
  />
</button>

</div>

      </div>
    </motion.div>
  );
}