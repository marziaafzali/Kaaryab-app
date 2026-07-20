import Link from "next/link";
import { MapPin, CalendarDays, Building2 } from "lucide-react";

export default function OpportunityCard({ opportunity }) {
  return (
    <div className="overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-md transition duration-300 hover:-translate-y-2 hover:shadow-xl dark:border-slate-700 dark:bg-slate-900">
      
      {/* Category Badge */}
      <div className="flex justify-between p-4">
        <span className="rounded-full bg-blue-100 px-3 py-1 text-sm font-semibold text-blue-700 dark:bg-blue-900 dark:text-blue-200">
          {opportunity.category}
        </span>

        {opportunity.featured && (
          <span className="rounded-full bg-yellow-100 px-3 py-1 text-sm font-semibold text-yellow-700 dark:bg-yellow-900 dark:text-yellow-200">
            Featured
          </span>
        )}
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
        <Link
          href={`/opportunities/${opportunity.id}`}
          className="inline-block rounded-xl bg-blue-600 px-5 py-3 font-semibold text-white transition hover:bg-blue-700"
        >
          View Details
        </Link>

      </div>
    </div>
  );
}