import Container from "@/components/shared/Container";
import SectionHeading from "@/components/shared/SectionHeading";
import OpportunityCard from "@/components/opportunity/OpportunityCard";

import { opportunities } from "@/data/opportunities";

export default function FeaturedOpportunities() {
  const featured = opportunities.filter(
    (item) => item.featured
  );

  return (
    <section className="py-20">
      <Container>

        <SectionHeading
          title="Featured Opportunities"
          subtitle="Discover some of the best opportunities available right now."
        />

        <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-3">
          {featured.map((opportunity) => (
            <OpportunityCard
              key={opportunity.id}
              opportunity={opportunity}
            />
          ))}
        </div>

      </Container>
    </section>
  );
}