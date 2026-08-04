"use client";

import { use } from "react";
import { useRouter } from "next/navigation";

import Container from "@/components/shared/Container";
import SectionHeading from "@/components/shared/SectionHeading";
import OpportunityForm from "@/components/forms/OpportunityForm";

import { useOpportunities } from "@/context/OpportunityContext";

export default function EditOpportunityPage({ params }) {
  const { id } = use(params);

  const router = useRouter();

  const {
    getOpportunity,
    updateOpportunity,
  } = useOpportunities();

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

  const handleUpdate = (data) => {
    updateOpportunity(data);

    alert("Opportunity updated successfully!");

    router.push("/dashboard");
  };

  return (
    <Container className="py-16">

      <SectionHeading
        title="Edit Opportunity"
        subtitle="Update opportunity information."
      />

      <OpportunityForm
        defaultValues={{
          ...opportunity,
          requirements: opportunity.requirements.join(", "),
        }}
        onSubmitForm={handleUpdate}
        buttonText="Update Opportunity"
      />

    </Container>
  );
}