"use client";

import Container from "@/components/shared/Container";
import SectionHeading from "@/components/shared/SectionHeading";
import OpportunityCard from "@/components/opportunity/OpportunityCard";
import { useSaved } from "@/context/SavedContext";

export default function SavedPage() {
  const { saved } = useSaved();

  return (
    <Container className="py-16">
      <SectionHeading
        title="Saved Opportunities"
        subtitle="Your bookmarked opportunities."
      />

      {saved.length === 0 ? (
        <div className="rounded-xl border p-10 text-center">
          <h2 className="text-2xl font-bold">
            No Saved Opportunities
          </h2>

          <p className="mt-3 text-slate-500">
            Save opportunities to view them here.
          </p>
        </div>
      ) : (
        <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-3">
          {saved.map((item) => (
            <OpportunityCard
              key={item.id}
              opportunity={item}
            />
          ))}
        </div>
      )}
    </Container>
  );
}