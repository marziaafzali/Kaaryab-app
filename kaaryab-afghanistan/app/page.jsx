import Hero from "@/components/home/Hero";
import FeaturedOpportunities from "@/components/home/FeaturedOpportunities";

export const metadata = {
  title: "KaarYab Afghanistan | Home",
  description:
    "Find jobs, internships, scholarships and remote opportunities in Afghanistan.",
};


export default function HomePage() {
  
  return (
    <>
      <Hero />
      <FeaturedOpportunities />
    </>
  );
}