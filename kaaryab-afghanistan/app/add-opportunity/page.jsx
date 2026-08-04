import OpportunityForm from "@/components/forms/OpportunityForm";
import Container from "@/components/shared/Container";
import SectionHeading from "@/components/shared/SectionHeading";

export default function AddOpportunityPage() {
  return (
    <Container className="py-16">
      <SectionHeading
        title="Add New Opportunity"
        subtitle="Share a new job, internship, scholarship, or training opportunity."
      />

      <OpportunityForm />
    </Container>
  );
}