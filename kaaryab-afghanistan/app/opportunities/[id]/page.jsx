"use client";

import { use } from "react";
import Link from "next/link";
import {
  ArrowLeft,
  Building2,
  CalendarDays,
  MapPin,
  Briefcase,
} from "lucide-react";

import Container from "@/components/shared/Container";
import { useOpportunities } from "@/context/OpportunityContext";

export default function OpportunityDetails({ params }) {
  const { id } = use(params);

  const { getOpportunity } = useOpportunities();

  const opportunity = getOpportunity(id);

  if (!opportunity) {
    return (
      <Container className="py-20">
        <h1 className="text-3xl font-bold">
          Opportunity not found
        </h1>
      </Container>
    );
  }

  return (
    <Container className="py-16">
      <Link
        href="/opportunities"
        className="mb-8 inline-flex items-center gap-2 text-blue-600 hover:underline"
      >
        <ArrowLeft size={18} />
        Back to Opportunities
      </Link>

      <div className="rounded-2xl border bg-white p-8 shadow-lg dark:bg-slate-900">
        <span className="rounded-full bg-blue-100 px-3 py-1 text-blue-700">
          {opportunity.category}
        </span>

        <h1 className="mt-5 text-4xl font-bold">{opportunity.title}</h1>

        <div className="mt-6 grid gap-4 md:grid-cols-2">
          <div className="flex items-center gap-2">
            <Building2 size={18} />
            {opportunity.organization}
          </div>

          <div className="flex items-center gap-2">
            <MapPin size={18} />
            {opportunity.location}
          </div>

          <div className="flex items-center gap-2">
            <Briefcase size={18} />
            {opportunity.type}
          </div>

          <div className="flex items-center gap-2">
            <CalendarDays size={18} />
            {opportunity.deadline}
          </div>
        </div>

        <div className="mt-10">
          <h2 className="mb-3 text-2xl font-bold">Description</h2>
          <p>{opportunity.description}</p>
        </div>

        <div className="mt-10">
          <h2 className="mb-3 text-2xl font-bold">Requirements</h2>
          <ul className="list-disc pl-6">
            {opportunity.requirements.map((req, index) => (
              <li key={index}>{req}</li>
            ))}
          </ul>
        </div>

        <div className="mt-10">
          <a
            href={opportunity.applyLink}
            target="_blank"
            rel="noopener noreferrer"
            className="rounded-xl bg-blue-600 px-6 py-3 text-white"
          >
            Apply Now
          </a>
        </div>
      </div>
    </Container>
  );
}