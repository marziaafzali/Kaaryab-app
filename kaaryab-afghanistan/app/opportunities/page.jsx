

"use client";



import { useMemo, useState } from "react";
import { useOpportunities } from "@/context/OpportunityContext";
import Container from "@/components/shared/Container";
import SectionHeading from "@/components/shared/SectionHeading";
import OpportunityCard from "@/components/opportunity/OpportunityCard";
import { getUserOpportunities } from "@/lib/opportunityStorage";


export default function OpportunitiesPage() {
  const [search, setSearch] = useState("");
  const [category, setCategory] = useState("All");
  const [location, setLocation] = useState("All");

  // All opportunities (default + user added)
  const { opportunities: allOpportunities } = useOpportunities();

  // Categories
  const categories = [
    "All",
    ...new Set(allOpportunities.map((item) => item.category)),
  ];

  // Locations
  const locations = [
    "All",
    ...new Set(allOpportunities.map((item) => item.location)),
  ];

  
  // Filtered Opportunities
  const filteredOpportunities = useMemo(() => {
    return allOpportunities.filter((item) => {
      const matchesSearch = item.title
        .toLowerCase()
        .includes(search.toLowerCase());

      const matchesCategory =
        category === "All" || item.category === category;

      const matchesLocation =
        location === "All" || item.location === location;

      return (
        matchesSearch &&
        matchesCategory &&
        matchesLocation
      );
    });
  }, [search, category, location, allOpportunities]);

  return (
    <Container className="py-16">
      <SectionHeading
        title="All Opportunities"
        subtitle="Browse jobs, internships, scholarships, remote work and more."
      />

      {/* Search & Filters */}
      <div className="mb-10 grid gap-4 md:grid-cols-3">
        <input
          type="text"
          placeholder="Search by title..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          className="rounded-xl border p-3 dark:bg-slate-900"
        />

        <select
          value={category}
          onChange={(e) => setCategory(e.target.value)}
          className="rounded-xl border p-3 dark:bg-slate-900"
        >
          {categories.map((item) => (
            <option key={item} value={item}>
              {item}
            </option>
          ))}
        </select>

        <select
          value={location}
          onChange={(e) => setLocation(e.target.value)}
          className="rounded-xl border p-3 dark:bg-slate-900"
        >
          {locations.map((item) => (
            <option key={item} value={item}>
              {item}
            </option>
          ))}
        </select>
      </div>

      {/* Cards */}
      {filteredOpportunities.length === 0 ? (
        <div className="rounded-xl border p-10 text-center">
          <h3 className="text-xl font-semibold">
            No opportunities found
          </h3>

          <p className="mt-2 text-slate-500">
            Try changing your search or filters.
          </p>
        </div>
      ) : (
        <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-3">
          {filteredOpportunities.map((opportunity) => (
            <OpportunityCard
              key={opportunity.id}
              opportunity={opportunity}
            />
          ))}
        </div>
      )}
    </Container>
  );
}